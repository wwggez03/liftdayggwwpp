# Liftday 3.5.0 Preview — Academic Integrity Update
อัปเดต 18 ธันวาคม 2569 จาก ZIP 3.4.0 ที่ตรวจ checksum แล้ว โดยไม่เปลี่ยน SPEC.md; AUDIT.md คือรายงานตรวจสอบฉบับต้นทาง เก็บ source และ ZIP รุ่นก่อนใน backup/. คงโครงสร้าง offline-first PWA, schema v2, localStorage, editor, timer, ข้อจำกัดอุปกรณ์/เวลา, การนับเซต, ประวัติ และสูตร 1RM.

| ID | การแก้ไขและการทวนสอบ |
|---|---|
| SCI-01 P0 | medicalReview latch แยกจาก hold ทั่วไป, ไม่ auto-release, ต้องรายงานการประเมินจากบุคลากรทางการแพทย์และ latest readiness ครบ; เก็บเหตุการณ์เดิม, เริ่มเวทไม่ได้ระหว่าง gate, บันทึกที่ทำจริงได้, ย้าย legacy stop/unsafe/severe joint history, รวมและคืน backup ไม่ล้าง gate ปัจจุบันโดยเงียบ. |
| SCI-02 P1 | ครบ 7 domains แยก missing/unknown; ประเมิน red flag ก่อนความครบ; no progression when insufficient. |
| SCI-03 P1 | coverageNotice ทุกกลุ่ม, ไม่มีเซตตรง/ไม่มีทั้งหลักและรอง, 2 วัน/4 เซตคือเป้าจัดสรร, ไม่เพิ่มเซตรวมเพื่อฝืน quota. |
| SCI-04 P1 | effortRaw + effortSource; ค่า derived แยก, RPE ≤6 → RIR 4+ ไม่แน่นอน, RIR ≥4 → ไม่แปลง RPE ละเอียด; รักษาข้อมูล legacy; CSV provenance; session RPE แยก. |
| SCI-05 P1 | taxonomy v2 primary/co-primary/secondary, RDL ก้น+หลังขา, row/squat/deadlift/vertical pull/hip extension notes; ตัวทดแทนไม่เท่ากับ stimulus เดิม. |
| SCI-06 P1 | สูตรเดิม v1 ผ่าน oracle 2,5,10 reps; แสดง unadjusted e1RM/RIR sensitivity/ผลทดสอบแยก, ไม่ใช้ clearance. |
| SCI-07 P1 | C25K step identity/version + explicit selection, target sessions, rest gap, intensity/pace optional, session RPE, symptoms/next-day follow-up; legacy same label ไม่ qualify; ไม่เลื่อนอัตโนมัติ. |
| SCI-08 P2 | comparePerformance แยก improved/declined/unchanged/inconclusive; ตรวจ exercise/context, sets/reps, load convention, rest, effort; product thresholds ไม่ใช่ diagnosis. |
| SCI-09 P2 | editable warm-up + contextual guidance; use estimated duration; volume-load kg×reps, outcomes and convention preserved. |
| SCI-10 P2 | registry in app updated with ACSM 2026, targeted references and evidence access limits; AUDIT/EVIDENCE for full mapping. |
 
## QA
- Static build 15 files; syntax, local assets, manifest/icons.
- npm test ผ่าน integration 11 views/300 config combos, 7 formula oracle, migration/storage/CSV/quota/timer, equipment matrix 3,150, service-worker simulated install/interruption/offline, 260 focus configurations and independent oracle, 1,664 constrained + 130 flex checks. Constrained intentionally include 26 invalid/262 frequency shortfalls (exposed, not mandated to meet target). 
- academic-contract.cjs targeted SCI-01–08 tests: 7 missing fields separately, medical gate, migration/reload/import/start, effort and comparison, taxonomy, C25K wrong ID/version, duplicate days, symptoms, intensity, follow-up and prerequisites.
- RESULTS.txt synthetic 10,000 recorded working sets; node VM, not Android. Compare gzip JS sizes and simulated navigation. Navigation slower in this run; new coverage/safety checks add cost. Do not infer mobile latency.
- No clinician validation, no device QA: Chromium launcher present but executable missing. Tests emulate JS/DOM/storage/SW, not real Android Chrome or accessibility/E2E. Readiness scales and frequency targets remain product heuristics; professional review is user's declaration. Source audit is targeted, not comprehensive systematic review or full retraction-screened appraisal. Changes do not imply medical advice or return-to-sport clearance.
- Before installation on device, back up JSON; deploy www/ together under HTTPS and test install/update/offline in Android Chrome. If legacy emergency history exists, 3.5 may deliberately re-latch even after older self-reported Ready.
