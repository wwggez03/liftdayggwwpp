# LIFTDAY V3.1 — Compact Scientific & Engineering Integrity Edition

ปรับปรุง Liftday ที่มีอยู่ให้เป็นเว็บแอปภาษาไทยสำหรับ Low-Volume Hypertrophy + Strength และ Powerbuilding ที่ใช้งานได้จริง ยึด evidence, progressive overload, specificity, autoregulation, recovery, mobile/local-first และ data integrity. ใช้ฉบับนี้เป็น standalone upgrade prompt; หากมี V3.0 Full ใช้อ้างรายละเอียดเพิ่มเติมโดยให้ V3.1 ชนะเมื่อขัดกัน. ทุกข้อเป็น MUST เว้นแต่ระบุ optional/ขึ้นกับแพลตฟอร์ม. ไม่รับประกันผลเร็วที่สุด ไม่ถือ MED=optimal dose หรือวัด MEV/MRV จากข้อมูลไม่กี่ครั้ง.

## 1. Audit & execute

อ่าน source, README, lockfile, scripts, schema, routes, tests, manifest/SW; สำรวจ feature inventory (working/broken/partial/unknown) รวม cardio/C25K, PR, custom programs. รัน baseline build/typecheck/lint/tests ตามที่มี; ตรวจ calculation, UX, privacy, security, performance, storage. เก็บ snapshot/commit ต้นทางโดยไม่ทับงานผู้ใช้; จัด issue severity + reproduction/root cause/fix/test ID. ทำ requirement→module→test→status traceability. รักษาฟังก์ชัน/ข้อมูลเดิมทั้งหมดที่ยังมีประโยชน์; ไม่ rewrite/เปลี่ยน stack/เพิ่ม dependency, backend, AI API, ML, cloud sync หรือบัญชีโดยไม่จำเป็น. หากไม่มี source/runtime/สิทธิ์ ให้รายงาน BLOCKED และทำส่วนที่ทำได้ ไม่อ้างผลที่ไม่ได้ทำ.

Priority: Safety > Data integrity/privacy > Recovery > Time/equipment > Progression > Convenience. ลงมือ Audit → Verify → Implement → Backup/Migrate → Test/Fix → Regression → Optimize/Measure → Release/Deliver.

## 2. Modes, templates & personalization

2 modes เท่านั้น; แผนเสริมเป็น plan states ไม่ใช่ mode เพิ่ม.

| Default (ปรับได้) | H: Hypertrophy + Strength | P: Powerbuilding |
|---|---|---|
| Priority | Hypertrophy, strength รอง | Strength ใน main lifts + hypertrophy |
| Main lifts/order | target muscles/priority ก่อน; เลือกท่ายืดหยุ่น | Squat/Bench/Deadlift หรือ chosen main lift ก่อน; กระจาย heavy exposures |
| Main reps | 5–10; strength 3–6 ตามเหมาะสม | 3–6; lighter exposure 5–10 ได้ |
| Accessory reps | 8–20 | 6–20 |
| Progress | reps/load/coverage | specificity + reps/load; e1RM ประกอบ |

สร้าง 20 valid configurations = H/P × 1–5 วัน × 45/60 นาที พร้อม prescription จริงทุก session ไม่ใช่ placeholder/แค่เปลี่ยนชื่อ/ตัดวันจากแผน 5 วัน. ตัวอย่าง splits (ปรับตาม constraint):

| Days | H | P |
|---|---|---|
| 5 | Upper/Lower + priority | distributed S/B/D + accessories |
| 4 | Upper/Lower ×2 | upper/lower/lift-focused |
| 3 | Full body A/B/C | squat-/bench-/deadlift-focused full body |
| 2 | Full body A/B | full body A/B, distributed lifts |
| 1 | Emergency full body | main-lift priority + full body; rotate focus |

Template มี stable ID/version, sessions, exercise IDs, objective, essential/secondary/optional, warm-up, sets/reps/range/RIR/rest/load convention/time. Generator: preferences/constraints → split/slots → eligible exercises → prescription → muscle/pattern/specificity coverage → time trim → validate → preview/confirm/version. แผน 1–2 วัน redesign จริง; ตรวจ knee dominant, hinge/posterior chain, push/pull และกล้ามเนื้อ priority ใน cycle; ยอมรับ coverage gap ไม่บังคับทุก pattern ทุกวัน. ถ้า infeasible แจ้งข้อจำกัด ไม่แสร้งว่าผ่าน.

Straight sets default; optional top set + back-off; ไม่บังคับ failure, 1RM test, superset, drop set, rest-pause หรือ periodization ซับซ้อน. Settings: goals/experience, days/time, equipment, preferred/excluded exercises, priority muscles, movement restrictions, optional injury history, RIR/rest/weight increments/units. Preset แก้ได้: barbell, dumbbell, cable, plate-loaded chest-supported row, incline chest press machine; shoulder (lateral/rear) priority, no default hip thrust, 2-day plan horizontal row A + vertical pulldown B. ตรวจ rack/safeties/bench/attachments จริง; ไม่สมมติว่ามีเครื่องอื่น; ไม่มีท่าที่เหมาะให้แสดง gap. Preset ไม่ใช่ medical clearance.

