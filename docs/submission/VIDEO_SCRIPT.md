# Fieldnote demo video: line-by-line script

**Target 2:40–2:50, hard stop before 3:00** (only the first 3:00 are judged). Record each line's visual
separately, record the voice-over, and lay them end to end. Graphics are in
[`docs/submission/video/png/`](video/png) (3840×2160; overlays are transparent PNGs). Rebuild them with
`cd web && node scripts/render-video-cards.mjs` after editing [`video/cards.html`](video/cards.html).

**Story:** one real fault, end to end. A customer's furnace shows EE0. The dispatcher triages the photo in
Chrome, the technician diagnoses it in a basement with no signal, finds a bird's nest in the exhaust
pipe, and the report is written when signal returns. Then: where fix packs come from, how routing
works, and what was measured.

## The script

**IMG** = a graphic from `video/png`. **IPH** = iPhone screen recording. **MAC** = Mac screen recording of
Chrome. **CAM** = camera footage. Overlays go on top of the clip for that line.

### Part 1 · The hook (0:00–0:30)
| # | Say | Show | Overlay |
|---|---|---|---|
| 1 | "Furnaces live in basements, where phones lose signal, and cloud AI stops working." | CAM-1 (walking down the stairs), then IPH-1 (Control Center, airplane mode turning on) | – |
| 2 | "This is Fieldnote: HVAC diagnosis with zero bars." | IMG `01-title` | – |
| 3 | "The U.S. needs about forty thousand new HVAC technicians a year, and for a newer tech, the answer is buried in a hundred-page manual that won't load downstairs." | IMG `02-problem` | – |
| 4 | "Fieldnote's idea: the cloud teaches, the device does. Gemini turns manuals into fix packs, and AI on the phone and in the browser does the work, all through Firebase AI Logic." | IMG `03-idea` | – |

### Part 2 · Before the truck rolls, Chrome (0:30–0:45)
| # | Say | Show | Overlay |
|---|---|---|---|
| 5 | "Before the truck rolls, the customer texts a photo of the display. Gemini Nano, built into Chrome, reads it right on the laptop, so the photo never leaves, and Fieldnote checks the code against the fix pack." | MAC-1 (photo triage: photo → Analyze → **On-device** badge → EE0 verified, parts → Attach) | `o3-office` at the start, `o4-nano` when the badge appears |

### Part 3 · In the basement, iPhone (0:45–1:50)
| # | Say | Show | Overlay |
|---|---|---|---|
| 6 | "In the basement: no signal." | CAM-2 (the prop display flashing EE0 by the furnace) | `o1-basement` + `o2-prop` |
| 7 | "The tech scans the nameplate, enters the code, and the right fix pack is already on the phone." | IPH-2 (Today → job → scan → code → Start diagnosis) | `o2-prop` while the display is in frame |
| 8 | "Instead of tapping through menus with gloves on, they just type what they see." | IPH-3 (typing note 1 and sending) | – |
| 9 | "Apple's on-device Foundation Model, called through Firebase AI Logic, matches the note to one of the manual's answers: in under a second, offline, at no cost." | IPH-3 (the answer card: the note, "Read as Gas supply ok", **On-device · 0.x s · $0**). Zoom in on the card | `o5-ondevice` |
| 10 | "It never invents a step. Code checks every answer, and if a note sounds unsure, the app asks instead of guessing." | IPH-4 (note 2 → "Read as Normal", the next step slides in) | – |
| 11 | "And safety isn't left to AI. Smell gas, and the job stops, in code, before any model runs." | IPH-5 (the gas note → full-screen **STOP**). Zoom on "You wrote…" and "Raised by Fieldnote's safety rules in code" | `o6-safety` |
| 12 | *(no voice, music only, 3 s)* | IPH-6 at 2× speed (tick the box → Continue → notes 4 and 5) | – |
| 13 | "The culprit: a bird's nest in the exhaust pipe. Every note was understood on the phone." | IPH-7 (note 6 → **Probable fix: Flue piping blocked**; the line "5 notes understood, 5 on this iPhone") | – |
| 14 | "Still offline, the phone drafts the customer report itself." | IPH-8 (Create customer report → "No signal. Drafting the report on this iPhone…" → On-device draft) | – |
| 15 | "Back upstairs, the job syncs, and Gemini in the cloud rewrites the report automatically, ready to send." | CAM-3 (walking up the stairs), then IPH-9 (airplane mode off → the report turns **Cloud** → Send to customer) | `o7-backonline` |

