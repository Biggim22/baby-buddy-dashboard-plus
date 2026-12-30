# Baby Buddy Dashboard Plus

> **2.6.5** — Windelprognose überarbeitet: Der Erwartungswert folgt der typischen Tragezeit je Größe, die Obergrenze dem Gewicht entlang der WHO-Kurve bis zu dem Punkt, an dem der Rechner selbst die nächste Größe empfiehlt. Größenwechsel lassen sich mit Datum eintragen und machen die Prognose genauer.
> Reworked diaper forecast: the expected value follows the typical wear time per size, the upper bound follows the weight along the WHO curve until the calculator itself recommends the next size. Size changes can be recorded with their date to make the forecast more accurate. App-only update; integration remains at 2.6.0.

> **2.6.4** — Nachtschlaf wird nicht mehr bei 10 Stunden abgeschnitten: Eine Schlafphase zählt ganz als Nacht, wenn mindestens die Hälfte im Nachtfenster liegt. Das Nachtfenster ist pro Kind einstellbar (Einstellungen → Allgemein, Standard 19:00–07:00).
> Night sleep is no longer cut off at 10 hours: a sleep session counts as night in full when at least half of it lies in the night window. The window is adjustable per child (Settings → General, default 19:00–07:00). App-only update; integration remains at 2.6.0.

> **2.6.3** — Neue Übersicht-Einstellung: „Letzte Mahlzeit“ zählt wahlweise ab Beginn oder ab Ende der Mahlzeit (Standard bleibt „Ende“).
> New Overview setting: "Latest feeding" can count from the start or the end of the feeding (default stays "end"). App-only update; integration remains at 2.6.0.

> **2.6.1** — Der Verlauf verbindet zusammengehörige Einträge mit farbigen Klammern. Neueste Einträge stehen standardmäßig oben; die Reihenfolge lässt sich unter Einstellungen → Inhalte → Karten je Tab umkehren.
> History now connects matching interval endpoints with coloured brackets. Newest entries appear first by default; reverse the order under Settings → Content → Cards per tab. Only the app needs updating; the optional integration remains at 2.6.0.

> **2.6.0** — Neue Schlafauswertungen, getrennte Tabs für Auswertung und Entwicklung, filterbarer Verlauf mit Anfang/Ende und parallelen Ereignissen, kompakter Pflegeverlauf mit „Ohren geputzt“, Einstellungs-Tabs und OLED-Verbesserungen. Fütterungsart und -methode werden pro Kind gemerkt. Vor dem Update sichern; der kompakte Kinderarzt-Bericht folgt später.
> Shared sleep calculations, separate Analytics and Progress tabs, filterable interval-aware History, paginated Care with ear-care tracking, settings tabs and OLED improvements. Remembers feeding type and method per child. Back up before updating; the compact paediatric report remains planned for a later release.