## 3. Low volume, effort & time

Defaults (configurable heuristics, ไม่ใช่ physiological thresholds): 1–3 working sets/exercise; strength 3–6, compound hypertrophy 6–12, isolation 10–20 reps; heavy compound rest 3–5 min, general compound 2–3, isolation 1–2; พักเพิ่มเมื่อจำเป็น. Main heavy RIR 2–3, general compound/isolation 1–3 (เริ่ม 2–3 หากข้อมูลน้อย), deload/return 3–5+. ไม่ใช้ rest timer บังคับเริ่มเซต.

Weekly volume ต่อกล้ามเนื้อ priority ใช้ estimated F=D+0.5I (direct D, indirect I แยกเสมอ; ไม่ใช่ physiological equivalence). Planning bands: survival 1–4, conservative 4–6, growth 6–8, increased 8–12 หรือปรับได้; ไม่ใช่ minimum/maximum/maintenance guarantee. ไม่ยัดทุกมัดให้ถึง band; คง volume หากยังพัฒนา; เพิ่ม 1 set เฉพาะ priority เมื่อผ่านกฎ progression/recovery/time. ไม่เพิ่ม load+volume พร้อมกันโดยอัตโนมัติ ไม่ใช้ DOMS เป็น success metric.

Set RPE≈10−RIR สำหรับ 6–10 (10→0, 9→1, 8→2, 7→3, 6→4); 9.5≈0–1, <6 แสดง ≥4/unknown; derived value ต้องมี tag estimated; กรอกทั้งสองขัดกันให้แก้/เลือก authoritative ไม่เฉลี่ย. RIR เป็น user estimate; session RPE 0–10 แยก ไม่แปลงเป็น RIR. แยก load intensity (%1RM) จาก effort. Missing≠0; อนุญาตบันทึกเซตแม้ไม่ทราบ effort แต่ไม่เสนอเพิ่ม load อัตโนมัติ.

Time cap: ≤5 distinct training dates/week, ≤60 min/day (Express ≤45; user-selected lower day cap). Default รวม cardio; เลือก weight-only ได้ชัดเจนและแสดง total training แยก; preserve legacy scope. Monday–Sunday ใน timezone ผู้ใช้ (default Asia/Bangkok), UTC timestamp + local date/timezone snapshot; rolling 7-day workload แยกจาก calendar week. Micro-sessions วันเดียวกันนับวันเดียวและรวมเวลา; ไม่ลบ actual overrun.

Duration = nonoverlapping general warm-up + specific warm-up/working execution + inter-set rests (รวมก่อน working หลัง warm-up) + uncovered setup/transition + buffer. No final rest; unilateral รวมทั้งสองข้าง; defaults 5 min general warm-up, 3–4 s/rep, 60–90 s setup/exercise, 3–5 min buffer + actual prescribed warm-up/rest; ปรับ median จาก ≥3 comparable sessions. เกิน cap: trim optional → secondary sets → redundancy → reorder → Express/Survival; ไม่ตัด required warm-up/rest. Over-cap custom draft บันทึกได้แต่ไม่ activate เป็น compliant plan. ระหว่างฝึกแสดง elapsed/remaining/ETA/optional; wall-clock เป็น cap default, active duration แยก; ไม่เริ่มเซตใหม่ถ้าเวลาไม่พอโดยเสนอจบ/ข้าม ไม่บังคับหยุดกลางเซต.

## 4. Flexible plans & switching

Flexible: persist rolling cursor/completion; ข้ามวัน/สัปดาห์ไม่ reset/ไม่ก่อหนี้เซต; partial มี actual load; เลือกจบ/เลื่อน/ไปต่อโดยไม่ยกเซตค้างทั้งหมด. Survival 15/20/30 min หรือ 1–2 วัน เน้น essential + warm-up/rest; หาก infeasible ให้พัก. Manual/reactive deload ไม่บังคับตามปฏิทิน. Return assessment เมื่อหยุด ≥14 วัน (heuristic), ถามเหตุ/ความพร้อม; เริ่ม 1–2 sets, RIR 3–5+, warm-up เลือก load ใหม่; review 1–2 exposures; ไม่ใช้ PR เดิม/บังคับลดเปอร์เซ็นต์; เคารพข้อจำกัดบาดเจ็บ/เจ็บป่วย. ไม่มีข้อมูลไม่สรุป strength loss.

Switch H↔P, days/time, normal/flexible/survival/deload/return: freeze version → read committed history/active session → count actual distinct days, daily minutes, rolling 7-day load, muscles/patterns and recovery → remaining day budget=max(0,new target−actual days), validate daily/weekly cap and rest → candidate schedule → preview delta/coverage/specificity → confirm now/next eligible/next week → atomic version+schedule commit. 5→2 หลังฝึก 3 วัน: actual 3/2 คงอยู่, ไม่เพิ่มวัน, เริ่ม template ใหม่รอบถัดไป. ไม่ reset PR/cooldown/cursor โดยไม่มีเหตุผล; หลีกเลี่ยง heavy pattern วันติดกันตามบริบท ไม่รับประกันว่าพัก 48h พอ. Active session snapshot คงเดิม; apply future version หลังจบ/commit; mid-session substitution เปลี่ยน remaining slots เท่านั้น เว้นแต่ยืนยัน apply future ด้วย; cancel/fail ไม่เปลี่ยน active plan.

