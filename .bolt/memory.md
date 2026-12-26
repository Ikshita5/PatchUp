# Project memory

## Product intent & audience

- "PatchUp" (formerly "Worst Day Ever") — crisis-navigation and recovery web app: users pick/describe a difficult situation and get a personalized recovery plan.
- Flow: Homepage → crisis discovery (search + 9 categories, 48 situations) → assessment form → recovery dashboard (Now / Next / Later with progress tracking).
- 9 categories: travel emergencies; lost belongings/documents; digital emergencies; financial problems; academic/work crises; home emergencies; health & wellbeing; personal/family emergencies; natural disasters & public safety.
- Frontend prototype only: sample data, no AI, no database, no backend persistence yet.
- No invented emergency contacts; urgent situations flagged with banners pointing to the right *kind* of real-world professional help, not specific numbers.
- Not a chatbot — structured plans and checklists instead. A "Can't find your situation?" option builds a generic Now/Next/Later plan from a free-text description.
- Nearby Places / Map feature: finds real essential services (hospitals, police, pharmacies, fire stations) near a user-searched location. Likely next step discussed: saving progress and past plans.

## Brand personality & voice

- Calm, reassuring, honest, and practical — supportive without being saccharine or alarmist.
- Honest framing matters: UI explicitly acknowledges when a checklist isn't enough and real-world help is needed; also transparently discloses data-source limitations (e.g., community-maintained map data coverage).
- Tone: friendly and empowering. Header logo tagline: "A softer place to land". Hero keeps "When life goes off script…" plus "Because bad days don't define you."

## Visual design & UX direction

- Palette: calm teal accents on warm neutral background; red reserved for urgent-flag banners/badges.
- Typography: Fraunces (display/serif) + Inter (body).
- Style: premium, soft rounded cards, subtle fade-up animations, polished modern feel — friendly rather than corporate.
- Fully responsive (mobile → desktop); prominent search bar, category filter chips, clear-search, helpful empty states.
- Dashboard: three Now/Next/Later sections, circular progress tracker, checkable steps, assessment answers summarized at bottom, "Copy plan" action.
- Urgent situations carry a visible "Urgent flag" badge plus a red explainer banner.
- Homepage includes how-it-works, category previews, an honesty section, and a dismissible urgent-help banner.
- Nearby Places: preserve existing map design; status line indicates current search radius; scrollable results list beneath map with name, address (if mapped), and true distance per row; distances also on marker popups and detail panel; clicking a list row pans the map to that facility. Distinct states for "service unavailable, retry" vs. "genuinely nothing mapped".

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind; lucide-react icons only; no extra UI/icon/theme packages. Modules imported via `@/` alias (see `.bolt/prompt` for global instructions).
- Each predefined situation has tailored assessment questions (~3) and a Now/Next/Later plan in sample data (`src/data/situations.ts`).
- Data architecture lesson: every situation list must be included in the main exported situations array — category IDs must match consistently across category definitions, situation assignments, and count logic; no filter excluding them.
- Custom (user-described) situations get a purpose-built generic plan rather than a reused sample plan.
- Small targeted fixes preferred: no rebuilds, no deletions of existing data; verify with typecheck + production build after changes.
- Nearby Places search (user-driven fix): removed fixed ~3.5 km limit at the query/filter level, not just display. Progressive radius ladder on zero successful results: 5 → 10 → 25 → 50 km (50 km is the provider's reliable ceiling). All valid results within final radius kept (cap ~100), sorted nearest-first, actual distance shown. Applies uniformly to all service categories. No fake, hardcoded, or randomly generated locations — results come only from live provider data.
- Map data provider: OpenStreetMap-backed live service (public mirror fallback + retry button for slowness/failures). Coverage of phone numbers/addresses varies by area — an accepted, disclosed limitation.

## Open questions & assumptions

- Persistence of progress/past plans is intentionally deferred — mechanism (localStorage vs. backend) undecided.
- Assessment question format may need refinement as more situation types are validated.
- No real emergency resources integrated; if added later, must use verified official sources, not invented contacts.
- Custom-situation generic plan quality vs. per-category plan templates is untested with real users.
- Whether 50 km should scale by area density (rural vs. urban) is untested; provider behavior at the ceiling may need graceful handling beyond the current ladder.