## Tuning (one round, Nov 24)

The first runs used diagnosis prompt v3 and confidence threshold 0.7. Cloud models were already
perfect, so tuning targeted the on-device model, then every route was re-run.

| Run (iOS Simulator, on-device) | Turns right | Wrong answer accepted | Asked instead | Model errors |
|---|---|---|---|---|
| Prompt v3, threshold 0.7 | 59/64 | 2 (c04 "inducer hums and won't spin up" → "runs properly" at 0.70; c07 "burner stays lit a second after the valve closes" → "no flame" at 0.75) | 2 | 1 |
| Prompt v4, threshold 0.7 | 60/64 | 1 (g01 "inducer spins up strong and quiet" → "weak or failed" at 0.70) | 2 | 1 |
| Prompt v4, threshold 0.8 | 62/64 | **0** | 2 (c04, r02: the model says "unclear") | 0 |

- **Prompt v4** adds two general reading rules: spoken negations ("won't spin", "never glows"; a part
  that hums but won't start has not passed) and "choose by what was observed, not by what should
  happen". It fixed both v3 misreads. The P3 note sets didn't regress (9/10 and 12/12, the same as v3).
- **Threshold 0.7 → 0.8** (Remote Config, no app release). Across every on-device run and the P3 sets,
  each wrong answer came at 0.70–0.75 confidence and each right one at 0.80 or higher. At 0.8 those
  answers become a question. The cost: a right answer at 0.75 now asks too (c01 on the iPhone).
- **Not fixed by prompting:** Apple's on-device guardrail sometimes rejects an ordinary note ("flue
  and intake are both clear, termination looks right", "burners r lined up straight"), and a
  different note each run. In the app, the default prefer-on-device route now gives the cloud a second
  look when online; offline the tech taps. r02 ("handle was perpendicular to the pipe" means the
  valve is off) needs trade knowledge the small model lacks, so it asks, which is a safe miss.
- Cloud runs are paced at about 13 requests a minute: an unpaced burst hit the Gemini free tier's
  15 requests/minute (HTTP 429).
- **Chrome on-device (Gemini Nano, Nov 25)**, run after tuning with the same prompt and threshold: 62/64
  turns, 1 wrong answer accepted. r02 "handle was perpendicular to the pipe" was read as "valve on" at
  exactly 0.80, and a ball valve handle across the pipe means off. The same note makes Apple's model
  say "unclear". It is left as a reported miss rather than tuned away on the test set.
- **Packs v3 + prewarm re-runs (Nov 26–27).** A fact in the Rheem and Carrier packs ("handle in line
  with the pipe = on, across = off") fixed r02 everywhere without touching the prompt or threshold:
  Simulator on-device 63/64, Chrome on-device (Gemini Nano) **64/64 with no wrong answers** (first call
  9.9 s after the prewarm, was 59 s), iPhone on-device 54/56 clear notes with 0 wrong (first call 2.1 s,
  median 0.65 s), iPhone cloud 64/64.
- **iPhone guardrail, measured (Nov 27).** g01 "flue and intake are both clear, termination looks right"
  was rejected by Apple's on-device safety filter on 3 of 4 iPhone runs and passed on the fourth; the
  same step reworded ("vent caps outside look right", "flue and intake are both clear") passed every
  time, and the Simulator never trips it (`eval/scenarios/p7-guardrail-probe.json`). Since it is
  sporadic, a guardrail error now gets one more on-device try (about 0.6 s, works offline) before the
  cloud's second look on prefer-on-device, then the tech taps. The filmed flow avoids the word.
- **Still asks:** c04 "inducer hums and won't spin up" makes the iPhone's model say "unclear"; the app
  asks the tech (one tap), a safe miss, left as is.

## Nov 30 · Chrome on Gemini Nano 4

The hackathon's Web (Chrome) option names Gemini Nano 4. The earlier Chrome on-device runs (Nov 25, Nov 27)
used Chrome's Nano v3 model (`nano_v3_gpu_component` 2025.8.8). With `chrome://flags/#gemma4-for-built-in-ai`
enabled, Chrome 158 downloaded `gemma4_component` 2026.11.3.1140, and the same 64 notes ran with no code or prompt
change: 55/56 clear notes right, 0 wrong answers accepted, hedged notes asked 4/4, safety stops 4/4, median 1.58 s
(Nano v3: 56/56, 3.4 s). The one miss (c05 turn 3, "venting or intake restricted") came back at 0.70 confidence and
asked the technician: safe by design, so the threshold stays at 0.8.