## 5. Exercise taxonomy, variation & editor

Exercise/version: Thai/EN names/aliases, primary muscles (ไม่ใช่แค่ Back/Shoulder), qualitative regional emphasis (clavicular/sternocostal pec, lats/upper back, anterior/lateral/rear delts), secondary muscles, family/pattern/joint actions/ROM/technique, equipment/attachments, compound/isolation, unilateral/bilateral, stability/resistance/fatigue profile, specificity ID, restrictions, load convention, defaults, references. Barbell/DB/cable/machine/plate-loaded/bodyweight/custom. ไม่แต่ง activation%, SFR หรือ similarity%; EMG≠growth proof. Custom taxonomy ไม่ครบ: log ได้, coverage unknown, no auto variation.

Variation = versioned directed curated registry (original→candidate, objective/mode, tier, rationale/limitations, equipment, review status) + hard filters. Resolve slot target/goal; reject excluded/restricted/unavailable/unknown taxonomy; priority primary target ต้องยังเป็น primary ใน candidate และ pattern/joint action ใกล้เคียงตาม registry, region ไม่ขัดเป้าหมาย. A=near-equivalent; B=conditional แต่ยังคง primary/pattern; materially different pattern ไม่ใช่ A/B. Partial alternatives แยกและยืนยัน; ไม่แนะนำท่าคนละกล้ามเนื้อเป็น variation. Rank tier→specificity→preferences→stable ID. No suitable match ดีกว่า fallback ผิด. ตัวอย่าง candidate (ตรวจ equipment/context เสมอ):

| Original | Candidates / caveat |
|---|---|
| Flat BB bench | flat DB/machine press; P conditional specificity |
| Incline BB press | incline DB/machine press |
| Chest-supported row | supported DB row/seated cable row; check elbow path, lat vs upper-back emphasis |
| Lat pulldown | neutral-grip pulldown/assisted pull-up |
| High-bar squat | front/safety-bar squat conditional |
| BB RDL | DB RDL |
| Conventional DL | sumo/trap-bar conditional or partial if emphasis differs |
| Lateral raise / rear fly | cable/machine same-target / cable reverse fly/reverse pec deck |
| Leg extension / curl | unilateral/cable extension / seated/lying/standing curl (hip-position caveat) |
| Curl / pushdown / standing calf | DB/cable/EZ curl / rope/bar pushdown / standing DB/Smith calf |

Reject A/B: bench→row/lateral raise, pulldown→press, row→pulldown, extension→curl, RDL→extension/leg press, lateral/rear→front raise, biceps→triceps. Different target/pattern via editor = Program Redesign + coverage warning, not variation. On change: show target/limitation/specificity, new RIR/reps/rest, recalc coverage/volume/time; confirm; separate history, no transfer load/PR/e1RM; use candidate's own history if available.

Editor: add/delete/change/reorder (drag + up/down), working/warm-up sets, reps/range, RPE/RIR, rest, initial load, priority, variations, custom exercise/workout/program, copy/rename, undo/redo, restore default. Recalculate coverage/frequency/volume/time/consistency on edits; validate before activation. Immutable standard template; copy new IDs/no actual history; edits create version at commit, draft independent; restore preview+confirm creates matching mode/day/time version, preserves history/PR/recovery/other customs/preferences; undo edits ≠ undo logs.

## 6. Logging & analytics semantics

Mobile one-handed logger, planned vs actual, previous comparable exercise history, quick copy weight/reps not completion, add/delete/skip/change sets or exercises, edit history, pause/resume/end early/reload. Set record: stable ID/session FK, plan slot+exercise version snapshot, ordinal/role, raw weight/unit/convention/side, completed reps, warmup/working, outcome completed/partial/failed/skipped, target/actual effort, actual rest, timestamp, notes/pain. Session draft→in_progress→completed/ended_early/abandoned; preserve all committed actual logs; historical edits revision+recompute, not overwrite plan snapshot. Validate finite weight≥0 per convention; completed reps integer≥0 (zero for failed/skipped only); positive planned sets/reps, valid ranges/effort/rest; nullable unknown; assistance separate. Save transaction + idempotency key prevents double tap; saving/saved only after commit/failed retry or export draft; start timer after commit.

Analytics: weekly planned/attempted/completed working sets, direct/indirect/fractional, frequency distinct exposure days, muscle coverage, VL, reps/load, mean set RPE (known denominator), duration, PR/e1RM, recovery, adherence. Warm-up/skipped excluded from working sets; partial/failed actual reps contribute VL and attempted workload, not full completed set/progression success. Optional hard sets=completed + reported RIR≤4 or mapped RPE≥6; missing=unknown; not measured stimulus. D=primary, I=meaningful secondary per version/goal, disjoint per muscle; no auto-count all stabilizers; F=D+0.5I estimated, configurable coefficient affects derived view only. Unique set count by ID, not sum across muscles. Bilateral/unilateral pair counts 1 set per trained side/muscle; show asymmetry. Coverage chest, lats, upper back, 3 delts, biceps/triceps, quads, hamstrings, glutes, calves/core; unknown/gaps visible.