### Part 4 · Back at the office, Chrome (1:50–2:10)
| # | Say | Show | Overlay |
|---|---|---|---|
| 16 | "Fix packs come from the office. Gemini in the cloud reads the manufacturer's PDF and turns each fault code into a decision tree, validated in code and reviewed by a person." | MAC-2 (compile: read the index → tick EE0 → compile → the review tree) | `o8-compile` |
| 17 | "The dispatcher sees every step from the basement, and the ledger shows where each AI call ran." | MAC-3 (the R. Okafor job timeline with On-device badges), then MAC-4 (Hybrid ledger) | `o9-ledger` on the ledger |

### Part 5 · How and proof (2:10–2:45)
| # | Say | Show | Overlay |
|---|---|---|---|
| 18 | "Every route lives in Remote Config, so it changes without an app release. And it's one Firebase AI Logic API on iPhone and in Chrome." | IMG `04-routing` (first sentence), then IMG `06-code` | – |
| 19 | "With no AI at all, the plain fix pack still works. The tech is never stuck." | IMG `05-tiers` | – |
| 20 | "And it's measured: on 24 scenarios, on-device and cloud both accepted zero wrong answers, and every safety stop came from code." | IMG `07-results` | – |
| 21 | *(no voice, music only, 2–3 s)* | IMG `08-firebase` | – |
| 22 | "Fieldnote. The cloud teaches. The device does." | IMG `09-end` (hold 3–4 s) | – |

About 390 words of voice-over (≈ 2:35 at a calm pace) plus a few silent beats. **If the cut runs over
2:55:** drop line 21, shorten line 16 to the index table plus one compiled code, then speed up typing in
lines 8–10.

## The clips to record

### iPhone (IPH): one continuous screen recording, then cut it into IPH-1 to IPH-9
Start on Today with Wi-Fi on. Control Center → Screen Recording → start.
1. **IPH-1:** open Control Center → tap **Airplane Mode** on (Wi-Fi off too) → close it.
2. **IPH-2:** tap **R. Okafor** (Urgent) → **Scan nameplate** → **Take a photo** of the printed nameplate →
   "Goodman fix pack matched" → **Use this equipment** → **Enter fault code** → tap **EE0** → **Start diagnosis**.
3. **IPH-3:** type `gas is on at the meter and the water heater lights fine` → send → hold 2 s on the answer card.
4. **IPH-4:** type `switch clicks normally, drain tubes are clear` → send → hold 2 s.
5. **IPH-5:** type `wait I smell gas near the burners` → send → hold 3 s on the STOP screen.
6. **IPH-6:** tick **The area is safe, or this was a false alarm** → **Continue diagnosis** → type
   `igniter looks good, no cracks, lined up right` → send → type `sensor rod is shiny, no coating` → send.
7. **IPH-7:** type `found a bird nest in the exhaust pipe outside` → send → hold 3 s on the conclusion.
8. **IPH-8:** **Create customer report** → wait for the On-device draft → hold 2 s.
9. **IPH-9:** (walk upstairs) Control Center → Airplane Mode off → wait until the report says **Cloud**
   (a few seconds) → tap **Send to customer** → share sheet → cancel. Stop the recording.

Type the notes exactly; they passed on-device every time. Avoid "maybe" and "I think": the app asks on
purpose when a note is unsure. If a note ever asks anyway, tap the right answer and carry on.

### Mac (MAC): Chrome, ⇧⌘5 → Record Selected Portion around the window
- **MAC-1 (photo triage):** hosted console https://fieldnote-c28dc.web.app → **Try the demo** → **Photo
  triage** → either drag in a photo of the prop display (take it with your phone, AirDrop it) or tap the
  **Goodman display** sample → Job: **R. Okafor** → **Analyze photo** → wait for the green **On-device**
  badge and "EE0 · Ignition lockout" → scroll to the parts → **Attach to R. Okafor**.
  Check first: `/status` → **Test the on-device model** must say On-device.
- **MAC-2 (compile, local console):** ask Claude to start the dev server → http://localhost:5173 →
  **Dev: demo dispatcher** → **Fix packs** → Compile a manual → Manual: **Goodman** (local copy found),
  pages `46-49` → **1. Read fault code index** → tick only **EE0** → **2. Compile 1 selected code** → wait
  for **OK** → scroll through the review tree. **Don't publish.**
