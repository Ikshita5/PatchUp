import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
} from 'lucide-react';

type CategoryKey = 'hospital' | 'police' | 'fire_station' | 'pharmacy';

interface CategoryDef {
  key: CategoryKey;
  label: string;
  icon: typeof Hospital;
  /** Overpass amenity/police/fire_station value. */
  osm: string;
}

const CATEGORIES: CategoryDef[] = [
  { key: 'hospital', label: 'Hospitals', icon: Hospital, osm: 'hospital' },
  { key: 'police', label: 'Police', icon: Shield, osm: 'police' },
  { key: 'fire_station', label: 'Fire stations', icon: Flame, osm: 'fire_station' },
  { key: 'pharmacy', label: 'Pharmacies', icon: Pill, osm: 'pharmacy' },
];

interface Place {
  id: number;
  name: string;
  lat: number;
  lon: number;
  tags: Record<string, string>;
  distanceKm: number;
}

type Status =
  | { kind: 'idle' }
  | { kind: 'locating' }
  | { kind: 'searching'; area: string }
  | { kind: 'error'; message: string };

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';
const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search';
const DEFAULT_VIEW: [number, number] = [20.5937, 78.9629]; // India overview

function haversineKm(aLat: number, aLon: number, bLat: number, bLon: number): number {
  const R = 6371;
  const dLat = ((bLat - aLat) * Math.PI) / 180;
  const dLon = ((bLon - aLon) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((aLat * Math.PI) / 180) * Math.cos((bLat * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(s));
}

/** Recentres the map whenever the target view changes. */
function Recenter({ center }: { center: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.flyTo(center, 13, { duration: 0.8 });
  }, [center, map]);
  return null;
}

export function NearbyEssentialsMap() {
  const [center, setCenter] = useState<[number, number] | null>(null);
  const [origin, setOrigin] = useState<{ lat: number; lon: number } | null>(null);
  const [activeCat, setActiveCat] = useState<CategoryKey>('hospital');
  const [places, setPlaces] = useState<Place[]>([]);
  const [selected, setSelected] = useState<Place | null>(null);
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [manualQuery, setManualQuery] = useState('');
  const mapRef = useRef<L.Map | null>(null);

  const fetchPlaces = useCallback(
    async (lat: number, lon: number, cat: CategoryDef, areaLabel: string) => {
      setStatus({ kind: 'searching', area: areaLabel });
      setSelected(null);
      setPlaces([]);
      const radius = 3500;
      const filter = cat.osm === 'police' ? 'police' : cat.osm;
      const q =
        `[out:json][timeout:25];(` +
        `node(around:${radius},${lat},${lon})["amenity"="${filter}"];` +
        `way(around:${radius},${lat},${lon})["amenity"="${filter}"];` +
        `);out center 60;`;
      try {
        const res = await fetch(OVERPASS_URL, { method: 'POST', body: `data=${encodeURIComponent(q)}` });
        if (!res.ok) throw new Error('overpass');
        const data = (await res.json()) as {
          elements: { id: number; lat?: number; lon?: number; center?: { lat: number; lon: number }; tags?: Record<string, string> }[];
        };
        const found: Place[] = data.elements
          .map((el) => {
            const plat = el.lat ?? el.center?.lat;
            const plon = el.lon ?? el.center?.lon;
            if (plat == null || plon == null) return null;
            const name = el.tags?.name ?? el.tags?.['brand'] ?? 'Unnamed facility';
            return {
              id: el.id,
              name,
              lat: plat,
              lon: plon,
              tags: el.tags ?? {},
              distanceKm: haversineKm(lat, lon, plat, plon),
            } as Place;
          })
          .filter((p): p is Place => p !== null)
          .sort((a, b) => a.distanceKm - b.distanceKm)
          .slice(0, 40);
        setPlaces(found);
        setStatus({ kind: 'idle' });
      } catch {
        setStatus({
          kind: 'error',
          message: 'Could not load nearby places right now. The map data service may be busy - please try again in a moment.',
        });
      }
    },
    [],
  );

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
        fetchPlaces(lat, lon, cat, 'your location');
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
      const results = (await res.json()) as { lat: string; lon: string; display_name: string }[];
      if (results.length === 0) {
        setStatus({ kind: 'error', message: `No place found for "${q}". Try adding the state or country.` });
        return;
      }
      const lat = parseFloat(results[0].lat);
      const lon = parseFloat(results[0].lon);
      setCenter([lat, lon]);
      setOrigin({ lat, lon });
      const cat = CATEGORIES.find((c) => c.key === activeCat)!;
      await fetchPlaces(lat, lon, cat, q);
    } catch {
      setStatus({ kind: 'error', message: 'The location search service is unavailable right now. Please try again shortly.' });
    }
  };

  const pickCategory = (cat: CategoryDef) => {
    setActiveCat(cat.key);
    if (origin) fetchPlaces(origin.lat, origin.lon, cat, 'selected area');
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

      {/* Status strip */}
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
          {status.kind === 'locating' && 'Getting your location...'}
          {status.kind === 'searching' && `Finding ${catDef.label.toLowerCase()} near ${status.area}...`}
          {status.kind === 'error' && status.message}
        </div>
      )}

      {/* Map */}
      <div className="relative min-h-[300px] flex-1">
        <MapContainer
          center={DEFAULT_VIEW}
          zoom={4}
          scrollWheelZoom={false}
          className="h-full w-full"
          ref={(m) => {
            mapRef.current = m ?? null;
          }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Recenter center={center} />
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
              key={p.id}
              position={[p.lat, p.lon]}
              icon={L.divIcon({
                className: '',
                html: `<span style="display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#ef786b;box-shadow:0 2px 6px rgba(40,45,53,.35);border:2px solid #fff;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="transform:rotate(45deg)">${catGlyph(catDef.osm)}</svg></span>`,
                iconSize: [26, 26],
                iconAnchor: [13, 26],
                popupAnchor: [0, -24],
              })}
              eventHandlers={{ click: () => setSelected(p) }}
            >
              <Popup>{p.name}</Popup>
            </Marker>
          ))}
        </MapContainer>

        {selected && (
          <aside className="absolute bottom-3 left-3 right-3 z-[500] rounded-xl border border-ink-200/80 bg-white/95 p-4 shadow-lg backdrop-blur-sm dark:border-ink-700 dark:bg-ink-900/95">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display text-sm font-bold text-ink-900 dark:text-ink-100">{selected.name}</p>
                {addressOf(selected) && (
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-500 dark:text-ink-400">
                    <MapPin className="h-3 w-3 shrink-0" /> {addressOf(selected)}
                  </p>
                )}
                {origin && (
                  <p className="mt-0.5 text-xs font-semibold text-sage-600 dark:text-sage-300">
                    {selected.distanceKm < 1
                      ? `${Math.round(selected.distanceKm * 1000)} m away`
                      : `${selected.distanceKm.toFixed(1)} km away`}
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

      {/* Result count / empty state */}
      <div className="border-t border-ink-200/70 px-4 py-2.5 text-xs text-ink-500 dark:border-ink-800 dark:text-ink-400" aria-live="polite">
        {status.kind === 'searching' || status.kind === 'locating'
          ? 'Updating results...'
          : origin
            ? places.length > 0
              ? `${places.length} ${catDef.label.toLowerCase()} within 3.5 km of the search point. Click a marker for details.`
              : `No ${catDef.label.toLowerCase()} found within 3.5 km. Try a bigger city or another category.`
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