External VL=Σ(weight_kg × completed reps × simultaneous implements); total-load convention multiplier=1; unilateral sum by side/event. kg·reps proxy, not work J/force/stimulus. Fixtures: BB 60×10×2=1200; DB 20/hand×2 implements×10×2=800; one-arm 20×(10L+10R)×2=800; 20×(10L+8R)=360; failed 60×4 successful=240. Bodyweight/assisted: body mass optional, added load and assistance separate; no full-bodyweight assumption/negative external load/e1RM from external alone; effective resistance only verified model. Machine values labelled per-side/total, no cross-machine equivalence. PR types weight/rep at fixed load/e1RM/reported tested 1RM distinct by exercise/version/convention/formula. Adherence completed/planned snapshot; denominator 0=N/A. Deload intentional decrease ≠ strength loss. No fabricated history.

## 7. Progression engine

Deterministic recommendations with reason/input snapshot/rule version/heuristic-evidence tag/proposal/status pending/accepted/rejected/expired. Confirm before changes; reject stale version; idempotent accept.

Comparable exposure: same exercise/compatible version, units/convention, ROM/technique, slot/order, set roles/structure, intent, matched working sets; rest within max(20%,30s), effort within ±1 RPE/RIR (heuristics); same-load comparison uses equal normalized load; exclude warm-up/deload/return/pain-limited/interrupted/materially changed prescription from plateau, not poor results merely because poor. Missing context limits comparability. Last 4 exposures within 6 weeks; ≥3 for plateau, 2 consecutive comparable declines for trend. Improvement=more reps same load without materially higher effort OR higher load at comparable reps/effort. Decline=matched total reps −≥2 at same load with effort not materially lower OR comparable e1RM −≥5%; contradictory data→review. Single decline≠strength loss.

| Precedence (first applicable) | Action |
|---|---|
| Safety flag | stop affected work; no conflicting increase |
| Recovery required/accumulated | recovery action; no increase |
| Mild/unknown/stale recovery | hold/conservative review; collect data |
| incomplete/skipped/failed/missing actual effort/incompatible context | hold/review; no auto increase |
| actual RPE>cap or RIR<minimum | hold/reduce; assess technique/fatigue |
| all prescribed working sets ≥upper rep target, effort within target, Ready | propose next feasible load, reps reset within range |
| all sets in range but below upper | hold load; rep progression |
| below repMin | review; lower feasible load if needed |

Plateau secondary review (3–4 comparable exposures without improvement, adequate adherence + Ready): assess technique/rest/load step/nutrition etc.; if needed add 1 priority set and validate time/volume, not simultaneous auto load increase. Top/back-off assessed by role; choose available loads/min+step; >5% load jump flagged→hold/reps/smaller step; reductions round conservatively. After volume change wait ≥2 comparable exposures AND ≥7 days before another increase; safety reductions exempt, same event not repeated. Mode switch does not clear cooldown. All cutoffs configurable heuristics.

## 8. Fatigue & safety state machine

Pre/post check-in: fatigue/DOMS/stress 0–10 high=bad; unusual/joint pain 0–10 + location/type/onset; sleep/readiness/recovery 1–5 high=good; perceived strength drop none/mild/marked, session RPE 0–10, optional motivation. Label anchors, separate pain vs DOMS, subjective vs recorded performance. Missing not normal; no opaque recovery score. Monitor under-recovery, not diagnose OTS/FOR/NFOR. Explain acute fatigue, under-recovery, FOR (temporary decline with possible adaptation), NFOR (longer decline without clear benefit), OTS (clinical assessment/exclusion of other causes); no automatic classification by score/days.

Default signals: A=fatigue≥7 OR DOMS≥7; B=sleep/readiness/recovery≤2 OR stress≥7; C=comparable decline (§7). Count each domain once; RPE/RIR same signal; perceived drop supportive, not objective. Current check-in same day or ≤24h; last 3 distinct check-ins/exposures within 14d (performance comparisons within 6wk); do not forward-fill missing. Ready requires current fatigue + explicit unusual-pain check + readiness OR recovery, no unresolved flags/holds. Low history (<3) show low trend confidence; missing trend≠no decline.

| State, descending precedence | Trigger → action |
|---|---|
| STOP & ASSESS | red flag or pain unsafe to continue → stop relevant exercise/session, block conflicting progression regardless missing data |
| RECOVERY REQUIRED | severe/function-limiting fatigue (after safety check), OR 2 consecutive comparable declines + repeated A/B, OR unresolved after adjustment → hold progression; rest/deload 30–50% or reduce load/increase RIR |
| ACCUMULATED | ≥2 independent domains in ≥2 of last 3 eligible observations → consider 20–30% working-set reduction, effort/load adjustment, optional cuts/rest |
| MILD | ≥1 elevated domain, no higher trigger → hold progression, RIR +1 as appropriate, monitor |
| INSUFFICIENT | current minimum missing/stale, no higher trigger → conservative baseline, collect data |
| READY | current minimum complete, no higher trigger or unresolved hold → normal progression |