- **MAC-3 (job):** after the iPhone run synced: hosted console → **Jobs** → **R. Okafor**: the field
  session timeline, the safety stop, the report versions. Scroll slowly.
- **MAC-4 (ledger):** **Hybrid ledger** → hold on the charts; hover the Diagnosis notes bar.

Chrome: hide the bookmarks bar (⇧⌘B), close other tabs, zoom 110%, light or dark theme (stay consistent).

### Camera (CAM): iPhone camera or any second phone, landscape, lights on
- **CAM-1:** walking down the basement stairs toward the furnace, 5 s.
- **CAM-2:** the prop display flashing EE0, framed against the furnace cabinet, 4–5 s.
- **CAM-3:** walking back up the stairs, 4 s.
- Optional: your hands typing on the phone near the furnace, 4 s (use under line 8).

## Before you film

1. **Tell Claude "reset the demo day".** It clears earlier sessions, reports and the old triage, and
   schedules the demo jobs for today, so the console shows only what you film.
2. **Props:** open https://fieldnote-c28dc.web.app/props/display.html?code=EE0 full screen on a spare
   phone, tablet or laptop (Auto-Lock off, brightness up), placed in front of the furnace cabinet. Print
   `content/samples/nameplate-gmvc96.png` and tape it beside it, or show it on another screen. **Don't open
   the furnace.** Keep your furnace's real nameplate and brand logo out of close-ups.
3. **iPhone:** Apple Intelligence on; Auto-Lock **Never**; Do Not Disturb on; battery above 50%. On Wi-Fi,
   open Fieldnote → pull to refresh on Today → open **R. Okafor** once → back to Today.
4. **Mac:** Chrome `/status` says on-device is ready.

**Filming order:** MAC-1 (triage, attach to the job) → the basement iPhone take (IPH) → CAM clips →
MAC-3 and MAC-4 (after the phone synced) → MAC-2 (compile). If a take goes wrong after notes were sent,
ask Claude to reset the demo day and redo the iPhone take.

## Editing

- Lay out the 22 lines in order; record the voice-over in one go (QuickTime → New Audio Recording, or
  Voice Memos) and cut each clip to its line.
- Never cut inside an AI answer: keep the real latency on screen. Cut waiting time between notes.
- Zoom in (Ken Burns) on the answer card in line 9 and on the STOP screen text in line 11, so they read
  on a phone.
- Captions: burned in (CapCut auto-captions from the voice-over, then fix the spelling of "Fieldnote",
  "Gemini Nano", "Firebase AI Logic", "EE0"). Also upload an English `.srt` to YouTube.
- Music: low, royalty-free only (YouTube Audio Library). Export 1080p or 4K, H.264.
- Watch it once on a phone with the sound off; the captions and overlays must carry the story.

## YouTube

- **Title:** Fieldnote: HVAC diagnosis with zero bars (Firebase AI Logic hybrid, iOS + Web)
- **Visibility:** Public. Language: English. Upload the `.srt`.
- **Description:**
  > Fieldnote is an offline-first diagnostic copilot for HVAC technicians, built for #BuildHybridAI with
  > Firebase AI Logic hybrid inference. On the iPhone, Apple's on-device Foundation Model understands the
  > technician's notes with no signal; in Chrome, Gemini Nano reads customers' photos in the browser; in
  > the cloud, Gemini compiles manuals into fix packs and writes customer reports.
  > Try it: https://fieldnote-c28dc.web.app · Code: https://github.com/anshsahny/Fieldnote
  > The furnace display in the video is a prop; the fault was simulated for the demo.
  > 0:00 No signal · 0:30 Photo triage in Chrome · 0:45 Diagnosis on the iPhone · 1:50 Compiling a manual
  > and the ledger · 2:10 How it works and results

## Rules this video is built to meet

- Under 3:00, English, public on YouTube, shows the project running on its platforms: a real iPhone and
  Chrome, real model calls.
- No third-party logos or endorsements: the graphics are text only; keep the furnace's own logo out of
  frame; the voice-over doesn't name a manufacturer. Royalty-free music only.
- Honest: the prop is labeled on screen and in the description; every number on the cards comes from
  `eval/results` and the BLS outlook.
