<div align="center">

<img src="assets/images/campus_navigator_logo.png" alt="Campus Navigator" width="104">

# Campus Navigator

**Multi-university, role-based campus wayfinding with a pgvector-backed RAG assistant.**

One Flutter (Material 3) application that gives students and visitors calm, low-cognitive-load
turn-by-turn campus navigation — and gives university focal persons a dense, operational toolkit
for capturing locations and authoring routes. Every tenant is isolated at the database level.

[![Flutter](https://img.shields.io/badge/Flutter-Material%203-02569B?logo=flutter&logoColor=white)](https://flutter.dev)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20pgvector-3FCF8E?logo=supabase&logoColor=white)](https://supabase.com)
[![OpenStreetMap](https://img.shields.io/badge/Maps-OpenStreetMap-7EBC6F?logo=openstreetmap&logoColor=white)](https://www.openstreetmap.org)
[![Tests](https://img.shields.io/badge/tests-63%2F63%20passing-4E9F7D)](TEST_REPORT.md)
[![Analyze](https://img.shields.io/badge/flutter%20analyze-clean-4E9F7D)](TEST_REPORT.md)

### [**Live design preview**](https://areeshakhan25.github.io/campus-navigator/) · [**Download APK**](https://github.com/AreeshaKhan25/campus-navigator/releases/latest) · [Architecture](ARCHITECTURE.md) · [Security](SECURITY.md) · [Test report](TEST_REPORT.md)

</div>

---

## Screens

Eight reference screens from the Campus Navigator UI system. The
[**live preview**](https://areeshakhan25.github.io/campus-navigator/) renders every one of them
inside an interactive device frame.

|  |  |  |  |
|:--:|:--:|:--:|:--:|
| <img src="docs/screenshots/splash.png" width="200" alt="Splash screen"> | <img src="docs/screenshots/welcome.png" width="200" alt="Welcome screen"> | <img src="docs/screenshots/login.png" width="200" alt="Log in screen"> | <img src="docs/screenshots/signup.png" width="200" alt="Sign up screen"> |
| **Splash**<br><sub>Brand reveal while Supabase restores the cached session</sub> | **Welcome**<br><sub>Role entry point · visitor mode · university registration</sub> | **Log in**<br><sub>Email / password, Google OAuth, separate Admin tab</sub> | **Sign up**<br><sub>Read-only `Account type: User` chip — no role selector</sub> |
| <img src="docs/screenshots/home.png" width="200" alt="User home screen"> | <img src="docs/screenshots/location-details.png" width="200" alt="Location details screen"> | <img src="docs/screenshots/navigation.png" width="200" alt="Active navigation screen"> | <img src="docs/screenshots/admin-route-editor.png" width="200" alt="Admin route editor screen"> |
| **Home** <sub>`user`</sub><br><sub>Campus hero, sections, search, Ask Navigator</sub> | **Location details** <sub>`user`</sub><br><sub>Metadata, timings, one-tap route handoff</sub> | **Active navigation** <sub>`user`</sub><br><sub>Live OSM map, step card, off-route, arrival</sub> | **Route editor** <sub>`admin`</sub><br><sub>Pin capture, waypoint editing, publishing</sub> |

> Full-resolution sources, plus the original HTML for each screen, live in
> [`design/screens/`](design/screens). The design tokens are in [`design/DESIGN.md`](design/DESIGN.md)
> and map 1:1 to [`lib/ui/theme/campus_theme.dart`](lib/ui/theme/campus_theme.dart).

---

## What it does

### For students & visitors (`role = 'user'`)

- **Turn-by-turn campus routing** over OpenStreetMap tiles. Maneuvers are generated from turn
  angles (`<20°` straight, `20–60°` slight, `60–120°` left/right, `>120°` sharp), with polyline
  snapping, `<8 m` micro-segment merging, `>30 m` off-route recalculation and `<15 m` arrival
  detection.
- **Four ways to start a route** — current GPS, a chosen location, a map tap, or a 10× **Simulation
  Mode** that walks the route for you (built for demos and indoor testing).
- **Ask Navigator**, a retrieval-augmented assistant. A Supabase Edge Function embeds the question,
  retrieves from 768-dimension `pgvector` chunks of the campus knowledge base, answers with Gemini
  over a 4-turn history, falls back to local knowledge when offline, and **escalates to a live admin
  thread in one tap**.
- **Realtime messaging** with campus admins, with unread badges, optimistic sends and retry on failure.
- **Offline-first startup** — seed data and the last synced campus are cached in `SharedPreferences`,
  so the app opens useful even with no connectivity.

### For university focal persons (`role = 'admin'`)

- **On-site GPS capture** with 10-second inverse-variance averaging (`1/accuracy²`), 2.5 MAD spatial
  outlier rejection, stale-fix dropping, mock-location detection and an `On-site verified` badge.
- **Paste any map link.** A 48-case-tested parser accepts Google / Apple / OSM / Waze URLs, short
  links (with HTTPS-only redirects and a 5-hop limit), decimal, DM and DMS notation, `geo:` URIs,
  and full or short Plus Codes — and auto-corrects swapped lat/lng.
- **Sanity checks before anything is written**: duplicates within 15 m, duplicate names in a section,
  and locations more than 3 km from campus centre.
- **Offline Pending Sync outbox** keyed by session UUID, so a capture made in airplane mode syncs
  exactly once on reconnect.
- **Route authoring** — tap-to-add waypoints, live GPS track recording (`>= 5 m` filter), per-waypoint
  instruction overrides, and CSV bulk import.

---

## Security model

Two rules shape the whole system; both are enforced in PostgreSQL, not just in the UI.

**1. Admins can never self-register.** Public sign-up can only ever produce `role = 'user'` — the
sign-up screen shows a read-only `Account type: User` chip and has no role selector. Focal persons
are verified out-of-band and provisioned by CLI:

1. On **Welcome**, tap *"Want to register your university? Contact our support team"*.
2. Review the 19-point registration checklist and the University Admin Agreement
   ([`lib/ui/auth/register_university_screen.dart`](lib/ui/auth/register_university_screen.dart)).
3. Submit the request form and email the signed authorisation letter, on university letterhead,
   to the support address.
4. After verification (see [`docs/ADMIN_ONBOARDING.md`](docs/ADMIN_ONBOARDING.md)), support runs
   `tool/provision_admin.dart`, which issues a 20-character CSPRNG temporary password with
   `must_change_password = true` and a 72-hour expiry, delivered over separate channels.
5. At first login the focal person is forced through `ForcedPasswordChangeScreen` →
   `complete_password_change()` before `public.is_admin()` unlocks any admin screen or DB write.

**2. Tenants are isolated by `university_id`.** Every scoped table (`profiles`, `sections`,
`locations`, `routes`, `support_threads`) carries a `university_id` foreign key. Write policies
require `public.is_university_admin(university_id)`, and the
`protect_profile_role_and_university` trigger stops an admin from reassigning their own role or
tenant.

`dart run tool/security_check.dart` asserts 16 of these invariants — RLS coverage,
`captured_by := auth.uid()`, `CHECK` constraints and raw-URL privacy — and runs clean.
Full detail in [SECURITY.md](SECURITY.md).

---

## Architecture

A 4-layer split with strict file ownership, so backend, UI and animation work integrate without
merge conflicts. See [ARCHITECTURE.md](ARCHITECTURE.md) for the full breakdown.

```
lib/
├── core/      Pure Dart: GeoUtils, LocationParser, averageFixes, LocationAccessHelper, config
├── data/      Immutable models, SharedPreferences cache (LocalCache), offline seed (FakeSeedData)
├── state/     8 ChangeNotifier controllers, provided at the root in main.dart
│                Auth · Sections · Locations · Routes · Navigation
│                LocationCapture · NavigatorChat · Support
└── ui/        auth/ · intro/ · screens/ (user, admin, navigation, messages) · theme/

supabase/      schema.sql, seed.sql, migrations/, functions/ask-navigator (Deno)
knowledge/     Markdown corpus ingested into kb_chunks as 768-d embeddings
design/        Campus Navigator UI system — DESIGN.md tokens + 8 reference screens
docs/          GitHub Pages design preview + admin onboarding guide
tool/          provision_admin.dart · ingest_kb.dart · security_check.dart
test/          63 tests: parser matrix, GPS averaging, navigation engine, auth UI
```

### Stack

| Layer | Technology |
|---|---|
| Client | Flutter · Material 3 · `provider` |
| Maps | `flutter_map` + OpenStreetMap tiles · `latlong2` · `geolocator` |
| Backend | Supabase — Auth, PostgreSQL, Row-Level Security, Realtime, Edge Functions (Deno) |
| Search & RAG | `pgvector` (768-d) · `pg_trgm` indexes · Gemini via the `ask-navigator` function |
| Storage | `shared_preferences` for offline cache and the pending-sync outbox |
| Design | Plus Jakarta Sans · Amethyst `#9055A2` / Space Indigo `#2E294E` / Lilac `#D499B9` · 8 dp grid |

---

## Getting started

### Prerequisites

- Flutter SDK (Dart `^3.10.8`)
- A Supabase project
- A Gemini API key, for the RAG assistant

### 1. Install and run

```bash
flutter pub get
flutter run
```

The app boots against the defaults in [`lib/core/config.dart`](lib/core/config.dart) and falls back
to bundled seed data, so it is usable before any backend is wired up. Override anything with
`--dart-define`:

```bash
flutter run \
  --dart-define=SUPABASE_URL=https://<project>.supabase.co \
  --dart-define=SUPABASE_ANON_KEY=<publishable-anon-key> \
  --dart-define=GOOGLE_MAPS_API_KEY=<optional-geocoding-key>
```

### 2. Database

Open the Supabase SQL Editor and run, in order:

1. [`supabase/schema.sql`](supabase/schema.sql) — tables, `pgvector` + `pg_trgm`, triggers,
   `public.is_admin()`, `complete_password_change()`, `admin_access_requests`,
   `admin_provisioning_log` and all RLS policies.
2. [`supabase/seed.sql`](supabase/seed.sql) — universities, 5 sections, 15+ locations and routes.
   Contains **no** admin accounts, by design.

Upgrading an existing database? Apply the migrations in
[`supabase/migrations/`](supabase/migrations) instead.

### 3. Edge Functions and the knowledge base

```bash
supabase secrets set GEMINI_API_KEY="<your-gemini-api-key>"
supabase functions deploy ask-navigator
supabase functions deploy request-admin-access

# Chunk and embed knowledge/*.md into kb_chunks
dart run tool/ingest_kb.dart --dry-run   # preview the chunking
dart run tool/ingest_kb.dart             # needs SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, GEMINI_API_KEY
```

### 4. Provision your first admin

Requires a gitignored `.env.support` holding `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
**Never commit a service-role key.**

```bash
dart run tool/provision_admin.dart \
  --email <official-university-email> \
  --name "<Full Name>" \
  --university "FAST-NUCES Islamabad Campus"
```

### 5. Google OAuth configuration

Use these exact values when creating the Google Cloud OAuth client IDs and configuring Supabase
Google Auth:

| Setting | Value |
|---|---|
| Android `applicationId` | `io.supabase.campusnav` |
| iOS `PRODUCT_BUNDLE_IDENTIFIER` | `io.supabase.campusnav` |
| Deep-link redirect URI | `io.supabase.campusnav://login-callback/` |
| Supabase OAuth callback | `https://<project>.supabase.co/auth/v1/callback` |
| Debug-keystore SHA-1 | `05:3D:CC:58:7D:DF:C4:03:9B:66:57:F4:9B:A2:EE:D0:E7:C8:48:91` |
| Debug-keystore SHA-256 | `33:17:5A:87:A8:C2:8E:C4:F1:F1:27:77:CB:97:7C:7C:10:C3:60:30:C0:2B:22:48:8A:DD:8B:B0:EE:DC:A4:BF` |

Those fingerprints are for the shared Flutter **debug** keystore, which is what the attached release
APK is signed with. Generate your own release keystore and register its fingerprints before
shipping to the Play Store.

---

## Verification

```bash
flutter analyze                     # clean — no issues found
dart run tool/security_check.dart   # 16 RLS, tenancy and privacy invariants
flutter test                        # 63 / 63 passing
```

| Suite | Covers |
|---|---|
| `test/location_capture_test.dart` | 48 `LocationParser` cases, 4 `averageFixes` cases, 4 capture-controller cases |
| `test/navigation_engine_test.dart` | Haversine, bearings, maneuver thresholds, snapping, simulation |
| `test/widget_test.dart` | Seed-data contract and end-to-end step generation |

Device and functional QA — outdoor and indoor capture, permission states, airplane-mode outbox,
duplicate detection, multi-university isolation, realtime sync — is logged in
[TEST_REPORT.md](TEST_REPORT.md). A walkthrough for presenting the app is in
[DEMO_SCRIPT.md](DEMO_SCRIPT.md).

---

## Design preview

[`docs/`](docs) is published to GitHub Pages as a **clickable prototype**, not a static gallery.
The screens respond to taps the way the app does:

- **Real navigation between screens** — Create Account opens Sign up, Log In signs you in to Home,
  Navigate starts routing, End Route returns Home. The sidebar follows along.
- **Ask Navigator works.** Ask about a lab, the library, accessibility or admin registration and it
  answers from a canned copy of the knowledge base, citing the `knowledge/*.md` file it retrieved
  from — and offers to escalate when it has no match.
- **Live search** on Home filters the campus sections as you type.
- **Bottom sheets** for Browse, Messages, Profile, notifications and the campus switcher.
- Form validation, bookmark and mute toggles, floor pickers, simulation speed, ripples and toasts.
- Light and dark shell themes, and ← → to step through the flow.

```bash
cd docs && python -m http.server 8080   # then open http://localhost:8080
```

The interaction layer is [`docs/js/screen.js`](docs/js/screen.js); it is preview-only and ships
nothing into the Flutter app. The screens themselves are the HTML reference designs in
`docs/screens/`, which are what the Flutter widgets implement.

---

## Project docs

| Document | Contents |
|---|---|
| [ARCHITECTURE.md](ARCHITECTURE.md) | Layer responsibilities, the 8 controllers, tenant isolation, what breaks without each piece |
| [SECURITY.md](SECURITY.md) | Threat model, RLS policy matrix, admin provisioning, privacy handling |
| [TEST_REPORT.md](TEST_REPORT.md) | Automated results and the device QA checklist |
| [DEMO_SCRIPT.md](DEMO_SCRIPT.md) | Step-by-step demo walkthrough |
| [docs/ADMIN_ONBOARDING.md](docs/ADMIN_ONBOARDING.md) | Out-of-band verification and credential delivery procedure |
| [design/DESIGN.md](design/DESIGN.md) | Colour, typography, spacing and elevation tokens |

---

<div align="center">
<sub>Campus Navigator — Tek-Knights · VisioSpark competition entry.</sub>
</div>
