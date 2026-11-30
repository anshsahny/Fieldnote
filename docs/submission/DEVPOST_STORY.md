**Try it:** [fieldnote-c28dc.web.app](https://fieldnote-c28dc.web.app) → **Try the demo** (no account needed) · **Code:** [github.com/anshsahny/Fieldnote](https://github.com/anshsahny/Fieldnote) (Apache-2.0)

## Inspiration
Furnaces live in basements and mechanical rooms, exactly where phones lose signal. The manual is a 50 to 130 page PDF that won't download down there, and the technician is often new: the U.S. Bureau of Labor Statistics projects about **40,600 HVAC technician openings a year** and 11% growth through 2035. Cloud AI assistants stop working at the top of the basement stairs. I wanted the AI to come down the stairs with the technician.

## What it does
**For the technician (iPhone, offline-first).** Scan the nameplate (Apple Vision OCR) to pick the right fix pack, enter the code on the furnace display, and follow the steps. Instead of hunting for buttons with gloves on, the tech types what they see in plain words, like *"switch clicks normally, drain tubes are clear"*. **Apple's on-device Foundation Model, through Firebase AI Logic,** matches the note to one of the step's answers in about 0.7 seconds, for $0, with zero bars. Every answer shows what was read and where it ran (`On-device · 0.7 s · $0`), with one-tap undo. Typing *"wait, I smell gas"* stops the job with a full-screen safety stop, raised by code before any model runs. Still offline, the phone drafts the customer report itself; when signal returns, the session syncs and Gemini in the cloud rewrites the report, ready to send.

**For the dispatcher (Chrome).** Before the truck rolls, **Gemini Nano 4, built into Chrome, reads the customer's photo of the furnace display** (text + image input), checks the code against the fix pack, and lists the parts to bring, so a photo of someone's home never leaves the browser. Manuals become fix packs here too: **Gemini in the cloud** compiles a manufacturer's troubleshooting pages into a validated decision tree (fault codes, causes, checks, safety stops, page references) that a person reviews and publishes to every tech's phone. The **Hybrid Ledger** shows where every AI call ran, how fast, and what it would have cost in the cloud.

## How I built it
The rule is **the cloud teaches, the device does.** A big cloud model reads the manual once and compiles a compact decision tree. A small on-device model then only has to map plain words to one of a few allowed answers, which small models do well, and code checks every answer.

**Where each feature runs (Firebase AI Logic hybrid inference):**
- **Diagnosis notes, iPhone:** on-device first. `HybridModelProvider.hybridModel(primary: SystemLanguageModel, secondary: Gemini)`. Works offline, ~0.7 s, $0.
- **Photo triage, Chrome:** on-device first. `getGenerativeModel` with `mode: 'prefer_on_device'` and image input for Gemini Nano 4. Customers' photos stay in the browser.
- **Nameplate, iPhone:** Apple Vision OCR, then the on-device model. Serial numbers are never sent.
- **Customer report, iPhone:** cloud first for better long-form writing; drafted on-device when offline and upgraded on reconnect.
- **Manual PDF → fix pack, Chrome:** cloud only. PDF input needs the big model, and it's done once per manual.
- **Safety stops, fault-code lookup, pack validation:** code on both platforms, never delegated to a model.

**Never a dead end:** on-device first, the cloud when it helps, and the plain fix pack with tap answers when no model is available. Safety stops are code in every tier.

**The rest of Firebase does real work:**
- **Remote Config** holds every route, the cloud model names, prompt versions and the confidence threshold, so routing changes without an app release.
- **App Check** protects every Gemini call (reCAPTCHA Enterprise on web; App Attest in iOS release builds, the debug provider in development).
- **Firestore** offline persistence carries packs, jobs, sessions and reports through dead zones; a session resumes even after the app is killed.
- **Authentication** scopes data per shop and powers the one-click demo for judges. **Hosting** serves the console.

**Structured output everywhere:** `@Generable` on iOS and a JSON schema on web, validated against the step's allowed answers. Hedged or low-confidence notes become a one-tap question instead of a guess. Prompts live once in `shared/prompts/*.md`, versioned, and both platforms load the same text.

Built with **Claude Code** and the official **Firebase Agent Skills** (AI Logic, Remote Config, Firestore, security rules, Hosting).

## Measured, not assumed
24 scenarios and 64 technician notes (clean, messy, hedged, safety, trade knowledge), with the same prompt and code checks on every route:

- **iPhone · on-device (Apple Foundation Model):** 54/56 clear notes right, **0 wrong answers accepted**, median **0.65 s**, $0
- **iPhone · cloud (Gemini 3.5 Flash-Lite):** 56/56, **0 wrong**, median 0.93 s
- **Chrome · on-device (Gemini Nano 4):** 55/56 (the miss asked the tech), **0 wrong**, median 1.58 s, $0
- **Chrome · cloud (Gemini 3.5 Flash-Lite):** 56/56, **0 wrong**, median 1.2 s
- **Every route:** unsure notes asked the tech 4/4; safety stops 4/4, raised by code with no model call

Every miss is a safe one. On the iPhone, one note asked the tech and one tripped Apple's on-device safety filter (the app now retries on the device, then asks the cloud when online); in Chrome, Gemini Nano 4's one miss also asked the tech. Gemini Nano 4 answered in half the time of the earlier Nano v3 run (1.58 s vs 3.4 s median). The diagnosis in the demo video ran in airplane mode, and every note was understood on the iPhone.

## Challenges I ran into
- **The hybrid API moved under me.** firebase-ios-sdk 13.0 removed the on-device hybrid path, so the iOS app pins 12.19.3, the last release with it.
- **Small-model limits.** The iOS on-device model has no image input, so Apple Vision reads the nameplate first. Its context is 4,096 tokens, so each request carries only the current step's slice of the fix pack (about 700 tokens), never the whole pack.
- **Small models agree too easily.** A hedged note ("vent might be ok") advanced at 0.60 confidence. The fix is code: hedge words always trigger a tap confirmation, and the threshold (0.8) lives in Remote Config, set from the eval.
- **Trade knowledge.** Gemini Nano read "handle perpendicular to the pipe" as "gas valve on" (it means off). I added the fact to the fix packs instead of tuning the prompt to the test, and the next run was 56/56.
- **Guardrails on trade words.** Apple's on-device filter sometimes rejects phrases like "termination looks right" (a vent termination). The app retries once on the device, then uses the cloud when online, then falls back to a tap.
- **Cold starts.** Prewarming the on-device model when a job opens cut the first answer from up to 15 s to about 1–2 s.

## Accomplishments that I'm proud of
- A complete diagnosis in airplane mode on a real iPhone: every note understood on the device, the safety stop in code, a report drafted offline and rewritten in the cloud the moment signal returned.
- Zero wrong answers accepted in all six eval runs (iPhone, Simulator and Chrome, each on-device and cloud) on the same 24 scenarios.
- The model never invents a step: every instruction comes from a manual page a person reviewed.

## What I learned
On-device models are good at narrow, well-framed choices and fast enough to feel instant, but the product has to be designed around their failure modes: let code own facts and safety, make every AI answer visible and undoable, and ask when unsure. Measuring both routes on the same scenarios was the only way to know what to tune.

## What's next
A pilot with a local HVAC shop; more brands and heat pumps (the refrigerant transition is creating new fault codes); offline dictation for gloved hands; and integration with field-service software.

## Built during the submission period
A new project, started Nov 18, 2026, with no pre-existing code. Open-source libraries: Firebase SDKs, React, Vite, zod, pdf-lib and lucide icons (see the package manifests).
