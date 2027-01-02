# Baby Buddy Dashboard Plus – Roadmap

This is a living planning document for features that are not yet implemented. Priorities may change based on feedback, implementation effort and the availability of safe, well-defined data from Baby Buddy.

Baby Buddy Dashboard Plus remains a dashboard and companion for [Baby Buddy](https://github.com/babybuddy/babybuddy). Feedings, sleep, diapers, medication and growth measurements continue to come from Baby Buddy; care, tasks and appointments are Plus-specific local extensions.

## Status legend

- **Planned** — agreed direction; implementation has not started.
- **Completed** — delivered in a released version; retained here as a record.
- **Research** — worth investigating before a product decision.
- **Candidate** — useful idea, but not committed to a release.

## 2.6.7 — Completed

- Preserve existing colours and shapes while making recent-event cards denser.
- Show a running sleep timer in the latest-sleep card; cover edit, stop, discard and reload states.
- Add shared Care category icons, the full bath / shower label and a visible washing hierarchy.
- Anchor info buttons to visible headings and combine diaper-calculator explanations.
- Short calendar-day labels and localized appointment dates.
- Hide expired appointments without deleting them; allow showing them again.
- Verified with synthetic desktop (1000px) and narrow (390px) browser fixtures.
  Real touch hardware and post-install HA acceptance remain a maintainer check.

## 2.6.6 — Completed

Combined the planned 2.6.6–2.6.8 work into one release: contextual help,
optional error badge, Overview Care, shorter dates, chart and card actions,
display density and an administrator-editable Home Assistant panel title.
Device acceptance: check mobile and desktop layouts and panel title persistence in HA.

## Next priorities (tentative)

- 2.7: opt-in Home Assistant entity controls on Overview.
- 2.7.x: concise paediatric summary targeting half an A4 page.
- 2.8.x: clothing-size planner and persistent feeding drafts at timer start.
- Research: multi-child overview and sleep sounds. Clarify the standalone Docker image request before scheduling it.

## 2.6.5 — Completed

- Diaper forecast expects the typical wear time per size, uses the weight along the WHO curve as upper bound, ends at the calculator's own switch to the next size and uses weekly usage averages. Families can record size changes with their date.

## 2.6.4 — Completed

- Night sleep counts whole sessions (at least half inside the night window) instead of clipping at 06:00/20:00, which had capped night sleep at 10 hours. Per-child night window, default 19:00–07:00.

## 2.6.3 — Completed

- Per-child Overview choice whether "Latest feeding" counts from the feeding's start or end; default "end". Baby Buddy's own site setting is not readable via its API.

## 2.6.2 — Completed

- Day-specific coloured/icon filters and record counts, independent of current selection.
- Session-only backfill mode, off by default; explicit general and between-event actions with editable suggestions, hidden-event notices and fresh sleep-overlap checks.
- Refresh and reveal newly created records without changing the selected day or sort order. Keep task confirmations in their dedicated flow.
- Elapsed time since successful refresh in the header; keyboard-accessible modal focus handling.
- See [implementation and acceptance plan](PLAN_2.6.2.md). No live installation was part of this release preparation; mobile visual acceptance remains with the maintainer.

## 2.6.1 — Completed

- Coloured brackets connect interval endpoints across intervening events; overlapping intervals use separate lanes and clipped day-boundary markers remain connected.
- History defaults to newest entries first. The sort order can be reversed under Content / Cards per tab and is persisted per child in Plus settings.
- App-only update; the optional integration remains at 2.6.0. No health-record migration.

## 2.6.0 — Completed

The first block unifies calendar/rolling sleep calculations across Overview,
Analytics and reports, includes intervals crossing the requested boundaries,
loads all sleep pages and marks today's incomplete calendar totals.
See [sleep calculation rules and verification](SLEEP_CALCULATION.md).
The maintainer tested 2.6.0-rc.1 and approved stable publication. Version 2.6.0 also includes multi-select History filters (with a sleep/feeding shortcut and per-child device-local persistence), explicit sleep dates and a midnight-split explanation. The compact paediatric report below is not included.

### Navigation and interval-aware history — Completed

- Six separate tabs: Overview, Analytics, Progress, Care & meds, Tasks, History.
  Existing growth/analytics card preference identifiers are unchanged.
- Equal-width navigation; three columns and two rows on narrow screens.
- Chronological history pairs interval starts/ends with matching labels and
  identifies events occurring during sleep, feeding or tummy-time intervals.
- Cross-midnight intervals use explicit continuation markers. Data fetching
  includes overlapping records and exhausts pagination; stale responses after
  child/day switches are ignored. Hidden categories do not appear as context.
- Care entries and actual task completions are included as local point events,
  with independent visibility controls and links to their source sections.
  Task completion uses the actual confirmation timestamp, not the due date.
  Running timers remain separate. Unchecking a task removes its completion;
  deleted tasks have no retained completion audit log in the existing model.
- Local tests cover interval boundaries, simultaneous activities, DST, paging,
  edit actions and hidden categories. RC1 device testing reported no further errors.

### Compact Care history and ear care — Completed

- Initially show ten records, with a visible shown/total count, ten-record
  server-side pagination, retry on failure and a collapse action.
- Summary timestamps are queried across the child's entire care history,
  independently of the displayed page. Existing wash hierarchy is preserved.
- Add `ear_care` (German: Ohren geputzt) to entry/edit forms, configurable care
  summary, translated report labels and HA action selectors. This is a factual
  tracking category only, not a care recommendation or instruction.
- HA recording and last-care access remain subject to the existing per-child
  allow-list; ear care is not enabled automatically. Both app and integration
  need the corresponding release for the new category.
- No database migration is required.

### Settings navigation — Completed

- Five accessible tabs: General, Appearance, Content, Home Assistant, System.
- Keep a single settings state mounted while switching tabs; preserve form drafts,
  medication drafts and expanded sections. One sticky save row saves all groups.
- Content and HA sections, plus scheduled appearance, use collapsible panels.
- General contains language and time format. Language applies immediately, as
  before, with an explicit hint. The sidebar title is currently fixed in the
  add-on manifest; General explains this limitation instead of offering a fake
  editable setting. A UI-backed title setting remains separate work.
- System contains connection details, logs and version information.
- No report redesign in this implementation block.

### Compact paediatric summary — Planned after 2.6.0, not implemented

Target approximately half an A4 page and strictly less than one A4 page,
with readable type and a few aggregate rows, never a detailed event dump.
Use a selected period and sections, aggregate feeding/pumping, diaper types and
day/night sleep, show growth changes with measurement dates, and compact factual
temperature/medication/care information. Explicitly distinguish unrecorded days
from recorded zero counts. Daily summaries or individual entries should be an
optional separate appendix/export, never the default report. Final scope awaits
maintainer approval; complete pagination remains mandatory.

### Everyday input and OLED polish — Completed

- Quick-entry category buttons have stronger borders, explicit expanded state,
  direction indicators and a 44px minimum height without bright background fills.
- OLED card, surface and tooltip tokens are true black; existing borders, focus
  indicators and readable text remain. Scheduled switching remains supported.
- Store only the last confirmed NEW feeding type/method per child in Plus settings.
  Read fresh defaults on opening a new form, including timer completion. Never
  copy amount, note or timestamps. Edits and failed/queued requests do not change
  defaults; successful outbox replay does. A preference-write failure must not
  fail/replay the already saved feeding. Manual choices override late defaults.
- Add hints locating pumping enablement and the existing calendar bridge.
## After 2.6 — deferred by maintainer

- Timer-start type/method selection: reviewed, deferred beyond 2.6. It needs a
  server-persisted per-timer draft keyed to the Baby Buddy timer ID, plus explicit
  reconciliation of offline temporary IDs, completion/discard cleanup and
  multi-device conflict handling. Per-child last-used defaults alone are not
  a reliable replacement for a particular running timer's selection.

## 2.3.x – reliability and polish (completed in 2.3.3)

### Localised numeric input — Completed

Accept both a decimal comma and a decimal point when entering values such as weight, height, temperature, bottle volume and medication amounts. The stored value remains a normal number, independent of the active UI language.

### Form reliability and data integrity — Completed

- Show save and delete errors directly in the relevant dialog instead of failing silently.
- Ask for confirmation before saving implausibly long feeding, sleep or tummy-time entries.
- Audit date, time and time-zone handling for manually edited entries so the entered local time is preserved.

### Translation audit — Completed

Complete an end-to-end language review: tabs, card titles, dialogs, chart tooltips, settings, notifications, empty states and validation messages must consistently use the selected language. The changelog remains English.

## 2.4 – optional tracking and reporting

### Medication presets and custom medicine list — Completed in 2.4.4

Moved caraway-oil suppositories out of the local Care categories and into Baby Buddy's medication history. Added an optional, editable personal medicine list so logging a medicine that the family already uses is quicker while every actual dose remains a normal Baby Buddy medication entry.

- There are no shipped medication presets and no recommendations. Every list entry is created, named, changed and removed by the family.
- Families add, rename, reorder and hide their own entries in the Notes & medication display settings. The list is empty on first use.
- A list entry contains only a name and an optional preferred dosage unit; the backend rejects any other field. It never contains an age-, weight- or condition-based dose, frequency, treatment suggestion or automated reminder.
- The logging form continues to require the caregiver to enter the actual amount and follows Baby Buddy's existing medication-history model.
- Existing care entries for caraway-oil suppositories stay visible until the family starts an explicit, one-time transfer in the Care tab. Each care entry is removed only after its medication entry was saved; nothing is reclassified or deleted without that confirmation, and repeated transfers do not create duplicates.
- Medicines discussed as examples during planning are not included in the app.

### Diaper calculator size browsing — Completed in 2.4.4

When several sizes fit the current weight, families can browse to each one and see its own stock forecast, for example to buy the next size ahead of time.

### Flatter navigation — Completed in 2.4.9, 2.5.0 and 2.5.1

Reduce nesting in the interface without changing stored data.

- Completed in 2.4.9: one settings dialog without collapsible sections, no gear buttons inside tabs, and a single-level quick entry panel that includes timers (the quick entry panel was reverted in 2.5.2 after family feedback; the grouped menu and separate Timer button are back).
- Completed in 2.5.0: five areas instead of seven tabs (Overview, History, Progress, Care & meds, Tasks), with related sections stacked on one page instead of sub-navigation.
- Completed in 2.5.1: Overview history cards are off by default (switchable in settings), flatter cards without boxed rows, and a compact Care header.

### Home Assistant quick controls on Overview — Next

Allow an optional Overview card with a small, user-selected set of Home Assistant entities that are useful in a care routine, for example switching a night light on or off.

- The user explicitly chooses every entity in Dashboard Plus settings; nothing from Home Assistant appears automatically.
- The first scope is limited to safe, directly controllable entity types such as `light`, `switch`, `scene` and `script`. The card displays its current state and exposes the appropriate on/off or activate action.
- Entities remain Home Assistant entities. Dashboard Plus does not duplicate device credentials, states or automations.
- The card follows the existing per-tab visibility and ordering controls and is disabled by default.
- Device and service names are shown exactly as supplied by Home Assistant; the UI makes no claim that an entity is medically relevant or safe for unattended operation.

### Care on Overview — Completed in 2.6.6

Offer Care as an optional Overview section, so families can see the selected latest care entries alongside the existing last-event cards without first switching to the Care tab.

- Disabled by default and enabled through the existing Overview visibility and ordering settings.
- Reuse the care-header selection: only the care categories that the family selected for the Care page header appear in the compact Overview section.
- Each displayed item links to its editable care entry; no duplicate local care data or separate summary state is created.
- The compact section must remain useful on mobile and must not replace the existing Care history.

### Home Assistant care logging — Completed in 2.4.6

Home Assistant automations, voice assistants and physical buttons can create an explicit local Plus Care entry using the native `baby_buddy_dashboard_plus.log_care` action after a one-time UI pairing.

- The pairing code is generated in Care settings, expires after ten minutes and is exchanged for an internal integration credential. Families do not edit YAML or handle a permanent token.
- Each call uses the paired child, a fixed supported care type, an optional timestamp/note and Home Assistant's idempotency ID. Arbitrary data and arbitrary service execution are not accepted.
- The Care settings contain a per-child allow-list: families opt in to every care type that Home Assistant may record.
- The setup guide covers HACS installation, UI pairing and a native action example, without YAML setup, credentials, personal entity IDs or a default automation. The initial integration supports one paired child on the same Home Assistant installation.

### Home Assistant routine completion — Completed in 2.4.7

Extend the same safety model to the existing task/routine model, without inventing a second medication history.

- `complete_task` confirms an existing, explicitly enabled task for the paired child and due date. Repeating it preserves the initial confirmation timestamp; Vitamin D is a selected checklist task, never a new Care category or inferred medication record.
- The same release adds opt-in `log_measurement` for temperature, height and weight through Baby Buddy's existing API, plus `get_last_care` for narrowly scoped, read-only Care timestamps.
- Task and measurement permissions default to disabled. Measurement retries use a request ledger without storing numeric values; uncertain writes are blocked for manual verification, not blindly replayed.
- The add-on and HACS integration both require 2.4.7. The Alexa Skill implementation lives in the separate Alexa project.

### OLED night mode — Completed in 2.4.8

- Add an optional OLED dark appearance with a true black (`#000000`) page background, rather than dark grey, to reduce visible screen glow during nighttime use on OLED phones.
- Keep text, charts, cards and controls readable with restrained accents and accessible contrast; avoid bright full-screen panels and white modal backgrounds.
- Offer it as a manually selectable mode and as a choice in the existing time-controlled appearance schedule. Existing themes and saved schedules must remain unchanged unless the user selects OLED mode.
- True black does not control the phone's brightness and does not guarantee the same power-saving effect on LCD screens. No hardware-brightness or medical sleep claims.
- Implemented in 2.4.8, with near-black cards/dialogs, dark native controls, visible keyboard focus and regression tests for overnight switching and text-token contrast.
- Included settings polish: the displayed app version comes from the release manifest at build time, and the Home Assistant action section explains the HACS-first pairing order.

### Home Assistant calendar bridge — Completed in 2.4.1

Connect the existing Tasks & appointments area to calendars already configured in Home Assistant, including CalDAV integrations, without collecting calendar credentials in Dashboard Plus.

- Users choose one or more `calendar.*` entities in Settings.
- The app shows upcoming external events and supports a deliberate one-time import as a local appointment.
- Local appointments can be exported explicitly to one selected Home Assistant calendar.
- Automatic two-way synchronization is intentionally out of scope: recurring exceptions, edits and deletion conflicts must remain explicit and predictable.

### Pumping / expressed milk — Completed in 2.4.3 and 2.5.2

Add an optional pumping workflow without changing existing breastfeeding or bottle tracking:

- manual entry using Baby Buddy's native pumping records;
- volume, duration and optional note;
- recent pumping history and seven-day volume analytics;
- a separate card that can be hidden or reordered like every other card;
- completed in 2.5.2: a pumping timer, the pumped side (left, right, both) stored as a Baby Buddy tag, quick entry, and editing or deleting entries from the card.

### Paediatric appointment summary — Completed in 2.4.2

Offer a user-triggered, privacy-conscious export for a selected period. The document could include growth measurements, temperature readings, medication history and selected Baby Buddy events, plus optional local care and appointment notes.

- Export is a factual record only, never medical advice or interpretation.
- The user selects the period and every included section before export.
- The first version uses a browser print view (including “Save as PDF”) and a text download, both generated locally. A dedicated PDF renderer can be considered later only if it adds a concrete benefit.

### Optional elapsed-time reminders — Candidate

Allow configurable Home Assistant alerts when the time since the last feeding or diaper change exceeds a user-defined threshold.

- Disabled by default.
- Separate thresholds and quiet hours.
- Clear distinction between a convenience reminder and medical advice.

## Clothing-size planner — Research

An optional planner inspired by the diaper-size and stock calculator. Its job is to make buying ahead a little less guesswork, not to prescribe a size.

### Proposed first version

- Recommend a current clothing size primarily from the latest body length, with weight as supporting context.
- Use common EU length-based sizes (for example 50, 56, 62, 68) as the default mapping.
- Estimate the likely next size and an earliest, expected and latest changeover date from the recorded growth trend.
- Let users override the size ranges for a brand, cut or country-specific sizing system.
- Optionally maintain a small wardrobe inventory by size and garment type (for example bodysuits, trousers and sleepwear), rather than pretending clothing has a predictable daily consumption rate.
- Explain uncertainty clearly: cuts, proportions, preferences and growth spurts can make the prediction wrong.

### Open product decisions

- Which default size charts are suitable and may be referenced or reproduced?
- Should the first version support only EU centimetre sizes, or also UK/US age labels?
- How should users enter their existing wardrobe without turning the feature into a full inventory application?

## 3.0 – Standalone self-hosting without Home Assistant — Planned (low priority)

Make Dashboard Plus usable for families who do not run Home Assistant, for example on an old laptop, mini PC or NAS at home. Baby Buddy and Dashboard Plus run side by side via Docker; everything stays on the family's own hardware.

### Distribution

- Publish a multi-architecture (amd64/arm64) standalone image built from the existing root `Dockerfile`, under a Plus-owned image name. Prefer GitHub Container Registry so no additional Docker Hub account is required.
- Build and publish only on release tags or a manual workflow trigger, never on every push. Registry credentials live exclusively in GitHub repository secrets.
- An upstream Docker Hub workflow exists in the original project's history (commit `8f53981`). It targets the original project's paths and image and is not copied; the idea is re-implemented for Plus.

### Safe defaults for standalone use

- Persist local Plus data: the `docker-compose.yml` example must mount a volume at `/data`. Today the standalone container keeps care entries, tasks, appointments, settings and the medication list inside the container, so they would be lost when it is recreated.
- Access protection: inside Home Assistant, ingress authenticates every request. A standalone installation has no such layer, so anyone on the same network could read and change baby data through the dashboard and its Baby Buddy proxy. Before 3.0 is published, add a simple built-in login or require and document an authenticating reverse proxy; the default must never be an open dashboard.
- Graceful degradation without Home Assistant: notifications, voice output, the calendar bridge, the medication-overdue entity and all Home Assistant controls/actions are hidden or clearly marked as unavailable when no Supervisor token exists, instead of failing repeatedly in the background.
- Sensible defaults: time zone taken from the host or asked during setup instead of a fixed example zone.

### Setup and documentation

- A complete `docker-compose.yml` example for Baby Buddy plus Dashboard Plus with persistent volumes for both.
- A beginner-friendly guide in German and English: installing Docker, starting the stack, creating the first Baby Buddy user and API key, connecting Dashboard Plus, backups and updates.
- Backup and restore instructions covering both the Baby Buddy database and the Plus `/data` volume.

### Later, separately evaluated

- Research: a notification path that does not need Home Assistant (for example ntfy, Gotify or e-mail) as an explicit opt-in feature.

## Later ideas

### Sleep sounds through Home Assistant media players — Research

Investigate an optional control for white noise or other sleep sounds through a user-selected `media_player`.

- Prefer a user-provided local media source, Home Assistant media library or explicitly licensed stream.
- Do not bundle copyrighted audio or rely on an unverified external stream.
- Keep playback separate from any claim that a sound improves a child's sleep.

## Explicit non-goals

- No automated feeding, medication, growth or clothing recommendations presented as medical advice.
- No cloud account, telemetry or publication of family data.
- No automatic copying of code from other forks; useful ideas are re-evaluated and integrated in a maintainable Plus-specific way.

## Contributions and feedback

Ideas and bug reports are welcome through [GitHub Issues](https://github.com/Biggim22/baby-buddy-dashboard-plus/issues). Please never include API keys, internal URLs, names or health data in public reports.