Repeated A/B = signals on ≥2 distinct eligible observations (heuristic). Evaluate joint domains in aligned observations, not duplicate log entries; conflicting/stale evidence → review/hold, do not suppress unresolved flag. State may jump; safety immediate. Record adjustmentId/scope/baseline version/reason/applied change/reevaluation; idempotent, do not compound same-event reductions. Reevaluate after 2 eligible exposures OR 7 days (earlier; not automatic restore); if persistent assess sleep/stress/nutrition/illness and professional help. Return Ready after improved current check-in AND ≥2 eligible observations without recurrence, no unresolved safety flag; explicit resolution, not time-based auto-unlock. Resume volume/load gradually on confirmation.

Low-volume rounding: integer reduction on baseline total scope, not each exercise; optional first, report actual % (2→1=50%); if unsuitable keep sets with less load/higher RIR or extra rest; don't force 0 sets for percentage. Deload/return RIR 3–5+, no fixed load cut without data. Safety: chest pain, fainting, severe unusual dyspnea or other emergency → stop all training, urgent assistance (Thailand 1669 when emergency); new/worsening pain, swelling, instability, loss of function → stop affected work and seek appropriate assessment. No diagnosis/treatment, no bypass to conflicting recommendations; history/backup remain available. All thresholds are operational heuristics, not clinical criteria.

## 9. e1RM formula registry

Shared pure module for calculator/history/analytics/progression. W=positive finite resistance in consistent unit, r=integer successful reps, exp=natural exponential. v1 formulas (use exact constants):

| Formula | e1RM | W=100,r=5 display |
|---|---|---:|
| Epley | W*(1+r/30) | 116.67 |
| Brzycki | 36*W/(37-r) | 112.50 |
| Lombardi | W*r^0.1 | 117.46 |
| Mayhew | 100*W/(52.2+41.9*exp(-0.055*r)) | 119.01 |
| O'Conner | W*(1+0.025*r) | 112.50 |
| Wathen | 100*W/(48.8+53.8*exp(-0.075*r)) | 116.58 |
| Lander | 100*W/(101.3-2.67123*r) | 113.71 |

Registry ID/version/equation/constants/domain/source/access/fixtures; aliases Wathan/O'Connor. LeSuer 1997 Table 1 comparator uses Epley 0.0333*r and Brzycki 100W/(102.78−2.78r); v1 intentionally uses above variants; retain legacy versions, do not overwrite history. Check source and original formulas as accessible before release. Not a measured 1RM or guaranteed safe load. Default valid 2–10 reps; 11–20 optional exploratory warning, no auto progression/PR; >20 reject. Invalid/nonfinite/negative/zero W, noninteger/invalid r, nonpositive denominator/result/overflow reject. r=1 confirmed maximal→reported W; otherwise single performed, not 1RM. No forced failure. Submaximal inputs may underestimate. Optional adjusted model r_eff=r+reported integer RIR 0–3 if r_eff∈[2,10], separate heuristic/history; unknown/fractional/≥4 no precise adjustment. DB per-hand/total, machine-specific convention; unsupported bodyweight/assisted model no estimate. Default selected Epley unless legacy preference; no max/mean of seven as inherently superior. Store raw input/output, units, exercise/formula versions, provenance/time; round display only (2 decimals). Training percentages 50–100% step 5, raw and feasible load separate; round down to available increment, N/A if unavailable; not prescription to attempt maximum.

Fixtures: Epley 100×5 + RIR2→123.33 adjusted; 80% unadjusted→93.33 raw→92.5 kg with available loads 20+2.5n. Test each formula 2/5/10 reps, scaling W×2→result×2, unit conversion, invalid 0/2.5/37 reps, W≤0/NaN/overflow; compare exact raw oracle or correctly rounded display (not validate physiological accuracy).

## 10. Timer & cardio

Rest timer: per-exercise duration; auto-start after committed working set (warm-up optional), pause/resume/reset/skip/±time; opt-in sound/vibration/notification with feature detection. State transitions: idle+start→running(timerId,deadline); running+pause→paused(remaining); paused+resume→running(new deadline); adjust→updated remaining or finished at zero; running+expiry→finished; running/paused+skip→skipped; any+reset→idle(clear alarm). Repeated invalid transitions no-op. Persist state, reconcile on foreground/reload; monotonic elapsed during runtime + persisted wall-clock deadline for restoration; detect clock jumps, uncertain after reload→explicit warning/reset/confirm; clamp remaining≥0. Single timer/owner, at most one alert per timerId, cleanup ticks/listeners, no forced wake lock/polling. OS lock-screen/background/killed-app alerts not guaranteed; denied permissions must not break logging.

