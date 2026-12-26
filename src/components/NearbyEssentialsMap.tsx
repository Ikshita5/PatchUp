import { useCallback, useEffect, useRef, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  CircleMarker,
  Popup,
  useMap,
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Hospital,
  Shield,
  Flame,
  Pill,
  Crosshair,
  Search,
  Navigation,
  Phone,
  MapPin,
  Loader2,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';

type CategoryKey = 'hospital' | 'police' | 'fire_station' | 'pharmacy';

interface CategoryDef {
  key: CategoryKey;
  label: string;
  icon: typeof Hospital;
  /** Overpass tag selectors for this category. */
  selectors: { tag: string; value: string }[];
}

const CATEGORIES: CategoryDef[] = [
  {
    key: 'hospital',
    label: 'Hospitals',
    icon: Hospital,
    // Hospitals plus clearly medical facilities (clinics), kept distinguishable.
    selectors: [
      { tag: 'amenity', value: 'hospital' },
      { tag: 'healthcare', value: 'hospital' },
      { tag: 'amenity', value: 'clinic' },
    ],
  },
  { key: 'police', label: 'Police', icon: Shield, selectors: [{ tag: 'amenity', value: 'police' }] },
  { key: 'fire_station', label: 'Fire stations', icon: Flame, selectors: [{ tag: 'amenity', value: 'fire_station' }] },
  {
    key: 'pharmacy',
    label: 'Pharmacies',
    icon: Pill,
    selectors: [
      { tag: 'amenity', value: 'pharmacy' },
      { tag: 'healthcare', value: 'pharmacy' },
    ],
  },
];

interface Place {
  /** OSM element type + id, used for deduplication. */
  osmKey: string;
  name: string;
  lat: number;
  lon: number;
  tags: Record<string, string>;
  distanceKm: number;
  isClinic: boolean;
}

type Status =
  | { kind: 'idle' }
  | { kind: 'locating' }
  | { kind: 'searching'; area: string; radiusKm: number }
  | { kind: 'empty'; radiusKm: number; area: string }
  | { kind: 'error'; message: string };

const OVERPASS_ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
];
const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search';
const DEFAULT_VIEW: [number, number] = [20.5937, 78.9629]; // India overview
// Progressive radii: expand only after a successful but empty response.
// 50 km is a practical ceiling that Overpass handles without timing out.
const RADII_KM = [5, 10, 25, 50];
const CACHE_TTL_MS = 5 * 60 * 1000;

function haversineKm(aLat: number, aLon: number, bLat: number, bLon: number): number {
  const R = 6371;
  const dLat = ((bLat - aLat) * Math.PI) / 180;
  const dLon = ((bLon - aLon) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((aLat * Math.PI) / 180) * Math.cos((bLat * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(s));
}

function validCoords(lat: number, lon: number): boolean {
  return (
    Number.isFinite(lat) && Number.isFinite(lon) &&
    lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180
  );
}

interface OverpassElement {
  type: string;
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

/** Runs one Overpass query against the first working endpoint.
 *  Retries transient failures (429/5xx/network) once per endpoint with a
 *  short backoff before moving on; throws only if every attempt fails. */
async function runOverpass(query: string, signal: AbortSignal): Promise<OverpassElement[]> {
  let lastError: unknown = null;
  for (const endpoint of OVERPASS_ENDPOINTS) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        // URLSearchParams sends Content-Type: application/x-www-form-urlencoded.
        // A raw string body would send text/plain, which Overpass rejects (HTTP 406).
        const res = await fetch(endpoint, {
          method: 'POST',
          body: new URLSearchParams({ data: query }),
          signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const contentType = res.headers.get('content-type') ?? '';
        if (!contentType.includes('application/json')) {
          // Some mirrors answer 200 with an HTML error page.
          throw new Error('invalid response');
        }
        const data = (await res.json()) as { elements?: OverpassElement[] };
        return Array.isArray(data.elements) ? data.elements : [];
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') throw err;
        lastError = err;
        // Back off briefly before retrying so rate limits can recover.
        if (attempt === 0) await new Promise((r) => setTimeout(r, 1200));
      }
    }
  }
  throw lastError ?? new Error('overpass failed');
}

/** Recentres the map whenever the target view changes. */
function Recenter({ center }: { center: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.flyTo(center, 13, { duration: 0.8 });
  }, [center, map]);
  return null;
}

/** Pans to a specific place when the user selects it from the list. */
function FlyToPlace({ point }: { point: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (point) map.setView(point, 15, { duration: 0.6 });
  }, [point, map]);
  return null;
}