[Deutsch](#deutsch) · [English](#english) · [Screenshots](#tour-in-screenshots) · [Installation](#installation-via-home-assistant) · [HACS (DE)](#optionale-home-assistant-integration-via-hacs) · [HACS (EN)](#optional-home-assistant-integration-through-hacs) · [Care automation](HOME_ASSISTANT_CARE_AUTOMATION.md) · [Roadmap](ROADMAP.md) · [Development](DEVELOPMENT.md) · [Release process](RELEASING.md)

> An independent community fork that turns [Baby Buddy Dashboard](https://github.com/mbentancour/baby-buddy-dashboard) into a more complete everyday companion for Home Assistant and [Baby Buddy](https://github.com/babybuddy/babybuddy).

| Built for | Runs as | Current upstream base |
| --- | --- | --- |
| Families already using Baby Buddy | A standalone Home Assistant app | Baby Buddy Dashboard **1.7.7** |

**A note on the upstream base:** the original Plus fork started from Baby Buddy Dashboard 1.2.8. With **Baby Buddy Dashboard Plus 2.1.7**, it was rebased onto the complete Baby Buddy Dashboard **1.7.7** codebase, bringing in the upstream improvements available up to that version. Changes made upstream after 1.7.7 are reviewed and ported deliberately; they are not included automatically.

---

## Tour in screenshots

### New in 2.5.5 / Neu in 2.5.5

**Deutsch:** Die Oberfläche ist deutlich flacher. Es gibt fünf Bereiche statt sieben Tabs (**Übersicht**, **Verlauf**, **Entwicklung**, **Pflege & Medis**, **Aufgaben**), alle Einstellungen liegen hinter dem Zahnrad oben rechts, und die Schnellerfassung (+) zeigt wieder die aufklappbaren Gruppen, Timer starten über den Timer-Knopf daneben. Neu in 2.5.5: Timer lassen sich wieder starten (Fehler „Datum liegt in der Zukunft“ aus 2.5.4 behoben). Seit 2.5.4: Gestartete Timer und gespeicherte Einträge gehen bei einer Verbindungsstörung nicht mehr verloren. Sie warten auf dem Gerät und werden beim nächsten Abgleich automatisch nachgesendet. Der Aktualisieren-Knopf sitzt jetzt direkt neben dem Zahnrad und zeigt an, wie viele Einträge noch warten. Seit 2.5.3 lädt das Dashboard seine Daten sofort neu, wenn es wieder geöffnet oder in den Vordergrund geholt wird. Seit 2.5.2: Abpumpen funktioniert wie Stillen, mit eigenem Timer und der Seite (links, rechts, beidseitig), die als Baby-Buddy-Tag gespeichert wird. Einträge in der Abpumpen-Karte lassen sich bearbeiten und löschen. Daten und übrige Einstellungen bleiben unverändert.

**English:** The interface is much flatter. There are five areas instead of seven tabs (**Overview**, **History**, **Progress**, **Care & meds**, **Tasks**), all settings live behind the gear at the top right, and quick entry (+) shows its collapsible groups again, with timers on the Timer button next to it. New in 2.5.5: timers start again (fixes the "date in the future" error from 2.5.4). Since 2.5.4: started timers and saved entries are no longer lost when the connection drops. They wait on the device and are sent automatically on the next sync. The refresh button now sits right next to the gear and shows how many entries are still waiting. Since 2.5.3 the dashboard reloads its data as soon as it is opened again or brought to the foreground. Since 2.5.2: pumping works like breastfeeding, with its own timer and the side (left, right, both) stored as a Baby Buddy tag. Entries in the pumping card can be edited and deleted. Data and other settings remain unchanged.

All screenshots use the built-in Baby Buddy demo data. / Alle Screenshots verwenden die integrierten Baby-Buddy-Demodaten.

### Overview / Übersicht

Configurable recent-event cards, a daily task, compact history cards and quick actions in one view.<br>
Konfigurierbare Karten für letzte Ereignisse, eine Tagesaufgabe, kompakte Verlaufskarten und Schnellerfassungen in einer Ansicht.

![Configurable overview with recent events, history cards and quick actions](screenshots/plus-overview.png)

### Analytics / Auswertungen

Colour-consistent feeding, bottle, diaper, sleep, temperature and tummy-time analytics, including non-overlapping rolling 24-hour sleep windows.<br>
Farbliche konsistente Auswertungen für Stillen, Fläschchen, Windeln, Schlaf, Temperatur und Bauchlage – einschließlich nicht überlappender rollierender 24-Stunden-Schlaffenster.

![Analytics with rolling sleep windows and seven-day activity charts](screenshots/plus-analytics.png)

### Growth / Wachstum

Weight, height, head circumference and automatically calculated BMI in one place; optional WHO percentile overlays can be enabled per chart.<br>
Gewicht, Größe, Kopfumfang und automatisch berechneter BMI an einem Ort; optionale WHO-Perzentilkurven können je Diagramm eingeblendet werden.

![Growth charts for weight, height, head circumference and BMI](screenshots/plus-growth.png)

### Care tracker / Pflege-Tracker

Care history supports bathing and washing hierarchy, nail trimming, custom categories and direct entry editing.<br>
Der Pflegeverlauf unterstützt Bade- und Waschhierarchien, Nägel schneiden, eigene Kategorien und die direkte Bearbeitung von Einträgen.

![Care tracker with care history and configurable categories](screenshots/plus-care.png)

### Tasks and appointments / Aufgaben und Termine

Recurring tasks and one-off appointments are separate, with an appointment time and a scheduled reminder.<br>
Wiederkehrende Aufgaben und einmalige Termine sind getrennt; Termine besitzen eine Uhrzeit und eine zeitgesteuerte Erinnerung.

![Separate task and appointment sections](screenshots/plus-tasks-and-appointments.png)

### Notes and medication / Notizen und Medikamente

Medication history, notes and a compact, selectable temperature trend stay together without overloading the page.<br>
Medikamentenverlauf, Notizen und ein kompaktes auswählbares Temperaturdiagramm bleiben zusammen, ohne die Seite zu überladen.

![Notes, medication history and temperature trend](screenshots/plus-notes-and-medication.png)

### Browsable timeline / Durchblätterbarer Verlauf

The timeline groups a day's sleep, feeding, diaper and other events in chronological order, with incremental loading for longer histories.<br>
Der Verlauf fasst Schlaf-, Fütterungs-, Windel- und weitere Ereignisse eines Tages chronologisch zusammen und lädt längere Listen schrittweise nach.

![Browsable sleep timeline with incremental loading](screenshots/plus-timeline.png)

## Deutsch

### Was ist Baby Buddy Dashboard Plus?

Baby Buddy Dashboard Plus ist ein erweitertes Home-Assistant-Dashboard für [Baby Buddy](https://github.com/babybuddy/babybuddy), die eigentliche Anwendung für Erfassung und Datenhaltung von Mahlzeiten, Schlaf, Windeln, Medikamenten und Wachstum. Plus verbindet sich über den Baby-Buddy-API-Schlüssel mit einer bestehenden Instanz und ergänzt das ursprüngliche [Baby Buddy Dashboard](https://github.com/mbentancour/baby-buddy-dashboard) um ausführlichere Auswertungen, Pflege- und Alltagsorganisation, bearbeitbare Verläufe sowie weitreichende Personalisierung. Pflege, Aufgaben und Termine sind zusätzliche, lokal im geschützten Home-Assistant-App-Datenverzeichnis gespeicherte Plus-Funktionen.

Die Plus-Version wird als eigenständige App mit dem Slug `baby-buddy-dashboard-plus` installiert. Sie ersetzt weder Baby Buddy noch zwingend das originale Dashboard: Beide können parallel installiert sein. For a custom Home Assistant sidebar label, see [Custom sidebar name](#custom-sidebar-name).

### Auf einen Blick

| Du möchtest … | Dashboard Plus bietet … |
| --- | --- |
| den Alltag schnell erfassen | Schnellerfassungen, letzte Ereignisse, bearbeitbaren Tagesverlauf und optionale Karten |
| Muster erkennen | farblich abgestimmte Auswertungen für Fütterung, Fläschchen, Windeln, Schlaf, Temperatur und Bauchlage |
| Dinge außerhalb von Baby Buddy organisieren | lokalen Pflege-Tracker, Aufgaben, einmalige Termine und Erinnerungen |
| das Dashboard an eure Routine anpassen | auswählbare und sortierbare Karten, Sprache, Zeitformat, Themes, Farben und zeitgesteuerten Designwechsel |

### Projektgeschichte, Basis und Abgrenzung zum Original

Die erste Plus-Fork ging von **Baby Buddy Dashboard 1.2.8** aus. Mit **Baby Buddy Dashboard Plus 2.1.7** wurde die Basis auf den vollständigen Stand von **Baby Buddy Dashboard 1.7.7** von [Martin Bentancour](https://github.com/mbentancour/baby-buddy-dashboard) aktualisiert. Dadurch sind die bis dahin in der Main Branch verfügbaren Verbesserungen Bestandteil dieser Fork. Nachfolgende Änderungen des Originalprojekts werden bewusst geprüft und bei Bedarf einzeln übernommen.

Die ursprüngliche MIT-Lizenz und die Urheberhinweise bleiben erhalten. Baby Buddy Dashboard Plus ist kein offizielles Baby-Buddy- oder Home-Assistant-Projekt und steht in keiner Verbindung zu den jeweiligen Maintainer:innen.

**Die Rollen der drei Projekte:**

| Projekt | Aufgabe |
| --- | --- |
| [Baby Buddy](https://github.com/babybuddy/babybuddy) | Die eigentliche Anwendung: hier werden Kind, Mahlzeiten, Schlaf, Windeln, Medikamente und Wachstum gespeichert. |
| [Baby Buddy Dashboard](https://github.com/mbentancour/baby-buddy-dashboard) | Das ursprüngliche, schlanke Home-Assistant-Dashboard. |
| Baby Buddy Dashboard Plus | Diese Fork: erweitert das Dashboard um Auswertungen, Organisation und persönliche Anpassung. |

| Bereich | Baby Buddy Dashboard 1.7.7 | Baby Buddy Dashboard Plus |
| --- | --- | --- |
| Übersicht | Kompaktes Tages-Dashboard | Konfigurierbare Karten, Reihenfolge und Sichtbarkeit je Bereich, „letzte Ereignisse“ und optionale Mini-Verläufe |
| Auswertungen | Grundlegende Tages- und Wochenansichten | Getrennte Still-, Fläschchen-, Windel-, Schlaf-, Temperatur- und Bauchlage-Auswertungen mit einheitlichem Farbschema |
| Schlaf | Tagesbezogene Darstellung | Nicht überlappende rollierende 24-Stunden-Fenster, Tag-/Nacht-/Gesamtschlaf und Vergleich über mehrere Tage |
| Verlauf | Kurzlisten auf der Übersicht | Eigener, tageweise durchblätterbarer Zeitstrahl mit Bearbeiten/Löschen der Einträge |
| Wachstum | Messwerte und Originalfunktionen | Automatische BMI-Ermittlung aus zeitnahen Größen- und Gewichtsmessungen, Wachstumskurven und optionale WHO-Überlagerungen |
| Pflege | Nicht vorhanden | Pflegeverlauf, Bade- und Wascharten, frei definierbare Kategorien, Erinnerungen und Pflege-Kopfbereich nach Wunsch |
| Aufgaben | Nicht vorhanden | Tagesaufgaben, Erinnerungen, Vitamin-D-ähnliche Routinen und einmalige Termine mit Uhrzeit |
| Benachrichtigungen | Add-on-Konfiguration | Auswahl von Home-Assistant-Notify-Diensten bzw. Media-Playern, Testbenachrichtigung und Sprachansagen |
| Vorrat | Nicht vorhanden | Optionaler Windelgrößen- und Vorratsrechner mit Gewichtstrend, Unter-/Erwartungs-/Obergrenze und Prognosedaten |
| Erscheinungsbild | Theme des Originalprojekts | Unabhängige Sprach- und Zeitformatwahl, mehrere Farbspektren, Hell/Dunkel/Pastell sowie zeitgesteuerter Themenwechsel |

### Zusätzliche Funktionen im Detail

- **Anpassbare Übersicht:** Karten können je Tab ein- oder ausgeblendet und in der gewünschten Reihenfolge angeordnet werden. Das betrifft auch die Einträge der Übersicht und die Auswahl im Pflege-Kopfbereich.
- **Ereigniskarten und Verlauf:** Letzte Mahlzeit, Windel, Schlaf, Medikament und Bauchlage zeigen Zeit, Dauer und relevante Details. Listen laden zunächst in handlichen Schritten; nach zwei Erweiterungen kann bei Bedarf alles angezeigt werden.
- **Korrekturen von Daten:** Vergangene Baby-Buddy-Einträge können über den Zeitstrahl aufgerufen, bearbeitet oder gelöscht werden. Auch ein reiner Hygiene-Windelwechsel ohne nass/fest lässt sich erfassen.
- **Detaillierte Fütterungsanalyse:** Stillmahlzeiten werden nach links/rechts und Dauer ausgewertet. Fläschchen erscheinen getrennt mit Menge, Anzahl oder Dauer. Eng aufeinanderfolgende Stillseiten werden für die Abstandsmetrik als zusammenhängende Mahlzeit behandelt.
- **Schlafanalyse:** Neben Kalendertagen steht ein Vergleich gleich langer, nicht überlappender Zeitfenster zur Verfügung. Damit bedeutet beispielsweise „vor 24–48 h“ tatsächlich die 24 Stunden vor dem aktuellsten Fenster und nicht eine aufsummierte 48-Stunden-Zahl.
- **Wachstum und Gesundheit:** Gewicht, Größe, Kopfumfang, BMI und Körpertemperatur werden in verständlichen Kurven dargestellt. Die BMI-Berechnung berücksichtigt auch Messungen, die am selben oder an einem nahe gelegenen Tag erfasst wurden. WHO-Referenzkurven können optional eingeblendet werden.
- **Pflege-Tracker:** Vollbad, Ganzkörperwäsche und Katzenwäsche sind hierarchisch eingeordnet: Ein Vollbad zählt auch als Ganzkörper- und Katzenwäsche, ohne dass die Anzeige widersprüchlich wird. Zusätzlich sind etwa Nägel schneiden, Kümmelöl und frei benannte Pflegearten möglich. Einträge lassen sich im selben Dialog bearbeiten oder löschen. Für feste, ausdrücklich freigegebene Pflegearten können Home-Assistant-Automationen (etwa Zigbee-Taster oder Alexa-Routinen) über eine native, einmalig gekoppelte Home-Assistant-Aktion einen lokalen Eintrag erfassen — ohne YAML-Dateien oder manuell verwaltete Tokens. Einrichtung und Sicherheitsgrenzen stehen in der [Automationsanleitung](HOME_ASSISTANT_CARE_AUTOMATION.md).
- **Badeerinnerung:** Intervall und Uhrzeit für die Erinnerung an ein überfälliges Vollbad werden in den Einstellungen im Abschnitt Pflege-Einstellungen festgelegt.
- **Aufgaben und Termine:** Tägliche bzw. datumsbezogene Aufgaben können in der Übersicht erscheinen und nach dem Abhaken verschwinden. Einmalige Termine – etwa U-Untersuchungen oder Impfungen – besitzen einen eigenen Bereich, Terminzeit und eine Erinnerung am Termin- oder Vortag.
- **Medikamente und Notizen:** Regelmäßige Medikamente bleiben von Alltagsroutinen getrennt. Dosierung und nächstmögliche Gabe lassen sich erfassen; Notizen und Medikamentenverlauf bleiben übersichtlich und paginiert.
- **Benachrichtigungs-Test:** In den globalen Einstellungen können Notify-Dienste und optionale Media-Player ausgewählt, auf- und zugeklappt sowie mit einer frei zusammengesetzten Testmeldung geprüft werden. Die Uhrzeit wird unabhängig von der gewählten Sprache im 12- oder 24-Stunden-Format dargestellt.
- **Windelgrößen- und Vorratsrechner:** Nutzt standardmäßig überlappende Pampers-Gewichtsbereiche, die sich für andere Marken überschreiben lassen. Aus Gewichtstrend und tatsächlichem Verbrauch entstehen eine konservative Untergrenze, ein Erwartungswert und eine Obergrenze – jeweils mit voraussichtlichem Datum.
- **Mehrkind-Unterstützung:** Wenn die Baby-Buddy-API mehrere Kinder liefert, kann im Dashboard zwischen ihnen gewechselt werden. Persönliche Daten sind nicht im Quellcode oder im App-Namen fest verdrahtet.

### Installation via Home Assistant

1. In Home Assistant **Einstellungen → Apps → App-Store** öffnen.
2. Im Menü **Repositories** wählen und diese Repository-URL hinzufügen:

   ```text
   https://github.com/Biggim22/baby-buddy-dashboard-plus
   ```

3. **Baby Buddy Dashboard Plus** installieren und starten.
4. In der App-Konfiguration die URL deiner Baby-Buddy-Instanz und den API-Schlüssel eintragen.
5. Nach dem ersten Öffnen werden Sprache, Zeitformat, Darstellung, Benachrichtigungen und tab-spezifische Optionen direkt im Dashboard konfiguriert.

Die App benötigt Home Assistant ab der in [`config.yaml`](baby-buddy-dashboard-plus/config.yaml) angegebenen Version und eine erreichbare Baby-Buddy-Instanz mit API-Schlüssel. Die App speichert die Zugangsdaten nicht im Browser-Bundle; lokale Einstellungen, Aufgaben, Termine und Pflegeeinträge werden im geschützten App-Datenverzeichnis von Home Assistant abgelegt. Bitte behandle Sicherungen dieses Verzeichnisses trotzdem wie persönliche Familiendaten.

### Optionale Home-Assistant-Integration via HACS

**App und Integration sind zwei getrennte Installationen.** Die App aus dem App-Store stellt das Dashboard bereit. Die zusätzliche Integration ab Version **2.4.6** stellt die Aktion `baby_buddy_dashboard_plus.log_care` in Home Assistant bereit, damit etwa ein Zigbee-Button oder eine Automation einen Pflegeeintrag erfassen kann. Für die normale Nutzung des Dashboards ist HACS nicht erforderlich.

Voraussetzungen: Die Plus-App ab 2.4.6 läuft auf derselben Home-Assistant-Installation, und [HACS](https://www.hacs.xyz/docs/use/) ist bereits eingerichtet.

1. In **HACS → ⋮ → Benutzerdefinierte Repositories** diese URL hinzufügen:

   ```text
   https://github.com/Biggim22/baby-buddy-dashboard-plus
   ```

2. Als Typ **Integration** wählen und das Repository hinzufügen.
3. In HACS nach **Baby Buddy Dashboard Plus** suchen und herunterladen. Das Hinzufügen des Repositorys allein installiert die Integration noch nicht.
4. **Home Assistant neu starten** – nicht nur die Dashboard-App.
5. Das Dashboard über die HA-Seitenleiste öffnen, das gewünschte Kind auswählen und unter **Einstellungen (Zahnrad oben rechts) → Home-Assistant-Aktionen** die erlaubten Pflegearten auswählen und speichern.
6. **Erst jetzt den einmaligen Kopplungscode erzeugen.** Er ist zehn Minuten gültig.
7. Unter **Einstellungen → Geräte & Dienste → Integration hinzufügen** nach **Baby Buddy Dashboard Plus** suchen und den Code eingeben.
8. Im Automationseditor die Aktion `baby_buddy_dashboard_plus.log_care` auswählen und eine freigegebene Pflegeart festlegen. Für eine eigene Pflegeart ist zusätzlich eine Kategorie erforderlich.

Keine Änderungen an `configuration.yaml` oder `secrets.yaml` und kein manuell verwalteter Token sind nötig. Die erste Integrationsversion koppelt **ein Kind** mit **einer Plus-App auf derselben HA-Installation**; das Dashboard selbst kann weiterhin zwischen mehreren Kindern wechseln. Details, Grenzen und Fehlerhilfe stehen in der [Anleitung für Pflege-Automationen](HOME_ASSISTANT_CARE_AUTOMATION.md).

App-Updates kommen über den Home-Assistant-App-Store; Updates der zusätzlichen Integration über HACS. Beide Komponenten werden getrennt aktualisiert.

Ab **2.4.7** können zusätzlich ausdrücklich freigegebene Aufgaben über `baby_buddy_dashboard_plus.complete_task` abgehakt werden, beispielsweise eine selbst ausgewählte Vitamin-D-Aufgabe. Dabei entsteht kein Medikamenteneintrag und es wird keine Dosierung abgeleitet. `log_measurement` speichert gemessene Temperatur, Körpergröße oder Gewicht mit expliziter Einheit direkt in Baby Buddy; `get_last_care` fragt den letzten Zeitpunkt einer freigegebenen Pflegeart ab. Alle drei Aktionen liefern Rückgabedaten für Automationen. Dafür **App und HACS-Integration auf 2.4.7 aktualisieren**, dann die gewünschten Aufgaben und Messwerttypen in den Pflege-Einstellungen freigeben. Grenzen, Einheiten und sichere Wiederholungen stehen in der [Automationsanleitung](HOME_ASSISTANT_CARE_AUTOMATION.md#tasks-measurements-and-care-queries-247). Ein Alexa Skill ist eine separate Anbindung und wird dadurch nicht automatisch installiert.

### Entwicklung und Lokaler Start

```bash
cp .env.example .env
# BABY_BUDDY_URL und BABY_BUDDY_API_KEY in .env setzen
./run_local.sh
```

Für einen Produktionsbuild:

```bash
cd baby-buddy-dashboard-plus/frontend
npm ci
npm run build
```

### Hinweise

- Das Dashboard ist eine Organisations- und Visualisierungshilfe, keine medizinische Beratung. Bei Fragen zu Medikamenten, Fieber, Ernährung oder Wachstum gilt immer die fachliche Einschätzung von Ärzt:innen bzw. Hebammen.
- Die App kann vorhandene Baby-Buddy-Daten ändern oder löschen, wenn diese Aktionen bewusst im Zeitstrahl oder in Bearbeitungsdialogen ausgelöst werden.
- Fehlerberichte und Verbesserungsvorschläge sind willkommen. Bitte niemals API-Schlüssel, interne URLs, Namen oder Gesundheitsdaten in Issues veröffentlichen.

---

## English

### What is Baby Buddy Dashboard Plus?

Baby Buddy Dashboard Plus is an extended Home Assistant dashboard for [Baby Buddy](https://github.com/babybuddy/babybuddy), the application responsible for entering and storing feedings, sleep, diapers, medication and growth data. It connects to an existing Baby Buddy instance through its API key and builds on the approachable [Baby Buddy Dashboard](https://github.com/mbentancour/baby-buddy-dashboard) interface with richer analytics, care and daily-life tracking, editable history, and extensive personalisation. Care, tasks and appointments are additional Plus features stored locally in Home Assistant's protected app-data directory.

Plus installs as a separate app with the `baby-buddy-dashboard-plus` slug. It does not replace Baby Buddy and does not require replacing the upstream dashboard; both can be installed in parallel. For a custom Home Assistant sidebar label, see [Custom sidebar name](#custom-sidebar-name).

### At a glance

| If you want to … | Dashboard Plus provides … |
| --- | --- |
| record everyday events quickly | quick actions, last-event cards, an editable day-by-day history, and optional cards |
| spot patterns | colour-consistent analytics for feeding, bottles, diapers, sleep, temperature, and tummy time |
| organise things outside Baby Buddy | a local care tracker, tasks, one-off appointments, reminders, and an optional Home Assistant calendar bridge |
| tailor the dashboard to your routine | selectable and reorderable cards, language, time format, themes, colours, and scheduled appearance switching |

### Project history, upstream base and scope

The first Plus fork started from **Baby Buddy Dashboard 1.2.8**. With **Baby Buddy Dashboard Plus 2.1.7**, the fork was rebased onto the complete **Baby Buddy Dashboard 1.7.7** codebase by [Martin Bentancour](https://github.com/mbentancour/baby-buddy-dashboard). This brought the upstream main-branch improvements available up to that version into Plus. Upstream changes released later are reviewed and ported deliberately, when appropriate.

The original MIT licence and attribution are retained. Baby Buddy Dashboard Plus is an independent community fork; it is not an official Baby Buddy or Home Assistant project and is not affiliated with either project’s maintainers.

**How the three projects fit together:**

| Project | Role |
| --- | --- |
| [Baby Buddy](https://github.com/babybuddy/babybuddy) | The primary application: it stores children, feedings, sleep, diapers, medication, and growth data. |
| [Baby Buddy Dashboard](https://github.com/mbentancour/baby-buddy-dashboard) | The original, lightweight Home Assistant dashboard. |
| Baby Buddy Dashboard Plus | This fork: it extends the dashboard with analytics, organisation, and personalisation. |

| Area | Baby Buddy Dashboard 1.7.7 | Baby Buddy Dashboard Plus |
| --- | --- | --- |
| Overview | Compact daily dashboard | Configurable cards, per-section order and visibility, last-event cards, optional compact trend charts |
| Analytics | Basic daily and weekly views | Separate breastfeeding, bottle, diaper, sleep, temperature, and tummy-time analytics with a consistent colour system |
| Sleep | Calendar-day presentation | Non-overlapping rolling 24-hour windows, day/night/total sleep, and multi-day comparisons |
| History | Short overview lists | Dedicated day-by-day, browsable timeline with edit and delete actions |
| Growth | Measurements and upstream features | Automatic BMI calculation from nearby height/weight measurements, growth charts, and optional WHO overlays |
| Care | Not available | Care history, bathing and washing types, custom categories, reminders, and configurable care header |
| Tasks | Not available | Daily tasks, reminders, vitamin-D-style routines, and one-off appointments with a time |
| Calendar | Not available | Optional bridge to selected Home Assistant calendars, including CalDAV calendars, with explicit import and export |
| Notifications | Add-on configuration | Select Home Assistant notify services and media players, test notifications, and optional voice announcements |
| Stock planning | Not available | Optional diaper-size and stock calculator using weight trend plus conservative, expected, and upper estimates |
| Paediatric visits | Not available | Selectable factual report for a date range, printable or saveable as PDF locally; never a medical assessment |
| Appearance | Upstream theme | Independent language and time format, multiple colour spectra, light/dark/pastel themes, and scheduled theme switching |

### Plus features in detail

- **Customisable overview:** Cards can be shown, hidden and reordered per tab. The same approach applies to overview event groups and the care header.
- **Last-event cards and history:** Last feeding, diaper, sleep, medication and tummy time include time, duration and useful details. Long lists load in manageable steps; after two expansions, an explicit “show all” action is available.
- **Data corrections:** Past Baby Buddy records can be opened, edited or deleted from the timeline. A hygiene-only diaper change without wet/solid content can also be recorded.
- **Detailed feeding analytics:** Breastfeeding is evaluated by left/right side and duration. Bottles are shown separately by volume, count or duration. Closely spaced breast sides are treated as one feeding when calculating intervals.
- **Sleep analytics:** Alongside calendar days, Plus provides equal-length, non-overlapping rolling windows. “24–48 h ago” therefore means the 24 hours immediately before the latest window, not a cumulative 48-hour total.
- **Growth and health:** Weight, height, head circumference, BMI and body temperature are displayed in clear charts. BMI calculation also considers measurements entered on the same or nearby days. WHO reference curves can be enabled when desired.
- **Paediatric report:** A deliberately factual report can be created for a chosen period with only the sections a family selects: measurements, temperature, medication, activity totals, care and appointments. It opens in a local browser print view for “Save as PDF” and includes no diagnosis or medical recommendation.
- **Care tracker:** Full baths, full-body washes and quick washes follow a hierarchy: a full bath also counts as a full-body and quick wash, avoiding conflicting “last wash” values. Nail trimming, caraway oil tummy rubs and custom care types are supported. Caraway oil suppositories are logged as medication; older care entries can be transferred once from the Care tab. Edit and delete actions live together in the edit dialog. Explicitly enabled care types can also be logged by Home Assistant automations such as Zigbee buttons or Alexa routines through a native, one-time-paired Home Assistant action — without YAML files or manually managed tokens; see the [automation guide](HOME_ASSISTANT_CARE_AUTOMATION.md) for setup and limits.
- **Bath reminders:** The full-bath interval and reminder time are configured in Settings under Care settings.
- **Tasks, appointments and calendar:** Daily or date-specific tasks can appear on the overview and disappear when completed. One-off appointments – for example check-ups or vaccinations – have their own section, appointment time, and a reminder on the appointment day or the day before. Selected Home Assistant calendars, including CalDAV calendars configured there, can show their upcoming events in Plus. An event can be imported once as a local appointment; a local appointment can be exported explicitly. Credentials stay in Home Assistant and there is deliberately no opaque automatic two-way sync.
- **Medication and notes:** Recurring medication stays separate from everyday routines. Dose and next allowed dose can be recorded while medication history and notes remain compact and paginated. An optional personal medication list, created entirely by the family, offers quick selection of name and preferred unit; it contains no doses, intervals or recommendations.
- **Notification testing:** Global settings provide collapsible selection of notify services and optional media players, plus a composable test message. The 12/24-hour time setting is independent from the selected language.
- **Diaper size and stock calculator:** Uses overlapping Pampers weight ranges by default, with editable ranges for other brands. Typical wear times, the WHO growth curve and real diaper use produce lower, expected and upper estimates for the switch to the next size, each with a projected date. When several sizes fit the current weight, each one can be browsed with its own forecast. Recorded size changes replace the estimated start date and adjust the expected wear time to the child.
- **Multiple children:** When the Baby Buddy API returns more than one child, the dashboard can switch between them. Personal names, addresses and health data are never hard-coded into the source or app title.

### Install through Home Assistant

1. Open **Settings → Apps → App Store** in Home Assistant.
2. Open **Repositories** from the menu and add:

   ```text
   https://github.com/Biggim22/baby-buddy-dashboard-plus
   ```

3. Install and start **Baby Buddy Dashboard Plus**.
4. Enter the URL of your Baby Buddy instance and its API key in the app configuration.
5. After first launch, configure language, time format, appearance, notifications and page-specific options from inside the dashboard.

The app requires the Home Assistant version declared in [`config.yaml`](baby-buddy-dashboard-plus/config.yaml) and a reachable Baby Buddy instance with an API key. Credentials are not embedded in the browser bundle. Local settings, tasks, appointments and care records live in Home Assistant’s protected app-data directory; backups of that directory should still be treated as personal family data.

### Optional Home Assistant integration through HACS

**The app and integration are separate installations.** The App Store app provides the dashboard. The additional integration, available from **2.4.6**, provides the Home Assistant action `baby_buddy_dashboard_plus.log_care`, allowing a Zigbee button or automation to record Care entries. HACS is not required for normal dashboard use.

Prerequisites: Plus app 2.4.6 or newer running on the same Home Assistant installation, and [HACS](https://www.hacs.xyz/docs/use/) already set up.

1. Open **HACS → ⋮ → Custom repositories** and add:

   ```text
   https://github.com/Biggim22/baby-buddy-dashboard-plus
   ```

2. Select **Integration** as the repository type and add it.
3. Find **Baby Buddy Dashboard Plus** in HACS and download it. Adding the repository alone does not install the integration.
4. **Restart Home Assistant**, not just the dashboard app.
5. Open the dashboard through the HA sidebar, select the intended child, and enable and save the allowed Care types under **Settings (gear, top right) → Home Assistant actions**.
6. **Generate the one-time pairing code only now.** It expires after ten minutes.
7. Open **Settings → Devices & services → Add integration**, search for **Baby Buddy Dashboard Plus**, and enter the code.
8. In the automation editor, select `baby_buddy_dashboard_plus.log_care` and an enabled Care type. Custom Care also requires a category label.

No edits to `configuration.yaml` or `secrets.yaml`, and no manually managed token are required. This initial integration pairs **one child** with **one Plus app on the same HA installation**; the dashboard itself can still switch between multiple children. See the [Care automation guide](HOME_ASSISTANT_CARE_AUTOMATION.md) for details, limitations and troubleshooting.

App updates come through the Home Assistant App Store; updates to the additional integration come through HACS. Update the two components separately.

From **2.4.7**, explicitly enabled tasks can also be checked off with `baby_buddy_dashboard_plus.complete_task`, such as a user-selected Vitamin D checklist task. This creates no medication record and infers no dosage. `log_measurement` saves measured temperature, height or weight with an explicit unit directly in Baby Buddy; `get_last_care` reads the last timestamp of an enabled Care type. All three actions support response data for automations. **Update both the app and HACS integration to 2.4.7**, then enable the intended tasks and measurement types in Care settings. See the [automation guide](HOME_ASSISTANT_CARE_AUTOMATION.md#tasks-measurements-and-care-queries-247) for limits, units and retry safety. An Alexa Skill is a separate connection and is not installed automatically.

### Development and local run

```bash
cp .env.example .env
# Set BABY_BUDDY_URL and BABY_BUDDY_API_KEY in .env
./run_local.sh
```

For a production build:

```bash
cd baby-buddy-dashboard-plus/frontend
npm ci
npm run build
```

### Notes

- This dashboard is an organisation and visualisation tool, not medical advice. For medication, fever, nutrition or growth questions, always follow qualified medical guidance.
- The app can change or delete existing Baby Buddy records only when those actions are deliberately requested from the timeline or an edit dialog.
- Bug reports and ideas are welcome. Never include API keys, internal URLs, names or health data in public issues.

## License and attribution

Baby Buddy Dashboard Plus is distributed under the [MIT License](LICENSE). It retains the attribution and licence of its upstream base, [Baby Buddy Dashboard](https://github.com/mbentancour/baby-buddy-dashboard), version 1.7.7. Baby Buddy itself is a separate project with its own licence and community.


## Custom sidebar name

Home Assistant can persist a custom label for the existing app panel using its
native `frontend/update_panel` WebSocket command. This has been verified with
Home Assistant Core 2026.12.3. The label is shared by all users and survives app
panel re-registration; it is not tied to the child selected in Dashboard Plus.
No additional dashboard, custom integration, pairing or app update is required.
The app's own name in the app store remains Baby Buddy Dashboard Plus.

There is currently no Dashboard Plus setting that automatically switches the
sidebar label to the selected child's name. Earlier README wording incorrectly
claimed that this was available. Home Assistant's built-in dashboard editor does
not list app panels, so the example below uses the supported WebSocket command.

For administrators comfortable with the browser developer console:

1. Enable **Show in sidebar** on the installed Dashboard Plus app.
2. Open the main Home Assistant page as an administrator, then open the browser
   developer console in that page's top-level context (not the app iframe).
3. Read the registered panels and find the one whose `config.addon` identifies
   Dashboard Plus. Use the returned `url_path`; a different repository source can
   give the app a different prefix.

   ```javascript
   const ha = document.querySelector('home-assistant').hass;
   const panels = await ha.callWS({type: 'get_panels'});
   console.table(Object.values(panels).filter(panel =>
     panel.component_name === 'app' &&
     panel.config?.addon?.endsWith('_baby-buddy-dashboard-plus')
   ));
   ```

4. Replace the placeholder path below with that panel's exact `url_path`, and
   choose a label. Only the title is changed; visibility, icon and access stay as
   configured in Home Assistant.

   ```javascript
   await ha.callWS({
     type: 'frontend/update_panel',
     url_path: 'REPLACE_WITH_THE_RETURNED_URL_PATH',
     title: 'Baby diary'
   });
   ```

5. Read the panel again with `get_panels` to verify its `title`. Reload the page
   if an already open client still shows the previous label.

To restore the app's original title, send the same update with `title: null`.
This removes only the title override. Do not edit Home Assistant's `.storage`
files or the app manifest to rename the sidebar entry.

The commands use the administrator's existing Home Assistant session. No access
token or Baby Buddy API key needs to be copied into the console or shared.
Older Home Assistant versions may respond with `unknown_command`; in that case
the example makes no change. Do not infer the minimum supported version from
the verified version above.

Reference: [Home Assistant Core 2026.12.3 panel configuration API](https://github.com/home-assistant/core/blob/2026.12.3/homeassistant/components/frontend/__init__.py).