Preserve existing cardio/Couch to 5K programs/progression/history/settings; inventory and repair required missing/broken features, no speculative new plans. Optional cardio (preserve ≤1 day/wk preset if present), walk/run-walk/available equipment; C25K readiness-based, no forced advance after missed weeks/pain. Separate session type, minutes/intervals/RPE/completion/notes; no cardio hypertrophy sets. Combined schedule, time/day scope (§3), recovery-aware heavy-lift scheduling.

## 11. Evidence integrity

Classify each claim/value: Evidence-Supported (verified, applicable evidence), User-Reported (effort/symptoms), Recorded Performance (logged, not independently measured), Estimated/Inferred (e1RM/F/time/trend), Operational Heuristic (cutoffs/bands/rules), Pending Assessment/Unknown (individual MED/optimal dose/tolerance/recovery/response). No invented citations, benchmarks, histories or clinical certainty. Verify current SR/MA, RCTs, position stands/consensus by relevance/quality; inspect population/training status, dose/comparator/duration/outcomes/effect/CI, bias/heterogeneity/COI/generalizability; separate association/causality, surrogate/outcome, statistical/clinical relevance. Verify DOI/PMID/version/correction/retraction/access level; do not claim full text if only abstract; no evidence-supported label if unverified. Registry claimId/ruleVersion/statement/source/authors/date/DOI-PMID-URL/type/access-date/population/limitations/status; version rules without altering raw logs. User-facing short rationale + expandable references. Healthy-adult evidence ≠ post-injury clearance.

Seed references inherited from V3.0 (verify against original, not a new systematic review): ACSM Currier et al. 2026 PMID 41843416 (volume/strength/failure/frequency); Pelland et al. PMID 41343037 (fractional volume); Robinson et al. PMID 38970765 (proximity to failure); Halperin et al. PMID 34542869 (RIR estimation); Iversen et al. PMCID PMC8449772 (time-efficient training, narrative review); Meeusen et al. PMID 23247672 (OTS consensus); LeSuer et al. JSCR 1997;11(4):211–213 Table 1 (equation comparison, not originals of all seven). Verify/add evidence on minimum dose, rest, autoregulation, taxonomy, return and concurrent training as needed. PubMed IDs are lookup keys, not proof by themselves; exact software thresholds remain heuristics.

## 12. Architecture, data & migration

Use existing suitable stack. Logical boundaries: UI → application/use cases → pure shared domain (generator/validator/variation/scheduling/time/progression/recovery/formulas/analytics) → repository/clock/storage/SW adapters as appropriate; no duplicated formulas or unnecessary abstraction. Single source of truth=committed raw logs + immutable/versioned prescriptions + preferences; derived cache invalidated on edits; types/schema at I/O. No event sourcing requirement.

Logical entities (not mandatory separate stores): Profile/preferences; Exercise/version + substitution pairs; Template/version; ProgramVersion/CustomWorkout + active pointer; Schedule/cursor; Session/snapshot; SetLog/session FK; RecoveryLog; Recommendation/AdjustmentEvent; FormulaRegistry/EstimateHistory; EvidenceReference; AppMetadata/schemaVersion/build/migration. Stable unique IDs, revisions, UTC/local-date snapshot, units, references; validate duplicates/orphans (IndexedDB has no automatic relational FK). Archive referenced exercises, preserve historical taxonomy/plan snapshots; history edits invalidate derived metrics/stale recommendations; scoped confirmed destructive deletion.

IndexedDB or reliable existing persistence. Atomic set+session progress and switch+active pointer; acknowledge only committed writes. Multi-tab single writer or revision checks in transaction; stale write reject; BroadcastChannel/events for notification, not locking. Unsupported coordination→limit concurrent edits. Quota/abort→keep prior state, retry/export draft. No silent loss.

Backup JSON lossless (schema/app version, exportedAt, records/counts, optional checksum not authentication); CSV analytical export, not restore unless explicitly mapped. UTF-8/nulls/units/IDs/version preserved. Before risky migration export and test restore on copy/fixture; failure blocks migration. Import bound size/depth/count, parse not execute, validate types/domain/IDs/FKs/units/version/dangerous keys; preview merge/replace and confirm; identical ID/content no-op, conflict explicit resolve or remapped copy; reject unsupported future schema/invalid data before commit. Transactional staged import (or staging+atomic pointer if necessary); fail leaves old data intact.

Migration n→n+1 deterministic, repeat-safe, preserve IDs/raw logs/necessary unknown fields; avoid unrelated async/network waits in IndexedDB upgrade transaction. Handle versionchange/blocked by safely closing/reloading old tabs after saving. Verify counts, uniqueness, FK, key-field equality, raw history, sample analytics, expected mapping and marker/version; test old fixtures, repeat, abort/quota/interruption. Rollback code≠data: never open incompatible schema with old app; backup current then recover verified compatible pre-upgrade backup and explain newer records/re-import. No destructive shortcut. Browser eviction/site-data deletion/private mode/origin change can lose data; persist/estimate if supported, no guaranteed retention; optional backup reminders.

## 13. Security, privacy & PWA