function formatDistance(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`;
}

export function NearbyEssentialsMap() {
  const [center, setCenter] = useState<[number, number] | null>(null);
  const [origin, setOrigin] = useState<{ lat: number; lon: number } | null>(null);
  const [activeCat, setActiveCat] = useState<CategoryKey>('hospital');
  const [places, setPlaces] = useState<Place[]>([]);
  const [selected, setSelected] = useState<Place | null>(null);
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [lastRadiusKm, setLastRadiusKm] = useState<number | null>(null);
  const [focusPoint, setFocusPoint] = useState<[number, number] | null>(null);
  const [manualQuery, setManualQuery] = useState('');

  // Search bookkeeping: active request cancellation + short-lived result cache.
  const abortRef = useRef<AbortController | null>(null);
  const cacheRef = useRef<Map<string, { at: number; places: Place[]; radiusKm: number }>>(new Map());
  const lastSearchRef = useRef<string>('');

  useEffect(() => () => abortRef.current?.abort(), []);

  const search = useCallback(
    async (lat: number, lon: number, cat: CategoryDef, areaLabel: string) => {
      if (!validCoords(lat, lon)) {
        setStatus({ kind: 'error', message: 'The selected location is not valid. Please search again.' });
        return;
      }

      // Skip identical repeated searches (same rounded coords + category).
      const cacheKey = `${lat.toFixed(4)}|${lon.toFixed(4)}|${cat.key}`;
      if (cacheKey === lastSearchRef.current && status.kind !== 'error') return;
      lastSearchRef.current = cacheKey;

      const cached = cacheRef.current.get(cacheKey);
      if (cached && Date.now() - cached.at < CACHE_TTL_MS) {
        setPlaces(cached.places);
        setLastRadiusKm(cached.radiusKm);
        setSelected(null);
        setStatus(
          cached.places.length === 0
            ? { kind: 'empty', radiusKm: cached.radiusKm, area: areaLabel }
            : { kind: 'idle' },
        );
        return;
      }

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setSelected(null);
      setPlaces([]);

      try {
        // Progressive radius: expand only after a successful response with zero results.
        for (const radiusKm of RADII_KM) {
          setStatus({ kind: 'searching', area: areaLabel, radiusKm });
          const radiusM = Math.round(radiusKm * 1000);
          // "nwr" covers nodes, ways and relations in one clause, keeping the
          // query small and cheap for the public provider.
          const clauses = cat.selectors
            .map(
              ({ tag, value }) =>
                `nwr(around:${radiusM},${lat},${lon})["${tag}"="${value}"];`,
            )
            .join('');
          const query = `[out:json][timeout:25];(${clauses});out center 150;`;

          const elements = await runOverpass(query, controller.signal);

          const seen = new Set<string>();
          const found: Place[] = [];
          for (const el of elements) {
            const plat = el.lat ?? el.center?.lat;
            const plon = el.lon ?? el.center?.lon;
            const osmKey = `${el.type}/${el.id}`;
            if (plat == null || plon == null || !validCoords(plat, plon)) continue;
            if (seen.has(osmKey)) continue;
            seen.add(osmKey);
            const tags = el.tags ?? {};
            found.push({
              osmKey,
              name: tags.name ?? tags.brand ?? 'Unnamed facility',
              lat: plat,
              lon: plon,
              tags,
              distanceKm: haversineKm(lat, lon, plat, plon),
              isClinic: tags.amenity === 'clinic' || tags.healthcare === 'clinic',
            });
          }
          found.sort((a, b) => a.distanceKm - b.distanceKm);

          // Category safety net: if the query somehow matched nothing usable,
          // keep expanding only on genuinely empty successful responses.
          if (found.length > 0) {
            const trimmed = found.slice(0, 100);
            cacheRef.current.set(cacheKey, { at: Date.now(), places: trimmed, radiusKm });
            setPlaces(trimmed);
            setLastRadiusKm(radiusKm);
            setStatus({ kind: 'idle' });
            return;
          }
          setLastRadiusKm(radiusKm);
        }
        // All radii returned successfully with zero results.
        cacheRef.current.set(cacheKey, { at: Date.now(), places: [], radiusKm: RADII_KM[RADII_KM.length - 1] });
        setPlaces([]);
        setStatus({ kind: 'empty', radiusKm: RADII_KM[RADII_KM.length - 1], area: areaLabel });
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        lastSearchRef.current = '';
        setStatus({ kind: 'error', message: 'Nearby locations are temporarily unavailable. Please try again.' });
      }
    },
    [status.kind],
  );

  const retryLast = useCallback(() => {
    if (!origin) return;
    const cat = CATEGORIES.find((c) => c.key === activeCat)!;
    lastSearchRef.current = '';
    search(origin.lat, origin.lon, cat, 'your search area');
  }, [origin, activeCat, search]);

  const useMyLocation = () => {
    if (!('geolocation' in navigator)) {
      setStatus({ kind: 'error', message: 'Your browser does not support location sharing. Search for your area instead.' });
      return;
    }
    setStatus({ kind: 'locating' });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        setCenter([lat, lon]);
        setOrigin({ lat, lon });
        const cat = CATEGORIES.find((c) => c.key === activeCat)!;
        lastSearchRef.current = '';
        search(lat, lon, cat, 'your location');
      },
      (err) => {
        setStatus({
          kind: 'error',
          message:
            err.code === err.PERMISSION_DENIED
              ? 'Location permission was denied. You can still search for your city or locality below.'
              : 'Your location could not be determined. Try searching for your city or locality instead.',
        });
      },
      { timeout: 10000, maximumAge: 60000 },
    );
  };

  const searchManual = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = manualQuery.trim();
    if (!q) return;
    setStatus({ kind: 'locating' });
    try {
      const res = await fetch(`${NOMINATIM_URL}?q=${encodeURIComponent(q)}&format=json&limit=1`);
      if (!res.ok) throw new Error('nominatim');
      const results = (await res.json()) as { lat: string; lon: string }[];
      if (results.length === 0) {
        setStatus({ kind: 'error', message: `No place found for "${q}". Try adding the state or country.` });
        return;
      }
      const lat = parseFloat(results[0].lat);
      const lon = parseFloat(results[0].lon);
      if (!validCoords(lat, lon)) {
        setStatus({ kind: 'error', message: 'The search returned an invalid location. Please try another query.' });
        return;
      }
      setCenter([lat, lon]);
      setOrigin({ lat, lon });
      const cat = CATEGORIES.find((c) => c.key === activeCat)!;
      lastSearchRef.current = '';
      await search(lat, lon, cat, q);
    } catch {
      setStatus({ kind: 'error', message: 'The location search service is unavailable right now. Please try again shortly.' });
    }
  };

  const pickCategory = (cat: CategoryDef) => {
    setActiveCat(cat.key);
    if (origin) {
      lastSearchRef.current = '';
      search(origin.lat, origin.lon, cat, 'selected area');
    } else {
      setSelected(null);
      setPlaces([]);
      setStatus({ kind: 'idle' });
    }
  };

  const catDef = CATEGORIES.find((c) => c.key === activeCat)!;
  const busy = status.kind === 'locating' || status.kind === 'searching';

  const directionsUrl = (p: Place) =>
    `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}`;

  const phoneOf = (p: Place) => p.tags.phone ?? p.tags['contact:phone'];

  const addressOf = (p: Place) =>
    [p.tags['addr:housenumber'], p.tags['addr:street'], p.tags['addr:suburb'], p.tags['addr:city']]
      .filter(Boolean)
      .join(', ') || null;

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-200/70 bg-white/85 shadow-xl shadow-plum-900/5 backdrop-blur-sm dark:border-ink-800 dark:bg-ink-900/85">
      {/* Header: title + location search */}
      <div className="border-b border-ink-200/70 p-4 dark:border-ink-800">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-sm font-semibold text-ink-900 dark:text-ink-100">Nearby essentials</p>
            <p className="text-xs text-ink-500 dark:text-ink-400">Live data from OpenStreetMap</p>
          </div>
          <button
            onClick={useMyLocation}
            disabled={busy}
            className="inline-flex items-center gap-1.5 rounded-full border border-coral-300 bg-coral-50 px-3.5 py-2 text-xs font-bold uppercase tracking-wide text-coral-600 transition-all hover:bg-coral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400 disabled:opacity-50 dark:border-coral-500/50 dark:bg-coral-500/15 dark:text-coral-300 dark:hover:bg-coral-500/25"
          >
            {status.kind === 'locating' ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Crosshair className="h-3.5 w-3.5" />
            )}
            Use my location
          </button>
        </div>

        <form onSubmit={searchManual} className="mt-3 flex gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input
              value={manualQuery}
              onChange={(e) => setManualQuery(e.target.value)}
              placeholder="Search city, locality or address..."
              aria-label="Search location"
              className="w-full rounded-lg border border-ink-200 bg-white py-2 pl-9 pr-3 text-sm outline-none transition-all focus:border-coral-400 focus:ring-2 focus:ring-coral-400/20 dark:border-ink-700 dark:bg-ink-950/60 dark:text-ink-100 dark:placeholder:text-ink-500"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="rounded-lg bg-plum-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-coral-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400 disabled:opacity-50 dark:bg-coral-400 dark:text-plum-950 dark:hover:bg-coral-300"
          >
            Go
          </button>
        </form>

        {/* Category filters */}
        <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Facility categories">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => pickCategory(c)}
              aria-pressed={activeCat === c.key}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400 ${
                activeCat === c.key
                  ? 'bg-coral-400 text-white shadow-sm dark:text-plum-950'
                  : 'border border-ink-200 bg-white/70 text-ink-600 hover:border-coral-300 hover:text-coral-600 dark:border-ink-700 dark:bg-ink-950/60 dark:text-ink-300'
              }`}
            >
              <c.icon className="h-3.5 w-3.5" /> {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Status strip: distinguishes searching, service error and true empty results */}
      {status.kind !== 'idle' && (
        <div
          className={`flex items-start gap-2 border-b px-4 py-2.5 text-xs leading-relaxed ${
            status.kind === 'error'
              ? 'border-coral-200 bg-coral-50 text-coral-700 dark:border-coral-500/40 dark:bg-coral-500/10 dark:text-coral-300'
              : 'border-mint-200 bg-mint-100 text-mint-800 dark:border-mint-500/30 dark:bg-mint-500/10 dark:text-mint-200'
          }`}
          role={status.kind === 'error' ? 'alert' : 'status'}
        >
          {status.kind === 'error' ? (
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          ) : (
            <Loader2 className="mt-0.5 h-3.5 w-3.5 shrink-0 animate-spin" />
          )}
          <div className="flex-1">
            {status.kind === 'locating' && 'Getting your location...'}
            {status.kind === 'searching' &&
              `Finding ${catDef.label.toLowerCase()} near ${status.area} (searching within ${status.radiusKm} km)...`}
            {status.kind === 'empty' &&
              `No mapped locations found in this area (searched up to ${status.radiusKm} km). Try searching a wider location.`}
            {status.kind === 'error' && status.message}
          </div>
          {status.kind === 'error' && origin && (
            <button
              onClick={retryLast}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-coral-300 px-2.5 py-1 font-semibold text-coral-700 transition-colors hover:bg-coral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400 dark:border-coral-500/50 dark:text-coral-300 dark:hover:bg-coral-500/20"
            >
              <RotateCcw className="h-3 w-3" /> Retry
            </button>
          )}
        </div>
      )}

      {/* Map */}
      <div className="relative min-h-[300px] flex-1">
        <MapContainer
          center={DEFAULT_VIEW}
          zoom={4}
          scrollWheelZoom={false}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Recenter center={center} />
          <FlyToPlace point={focusPoint} />
          {origin && (
            <CircleMarker
              center={[origin.lat, origin.lon]}
              radius={7}
              pathOptions={{ color: '#329e91', fillColor: '#329e91', fillOpacity: 0.9, weight: 2 }}
            >
              <Popup>You are here (approximate)</Popup>
            </CircleMarker>
          )}
          {places.map((p) => (
            <Marker
              key={p.osmKey}
              position={[p.lat, p.lon]}
              icon={L.divIcon({
                className: '',
                html: `<span style="display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#ef786b;box-shadow:0 2px 6px rgba(40,45,53,.35);border:2px solid #fff;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="transform:rotate(45deg)">${catGlyph(catDef.key)}</svg></span>`,
                iconSize: [26, 26],
                iconAnchor: [13, 26],
                popupAnchor: [0, -24],
              })}
              eventHandlers={{ click: () => setSelected(p) }}
            >
              <Popup>{p.name} · {formatDistance(p.distanceKm)}</Popup>
            </Marker>
          ))}
        </MapContainer>

        {selected && (
          <aside className="absolute bottom-3 left-3 right-3 z-[500] rounded-xl border border-ink-200/80 bg-white/95 p-4 shadow-lg backdrop-blur-sm dark:border-ink-700 dark:bg-ink-900/95">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display text-sm font-bold text-ink-900 dark:text-ink-100">
                  {selected.name}
                  {selected.isClinic && (
                    <span className="ml-2 rounded-full bg-mint-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-mint-700 dark:bg-mint-500/15 dark:text-mint-300">
                      Clinic / medical centre
                    </span>
                  )}
                </p>
                {addressOf(selected) && (
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-500 dark:text-ink-400">
                    <MapPin className="h-3 w-3 shrink-0" /> {addressOf(selected)}
                  </p>
                )}
                {origin && (
                  <p className="mt-0.5 text-xs font-semibold text-sage-600 dark:text-sage-300">
                    {formatDistance(selected.distanceKm)} away
                  </p>
                )}
                {phoneOf(selected) && (
                  <a
                    href={`tel:${phoneOf(selected).replace(/[^+\d]/g, '')}`}
                    className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-coral-600 hover:text-coral-500 dark:text-coral-300"
                  >
                    <Phone className="h-3 w-3" /> {phoneOf(selected)}
                  </a>
                )}
              </div>
              <button
                onClick={() => setSelected(null)}
                aria-label="Close details"
                className="rounded-full p-1 text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-700 dark:hover:bg-ink-800 dark:hover:text-ink-200"
              >
                ✕
              </button>
            </div>
            <a
              href={directionsUrl(selected)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-plum-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-coral-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-400 dark:bg-coral-400 dark:text-plum-950 dark:hover:bg-coral-300"
            >
              <Navigation className="h-4 w-4" /> Get directions
            </a>
          </aside>
        )}
      </div>

      {/* Nearby-place list with distances */}
      {places.length > 0 && !busy && (
        <ul
          className="max-h-44 divide-y divide-ink-200/60 overflow-y-auto border-b border-ink-200/70 dark:divide-ink-800 dark:border-ink-800"
          aria-label="Nearby facilities"
        >
          {places.map((p) => {
            const rowClass =
              selected?.osmKey === p.osmKey
                ? 'bg-coral-50/80 dark:bg-coral-500/15'
                : 'hover:bg-coral-50/60 dark:hover:bg-coral-500/10';
            return (
              <li key={p.osmKey}>
                <button
                  onClick={() => {
                    setSelected(p);
                    setFocusPoint([p.lat, p.lon]);
                  }}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-2 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-coral-400 ${rowClass}`}
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-ink-900 dark:text-ink-100">{p.name}</span>
                    {addressOf(p) && (
                      <span className="block truncate text-xs text-ink-500 dark:text-ink-400">{addressOf(p)}</span>
                    )}
                  </span>
                  <span className="shrink-0 text-xs font-semibold text-sage-600 dark:text-sage-300">
                    {formatDistance(p.distanceKm)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {/* Result count / empty state */}
      <div className="border-t border-ink-200/70 px-4 py-2.5 text-xs text-ink-500 dark:border-ink-800 dark:text-ink-400" aria-live="polite">
        {busy
          ? 'Updating results...'
          : origin
            ? places.length > 0
              ? `${places.length} ${catDef.label.toLowerCase()} within ${lastRadiusKm ?? 5} km of the search point. Click a marker or list entry for details.`
              : 'No results to show for the current search.'
            : 'Use my location or search an area to see nearby facilities. Location is optional and never stored.'}
      </div>
    </div>
  );
}

/** Minimal inline SVG glyph per category for the map pin. */
function catGlyph(osm: string): string {
  switch (osm) {
    case 'hospital':
      return '<path d="M12 5v14M5 12h14"/>';
    case 'police':
      return '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z"/>';
    case 'fire_station':
      return '<path d="M12 3c1 4-4 5-4 10a4 4 0 008 0c0-2-1-3-1-3s3 1 3 4a7 7 0 01-14 0C4 8 10 7 12 3z"/>';
    default:
      return '<path d="M6 3h12l1 6a7 7 0 01-14 0l1-6zM9 16v3a3 3 0 006 0v-3"/>';
  }
}