Local-first/minimal collection, no compulsory account or external telemetry; no health/training data egress without informed permission; inspect network/client bundle, no secrets or real user data in tests/logs. Safe rendering/escaping, appropriate CSP, validate URLs, no eval/raw untrusted HTML; schema allowlist/bounded imports, reject __proto__/constructor/prototype pollution and unsafe merges. CSV neutralize untrusted formula-start cells (=,+,-,@, controls/leading whitespace as applicable); quoting alone insufficient; verify target spreadsheet, preserve raw JSON. Lockfile/reproducible install, dependency/license audit, fix exploitable critical/high vulnerabilities or block/report based on impact. Backup normally unencrypted; disclose device/XSS access risk; no custom crypto. Scoped view/export/delete confirmation; external backups unaffected. Audit existing server auth/access/transport if present, do not introduce server just for checklist.

PWA preserve install/offline: HTTPS or localhost; ZIP/file:// alone not installable. Manifest name/short_name/start_url/scope/display/icons; correct MIME/base path/deep links/SW scope. Offline Ready only after verified shell/assets + initialized storage + suitable SW; first-ever offline not guaranteed. Offline core: plans/editor/switch, library/variation, logger/timer, history, e1RM, recovery/progression, analytics, backup/import/export, bundled evidence metadata; external references require network. Cache versioned app assets only, isolate namespaces, avoid sensitive shared cache; cleanup never deletes DB. Failed update preserves working version; waiting SW update only after active workout/unsaved edits committed and compatibility checked across tabs; no unconditional skipWaiting/clients.claim, no shell/assets/schema mismatch. Export/import for origin move. Test deployment subpath/install/offline/update and report Android/iOS/browser limits; APK only if actually built/signed/tested, not mandatory.

## 14. UX & performance

Thai modern minimal dashboard, mobile-first Android/iOS/desktop, light/dark. ≤5 primary tabs: ภาพรวม / โปรแกรม / ฝึกวันนี้ / ความก้าวหน้า / ตั้งค่า; secondary editor/library/custom/recovery/history/e1RM/evidence/backup. Dashboard mode/plan/day/time, today, recovery/unknown, weekly progress, key recommendation, quick start/switch. Logger few taps/one hand, numeric input/prior logs/large actions, timer and elapsed, planned vs actual, saved/error feedback; confirm destructive actions, no shame/gamification. Thai wrapping, clear kg/min/sec, safe areas, portrait/landscape, empty/loading/error/success. WCAG 2.2 AA target (not certification): normal text ≥4.5:1, large text/relevant UI ≥3:1 as applicable; primary targets ≥44×44 CSS px product goal; 320 CSS px reflow, 200% text, keyboard/focus/labels/screen-reader alerts/reduced motion/no color-only, alternative reorder buttons, chart text/table summary.

Measure baseline vs upgrade on same production build conditions (device/browser/network/dataset/sample count). CWV field p75 LCP≤2.5s, INP≤200ms, CLS≤0.1; lab ≠ field; no data=not measured. Initial compressed JS target ≤250 KiB if suitable, log commit p95≤250ms on specified test device (engineering budgets, report tradeoffs). 10k logs and ≥20 navigation/timer cycles; observe crashes, retained listeners/timers/unbounded memory. Reduce unnecessary JS/deps/re-renders/DOM/chart work/storage ops/polling; lazy load/paginate only when useful; timer UI tick only where needed. Measure cold/warm/offline start, logging, long timer/history; no invented RAM/battery savings or desktop-as-mobile benchmark.

## 15. Tests, traceability & release gate

Implement executable unit/integration/E2E + regression tests on isolated fixtures. Compact minimum acceptance cases below; each semicolon-separated scenario is a distinct check with expected result. Use deterministic config/clock and negative/boundary/missing/conflicting inputs, threshold ±1, date/timezone, failure/retry, property tests. Include baseline features and every MUST in requirement→test map. Expected ≠ executed.

| IDs | Scenario → expected |
|---|---|
| AUD-01 | Existing C25K/PR/custom → inventory + regression, retained |
| TRAIN-01–04 | H/P×1–5×45/60 → 20 valid prescriptions with caps/equipment; H vs P → substantive specificity/order/policy differences; 2 days → row A/pulldown B or gap; excluded hip thrust/no rack → no unsuitable exercise |
| TIME-01–04 | 3×30s sets + 2×120s rests + 60 setup + 300 warmup +180 buffer → 870s; 47min Express → trim/offer compliant without unsafe rest cuts; cap during set → safe finish/log overrun; 2 micro sessions same day → 1 day + summed minutes |
| FLEX-01–02 | missed B/new week → cursor retained/no debt; ≥14d break → return assessment/no old PR auto |
| VAR-01–05 | flat bench→flat DB allowed if eligible, P specificity caveat; all reject pairs §5 excluded from A/B; no candidates → no match; change → history separate/no transfer/recalc; custom missing taxonomy → log allowed/unknown/no auto match |
| EDIT-01–03 | add/delete/reorder/sets/reps/RIR/rest/undo → consistent valid edits; restore → history/PR/custom retained; copy → new IDs/independent/no actual logs |
| LOG-01–05 | double tap → 1 set/1 timer; failed 60×4 → VL240/not full success; reload → committed logs/snapshot; DB/side conventions → §6 fixtures; abort/quota → no false saved, retry, old data intact |
| RPE-01–02 | RPE8→estimated RIR2, raw unchanged; RPE8+RIR0→conflict, no averaging; session RPE not converted |
| PROG-01–07 | 60kg 3×6–8, 8/8/8 RPE≤8 Ready increment2.5→propose62.5 pending; 8/7/6→hold60/reps; missing effort/unknown recovery→no increase; accumulated→recovery wins; one bad/changed ROM/deload→no plateau claim; repeated accept→no duplicate/cooldown respected; jump>5%→flag/alternatives |
| REC-01–08 | all missing→insufficient; isolated fatigue8→mild; A+B in 2/3→accumulated; 2 consecutive declines+repeated A/B→required; chest pain even missing fields→stop/urgent; 2→1 sets→50%; repeat same event→no extra cut; post-deload insufficient→no auto restore |
| SWITCH-01–03 | 5→2 after 3 days→history3/no extra day; H→P active→snapshot intact; cancel/abort→old active intact |
| ANALYTICS-01–03 | D2+I4→F4, separate counts/unique sets; warm-up/partial/skipped/missing effort→separate/unknown; planned0→adherence N/A |
| CALC-01–06 | all §9 fixtures; invalid W/r/denominator→reject; maximal single vs other→separate; adjusted123.33 vs116.67; 80%→93.33/92.5; formula/version/variation change→old retained/no cross-trend |
| TIMER-01–03 | 120s start,30 elapsed,pause60,resume→90s remaining; reload/background at150s unchanged clock→finished≥0/≤1 alert; clock jump/duplicate/denial→reconcile or warn/logger usable |
| CARDIO-01 | all-training scope→aggregate cap, no working sets |
| DATA-01–06 | JSON round trip→same IDs/raw/refs/prefs/versions/counts; repeat import→no dup; malformed/orphan/future/malicious→reject/no mutation; old migration+abort→consistent preservation; stale tab/blocked upgrade→reject/message; incompatible rollback→verified recovery not old app against new DB |
| SEC-01–03 | HTML/script name→text; formula-prefix notes→safe CSV/raw JSON retained; network/bundle→no unauthorized egress/secrets |
| PWA-01–03 | first offline vs ready→honest unavailable vs core usable; active update→no log loss; cache cleanup/install fail→DB intact/working version retained |
| UX-01–02 | 320px/200%/light-dark→usable/reflow; keyboard/screen reader/no-drag→labels/focus/status/workflows |
| PERF-01–02 | same-condition comparison→real metrics; 10k logs/20 cycles→no observed crash/data loss/unbounded timer growth, disclose limits |
| EVID-01 | unsupported heuristic→label pending/heuristic, no fabricated citation |

Report PASS/FAIL/BLOCKED/NOT TESTED per actual run, device/environment and reproduction. Test every critical path: build/core workflows, 20 configs, safe variation/progression/recovery, all formulas/input/units, atomic migration/import/restore and rollback, data retention, privacy/security, offline and existing feature regressions. Physical Android/iOS vs emulator/lab vs field results separate. Critical blocker includes unsafe recommendation, wrong formula, wrong hard-filter substitute, corruption/loss, exploitable critical security, broken core or required legacy feature, failed build, critical test FAIL/BLOCKED/NOT TESTED, unverified safety-critical rule. Fix/retest or deliver development/preview only; never claim production-ready. Noncritical limitations documented with mitigation. Evidence references must be verified before using in critical rules.

## 16. Deliverables

Deliver actual updated runnable app + complete source, lockfile/build output and PWA package where supported; 20 templates and flexible plans, taxonomy/registry, editor/logger/timer/progression/recovery/analytics/e1RM; migration/backup/restore and verified recovery instructions; evidence/heuristic/formula registries; Thai README (run/build/deploy/install/offline-ready/update/privacy/troubleshooting); changelog, issue/fix report, requirement/test traceability, calculation/test report, measured performance comparison, known limitations and release status. Tables: Feature | previous observed/unknown | updated | changed files | test/status | limitation; Issue | severity | reproduction | root cause | fix | regression. Preserve prior version/commit; version increment based on actual change, not proof of success.

Engineering seed docs (verify current platform/version): MDN IndexedDB, Storage quotas/eviction, Service Worker API, Making PWAs installable; web.dev Service worker lifecycle and Web Vitals; W3C WCAG 2.2; OWASP HTML5 Security, XSS Prevention, CSV Injection. No need to fetch unrelated sources repeatedly if verified evidence remains applicable.

**Minimum Necessary Volume. Maximum Sustainable Progress.** ทำงานจริง ไม่หยุดที่ mockup/แผน; ไม่แต่งผลทดสอบหรืออ้างเข้าถึงไฟล์ที่ไม่มี. เพิ่มเฉพาะสิ่งจำเป็นและรักษาความง่ายของ Liftday.
