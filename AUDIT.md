# Liftday 3.4.0 Preview — Academic Integrity Audit
วันที่ 18 ธันวาคม 2569 | ขอบเขต: ความถูกต้องทางสรีรวิทยาการออกกำลังกาย ข้อมูลทางวิชาการ สูตรคำนวณ กฎจัดแผน และ safety logic

## 1. Executive conclusion
**Conditional PASS สำหรับหลักการฝึกทั่วไปและเลขคณิต; NOT READY สำหรับคำกล่าวอ้างว่าระบบผ่านการตรวจสอบทางคลินิกหรือเป็นผู้รับรองความพร้อมกลับมาฝึก.** แอปเป็นเครื่องมือช่วยวางแผน/บันทึกเวทปริมาณต่ำสำหรับผู้ใหญ่ ไม่ใช่เครื่องมือแพทย์. ไม่มีหลักฐานรองรับว่าแผน 260 รูปแบบเป็นแผนเหมาะสมที่สุด หรือเป้าหมาย 2 วัน/4 เซตตรงเป็น physiological minimum. ควรแก้ safety gate และการแปลผล readiness/RIR/coverage ก่อน Stable.

ตรวจไฟล์ www/engine.js, domain.js, features.js, app.js, SPEC.md, EVIDENCE.md, REPORT.md, README-TH.md และหลักฐานที่แสดงในหน้าวิชาการ. Artifact ที่ตรวจ: Liftday-3.4.0-Preview-Android-PWA.zip, SHA-256 f3ac46d76c604a95a4d4a8237dae0d836f319d76fb768422bab5e11bdabe77bc. รัน build/test ซ้ำ, ทดสอบคำนวณทั้ง 7 สูตร 2/5/10 ครั้ง และตรวจ 20 ตารางพื้นฐาน/coverage ด้วย Node VM. ไม่ได้แก้แอป. ไม่ได้ทดสอบผู้ใช้จริงหรือทำ systematic review ใหม่; ไม่มีการประเมิน ROB รายบท/ตรวจ retraction และ COI ครบทุกแหล่ง. แหล่ง PubMed ส่วนหนึ่งเข้าถึงเพียง snippet/abstract และบางหน้าติด browser check; LeSuer อ่านตารางต้นฉบับจากสำเนา PDF ที่ค้นพบ, ACSM 2026 อ่านผลบทคัดย่อและส่วนอภิปราย, Singer อ่านส่วนอภิปราย, NHS/WHO/Aspetar เป็นข้อมูลทางการ.

สถานะ: PASS = สอดคล้องกับหลักฐานในขอบเขตที่ระบุ; HEURISTIC = กฎออกแบบสมเหตุผลแต่ยังไม่ validate; REVISE = ควรแก้สาระ/การแสดงผล; HIGH = ประเด็นด้านความปลอดภัยหรือการตีความสำคัญ. ไม่ให้คะแนนความถูกต้องเป็นเปอร์เซ็นต์เทียม.

## 2. Training prescription
| เนื้อหา | ประเมิน | หลักฐานและการแก้ไข |
|---|---|---|
| Hypertrophy + Strength / Powerbuilding | PASS แนวทาง | ACSM 2026 [1] และ NMA 2023 [2]: หลายรูปแบบพัฒนาแรง/ขนาดได้; น้ำหนักสูงและความจำเพาะท่าสนับสนุนแรง. ไม่รับรอง template เฉพาะของ Liftday |
| 3–5 ครั้งใน S/B/D; 5–8 ท่าหนัก; 6–10 compound; 10–15 isolation | PASS แบบช่วงเลือก | ไม่ควรเรียกว่า rep ranges เฉพาะกลไกตายตัว. Hypertrophy เกิดได้ในช่วงโหลดต่างกันเมื่อ stimulus เพียงพอ. ผู้เริ่มต้นควรมีตัวเลือกช่วงครั้งปานกลาง/ฝึกเทคนิคใน P; ห้ามให้ยกสูงสุดเพื่อบรรลุเปอร์เซ็นต์ |
| Straight sets default / optional top + back-off | PASS / HEURISTIC | ACSM ไม่พบผลสม่ำเสมอจาก set structure ซับซ้อน; back-off -10% และเพิ่ม 2 reps เป็นกฎ UX ไม่ใช่สูตร optimal |
| 1–3 เซตต่อท่า / 1–5 วัน / ≤60 นาที | HEURISTIC | Low-volume มีประโยชน์เทียบไม่ฝึก; 1 วันเป็นแผนสำรอง ไม่เทียบเท่าการฝึกหลายวัน. เวลา/วันเป็นข้อจำกัดผลิตภัณฑ์ ไม่ใช่ข้อจำกัดทางสรีรวิทยา. [1,2,5,6,19] |
| ท่าหลักก่อน | PASS | Nunes [3], ACSM [1] สนับสนุนการจัดท่าที่ต้องการพัฒนาแรงก่อน. ลำดับไม่ได้มีผล hypertrophy ชัดเท่าผลแรง; focus isolation ก่อน main lift ไม่จำเป็นทุกครั้ง |
| 5 นาที general warm-up, 0–2 warm-up sets | HEURISTIC / REVISE | เพิ่ม ramp-up ตามน้ำหนัก/ความคุ้นเคย ความเย็น อาการและท่าหนัก; ไม่ให้ค่า 2 เซตวอร์มเป็นเพดานหรือรับประกันพร้อม. app time estimator เป็นค่าประมาณรวมเวลาเปลี่ยนเครื่อง ไม่รับประกันเวลาจริง |
| พักท่าหนัก 180s; ทั่วไป 120s; isolation 90s | PASS / HEURISTIC | [1,7] ช่วงพักเหมาะสมเริ่มต้น. Singer พบประโยชน์เล็กน้อยของพัก >60s ใน hypertrophy แต่ข้อมูลไม่กำหนดเวลาสากล; เพิ่มพักตาม performance/อาการ |
| RPE เป้าประมาณ 8; ไม่บังคับ failure | PASS | [1,8] 2–3 RIR เป็นทางเลือก; proximity ต่อ failure กับ hypertrophy มีความสัมพันธ์แต่ meta-regression มี fit จำกัดและ RIR ประมาณจากคำบรรยาย. ไม่จำเป็นต้องหมดแรง |
| 24h heavy-pattern alert / 14 วันกลับมาฝึก | HEURISTIC | ไม่ใช่เวลาฟื้นตัว universally valid; การฟื้นขึ้นกับภาระ ความเครียด การนอน และโรค. แนะนำไม่กำหนด hard claim |

## 3. Muscle priority & anatomical classification
### 3.1 เป้าหมายและวิธีนับ
หลักฐาน Pelland [4]: 67 งาน, 2,058 คน (ส่วนใหญ่ชาย อายุเฉลี่ยประมาณ 25 ปี); แบบนับ fractional มี relative evidence สูงสุดในชุดวิเคราะห์, ผล volume เพิ่มขึ้นแบบ diminishing returns; ความถี่ต่อ hypertrophy อาจแทบไม่มีผลอิสระเมื่อคุม volume; ความถี่มีบทบาทต่อแรงได้. ไม่ใช่การสอบเทียบรายท่า. จึง PASS ในฐานะ *ตัวชี้วัด* D + 0.5I (ปรับได้) ไม่ใช่ปริมาณสิ่งกระตุ้นจริง. แยก direct, indirect, weighted, exposure frequency, actual/planned และไม่รวมวอร์ม/unknown เป็นหลักการที่ดี. RDL สองกลุ่ม direct ต้องไม่รวมทุกมัดเป็นยอดเซตจริง.

ACSM 2026 [1] สรุปว่าปริมาณที่สูงกว่า (ประมาณ ≥10 เซต/สัปดาห์ในงานสังเคราะห์) ให้ผลขนาดดีกว่าโดยเฉลี่ย; ไม่มีจุดขั้นต่ำหรือ optimum เฉพาะคน. ดังนั้น 4 direct sets และ 2 direct days เป็น **conservative focus target** ตามงบภาระและเวลา ไม่ใช่ 4 เซต = พอแน่นอน; ผล 260/260 เป็น logic tests. ห้ามยกระดับเป็น physiological PASS. ใช้คำ “ถึงเป้าการจัดสรร” และแสดงเซต direct/indirect/estimated ในหน้าเดียว.

Audit VM ค่า default focus side-delt, intermediate, straight sets; 20 ตาราง H/P 1–5 วัน x 45/60. ตัวอย่าง P3/60: 34 เซตรวม, rear delt กับ calf ไม่มี direct, calf ไม่มีแม้ indirect; H1/45: 7 เซตรวม, calf ไม่มี coverage; P2/45: 15 เซตรวม, calf ไม่มี coverage. นี่เป็นข้อจำกัดการจัดแผน ไม่ใช่หลักฐานว่าผู้ใช้จะไม่โต. เพิ่ม weekly non-focus coverage floor แบบ soft/explicit warning และให้ผู้ใช้เลือกลด focus/เพิ่มเวลา; ไม่เพิ่มภาระอัตโนมัติ. กฎ prioritize รักษาท่าที่เหลือหลัง fit แต่ลดจำนวนเซต main/accessory ได้เพื่อให้ focus ผ่าน; การคงเซตจำนวนเท่าเดิมไม่รับประกัน fatigue เท่าเดิม เพราะ load, RIR, ROM, exercise stress ต่างกัน.

### 3.2 ตรวจกลุ่มทั้ง 13 และ registry 62 ท่า (ระดับตระกูล)
| กลุ่ม | ประเมิน / ข้อแก้ |
|---|---|
| อก | Horizontal/Incline press ให้ pectoralis เป็นหลักได้; incline angle และเทคนิคเปลี่ยนสัดส่วน anterior deltoid |
| หลังส่วนบน | Row ถูกในภาพรวม; row ที่หุบศอก/เหยียดไหล่อาจเน้น lats; ไม่กำหนดทุก horizontal pull ให้ upper back หลักแบบตายตัว |
| ปีกหลัง | Pulldown/pull-up primary สมเหตุผล; row เป็น indirect หรือ co-primary ขึ้นอยู่กับแนวศอก/ROM |
| ไหล่หน้า | Press เหนือศีรษะเป็นหลัก; bench/incline เป็น indirect หรือร่วมมากขึ้นตามมุม |
| ไหล่ข้าง | Lateral raise direct เหมาะสม; OHP กระตุ้น middle deltoid ด้วย การให้ indirect เป็น heuristic ไม่ใช่ข้อเท็จจริงตายตัว. SR EMG [10] สนับสนุนการเลือก abduction, ไม่ยืนยันการโตหรือ equivalence |
| ไหล่หลัง | Reverse fly/pec deck เป็น direct; row และ pull-up ทำงานร่วมได้ ข้อมูล app ไม่รวม rear deltoid ใน vertical pull (อาจประเมินต่ำ) |
| หน้าแขน | Curl direct, pulling indirect เหมาะสม; ไม่ได้แยก brachialis/brachioradialis |
| หลังแขน | Pushdown/kickback direct, pressing indirect เหมาะสม; ไม่แยกหัวของ triceps |
| หน้าขา | Squat/leg press/extension เข้ากลุ่มถูก; ความลึกและเทคนิคสำคัญ |
| หลังขา | Curl/RDL เหมาะสม; RDL และ deadlift ไม่ทดแทน knee flexion โดยสมบูรณ์ |
| ก้น | RDL co-primary ถูกในภาพรวม; squat/leg press อาจเป็น co-primary ตามรูปแบบ. RCT MRI squat depth [11] สนับสนุนผลต่อ glute ในบางเงื่อนไข. Deadlift แต่ละแบบไม่ควรถูกจัด glute เป็น primary เดียวตายตัว. Cable Standing Hip Extension = hip extension เน้น glute สมเหตุผลเชิงกายวิภาค แต่ hamstrings/adductor magnus อาจร่วม; ไม่พบหลักฐาน longitudinal ที่ยืนยันเทียบเท่าท่าอื่นใน audit นี้ |
| น่อง | Calf raise direct; ไม่แยก gastrocnemius/soleus หรือเข่างอ/เหยียด |
| แกนกลาง | Crunch ใช้ trunk flexion; squat/row/deadlift มี stabilization แม้ไม่ให้ค่า direct. หลีกเลี่ยงนับทุก stabilization เป็น hypertrophic set; อาจเพิ่ม anti-extension/anti-rotation แบบเลือกได้ในอนาคต |
| Unknown | แยก custom ที่ไม่ทราบ taxonomy ถูก; ไม่ถือว่ากระตุ้นกลุ่มใดโดยอัตโนมัติ |

ข้อสำคัญ: การจัดระดับ stress 1/2/3, Tier 1/2/3, ROM/stability, alternative exercises เป็น qualitative heuristics ไม่ใช่ผลศึกษา equivalence. เช่น OHP → push-up, RDL → leg curl และ deadlift → hinge BW เป็นทดแทนบางส่วนเท่านั้น; ควรแสดง movement/strength specificity loss และ cover gap. ไม่โอนโหลดเดิมเป็นข้อดี. สัญญาณ EMG ไม่พิสูจน์ผล hypertrophy ระยะยาว. รายการนี้ตรวจระดับกลุ่มและข้อผิดหลัก ไม่ใช่การรับรอง clinical biomechanics 62 ท่าทุก variant.

## 4. Progression, RPE/RIR และ metrics
| ประเด็น | ประเมิน |
|---|---|
| Double progression | PASS / HEURISTIC: Plotkin [12] สนับสนุนทั้งเพิ่ม reps หรือ load ในบริบททดลอง; ACSM เดิม [13] 2–10% เมื่อเกิน rep target 1–2 ครั้ง; 5% และขั้น 0.5/2.5kg ของ app เป็นกฎ conservative configurable ไม่ใช่ optimal universal. ไม่เพิ่มหากข้อมูลความพร้อมไม่พอ; ยืนยันผู้ใช้ |
| Autoregulation | PASS แนวคิด [14] แต่ heuristic 6 สัปดาห์/4 ครั้ง/5%/2 reps ไม่ validate. comparePerformance คืน 0 เมื่อ reps ลดและ effort ลด หรือ reps เพิ่ม effort เพิ่ม (อาจเป็นไม่แน่ใจแต่ถูกนับ plateau). ควรแยก unchanged, improved, declined, inconclusive; ควบคุม ROM, เทคนิค, tempo, effort, rest, load convention, measurement error |
| RPE/RIR | REVISE: RIR-based RPE [9,15] ใกล้ failure ใช้ประมาณ RIR=10−RPE ได้ (8≈2); ตอน effort ต่ำไม่ควรแสดง 1→9 RIR หรือ 5→5 อย่างแม่นยำ. UI ปัจจุบันรับ RPE 1–10 และ RIR 0–9 บังคับผลรวม 10, แปลงทุกค่า 0.5 และเก็บ effortSource. ควรแยก RIR-based set RPE จาก session RPE, raw input/derived estimate, ช่วง 4+ หรือไม่แน่ใจ; ไม่แก้ประวัติดิบ |
| Hard sets RPE≥6 | HEURISTIC: เท่ากับประมาณ ≤4 RIR ในสเกลเฉพาะ; ไม่ใช่ threshold ที่พิสูจน์กล้ามโต; missing RPE ต้องไม่ปะปนกับ easy set; แยกเซตโดย outcome, effort และข้อมูลไม่ทราบ |
| External volume load | PASS หน่วย kg×reps; ไม่ใช่ mechanical work (ต้องมี displacement) หรือ stimulus. ไม่เปรียบเทียบ cable stack ข้ามเครื่อง, DB per hand/total, assisted/bw, ROM/tempo ต่างกัน. Failed/partial ที่ทำงานจริงสามารถนับใน attempted volume ได้ แต่แยก completed/adherence |
| Strength trend | REVISE: epley() ไม่ใช้ RIR, แม้เซตยังเหลือแรง/ไม่ทราบ RPE; ต้องระบุ unadjusted estimate; ของเดิม 2–10 ครั้งไม่แปลว่า valid 1RM ทุกท่า. เลือก comparable set และแสดง raw reps/load/effort alongside, ไม่เลือกใช้เป็น medical clearance |

## 5. e1RM calculation audit
ทดสอบ execution จริงด้วย W=100 kg; ทุกสูตรคำนวณตรงกับ app registry v1; ตรวจเทียบต้นฉบับ LeSuer [16] Table 1 และบทคัดย่อ Reynolds [17]. W=น้ำหนัก, r=จำนวนครั้ง.

| Formula | 2 reps | 5 reps | 10 reps | เทียบ LeSuer |
|---|---:|---:|---:|---|
| Epley W(1+r/30) | 106.67 | 116.67 | 133.33 | variant: ตารางใช้ 0.0333r |
| Brzycki 36W/(37−r) | 102.86 | 112.50 | 133.33 | variant: ตารางใช้ 100W/(102.78−2.78r) |
| Lombardi W·r^0.1 | 107.18 | 117.46 | 125.89 | ตรง |
| Mayhew 100W/(52.2+41.9e^(−.055r)) | 111.44 | 119.01 | 130.93 | ตรง |
| O’Conner W(1+.025r) | 105.00 | 112.50 | 125.00 | ตรง |
| Wathen 100W/(48.8+53.8e^(−.075r)) | 105.15 | 116.58 | 134.75 | ตรง |
| Lander 100W/(101.3−2.67123r) | 104.21 | 113.71 | 134.07 | ตรง |

ผล decimal/rounding ถูก. Variant Epley/Brzycki ระบุไว้ใน EVIDENCE แล้ว ไม่ถือเป็นข้อผิดพลาด arithmetic. LeSuer ศึกษา 67 นักศึกษาไม่ได้ฝึกเป็นประจำ ใช้ reps ถึงล้า ≤10 ใน bench, squat, deadlift; r>0.95 ไม่รับรอง agreement; ทุกสมการ underestimate deadlift ในตัวอย่างดังกล่าว. Reynolds 70 คน เปรียบเทียบ bench/leg press และ RM 5/10/20; ไม่ใช่การ validate ของ app Epley. ข้อจำกัด: การใช้ repetitions+RIR เป็น sensitivity simulation ไม่ใช่สมการที่ยืนยันแล้วในผู้ใช้ทุกกลุ่ม. 100×5 Epley 116.67; ถ้า RIR2 สมมติ 7 reps →123.33 (ต่าง 5.7% โดยประมาณ). ห้ามแสดงค่าที่ปรับเป็น 1RM ที่วัดจริง; ไม่ใช้เปรียบเทียบท่าต่างชนิดหรือชี้ว่าควรทดสอบสูงสุด. kg×reps rounding และ available weight step ไม่รับรองความสามารถยก.

## 6. Recovery/safety (ข้อที่ต้องแก้ก่อน Stable)
1. HIGH: features.js commitCheck() สามารถปลด hold='stop' หรือ 'pain' ด้วย Ready 2 วันและ user confirmation. การไม่มีอาการไม่ได้ยืนยันว่าอาการอันตราย เช่น เจ็บหน้าอก เป็นลม หอบผิดปกติรุนแรง ได้รับการประเมินแล้ว. ใช้ medical-review-required latch แยกจาก fatigue hold; ไม่แนะนำเริ่มใหม่หรือ progression จาก self-check เพียงอย่างเดียว. อนุญาตบันทึกข้อมูลย้อนหลัง; แจ้งเหตุฉุกเฉิน 1669 [18,20] และรับการประเมินก่อนกลับไปฝึก. สำหรับ pain แยกความรุนแรง/กลไก/บวม/trust กำหนดขอบเขต ไม่วินิจฉัย.
2. HIGH: domain.js assess() ให้ Ready แม้ sleep, stress, soreness, recovered ไม่ระบุ (ทดสอบ fatigue=0,pain=0,ready=3, ช่องอื่น null → Ready). ชื่อสถานะ 'พร้อมตามข้อมูลที่รายงาน' ดี แต่นำไปปลด hold/เสนอโหลดได้. เพิ่ม completeness/inconclusive, ข้อกำหนดก่อนเพิ่มภาระ, ไม่ตีความ missing เป็น 0. แยก self-rated readiness จาก clearance.
3. MODERATE: 7/10, 2/5, 14 วัน, 2/3 ครั้ง, ลดเซต 20–30% หรือ 30–50% เป็น product heuristics; Meeusen [21] consensus ระบุ OTS ต้องดูระยะฟื้นตัวและ exclusion สาเหตุอื่น ไม่มีการรับรอง threshold นี้. ไม่เรียกคะแนน OTS/diagnosis; fatigue transition ควรแยก pain, delayed onset muscle soreness, sleep, performance; elicit missing.
4. HIGH: reviewPain() ให้ผู้ใช้เลือกไม่มีอาการและกลับได้; threshold >1/5 ถูกเรียกว่า 'รุนแรง' ทั้งที่ 2/5 อาจไม่รุนแรง. เปลี่ยน wording เป็น 'มีอาการผิดปกติที่ยังไม่ประเมิน' และแยก medical referral เมื่อ red flags. การหยุดท่าที่เจ็บเป็น conservative UX; ไม่มีผล validate ว่าแต่ละ risk profile "safe". 
5. HIGH for clinical use: กฎงดข้อ/region และ contextual gear confirmation ไม่ใช่ clinical contraindication database. หลังบาดเจ็บ/ผ่าตัดใช้แผนของผู้เชี่ยวชาญ; Aspetar [22] มี criteria ด้านอาการบวม pain, ROM, strength และ functional testing ก่อนกลับวิ่ง; ไม่มีการใช้วันหรือ readiness อย่างเดียว. ไม่กำหนดคำแนะนำ ACL เฉพาะผู้ใช้ในแอป.
6. PASS: stopTimer/การไม่ auto progress และคำเตือน 1669 เมื่อ red-flag สอดคล้องแนวทางความปลอดภัย; แต่การทดสอบ VM ไม่เท่ากับ clinical validation.

## 7. Cardio/C25K
- PASS: แยก cardio minutes, interval, effort และ log จาก hypertrophy sets; ไม่ invent NHS C25K. NHS [23] โปรแกรม 9 สัปดาห์, 3 ครั้ง/สัปดาห์, มีวันพัก, เป้าหมายวิ่งต่อเนื่อง 30 นาที (ไม่รับประกันระยะ 5 กม. สำหรับทุกคน). App เป็น personal step tracker ไม่ใช่ NHS-certified program.
- REVISE: saveCardioStep() ตรวจ run seconds, total running seconds, duration, completion label และ Ready แต่ไม่พิจารณาความเร็ว, intensity/RPE, walking recovery, density, spacing, pain ระหว่าง/หลัง session; label ซ้ำอาจ match ประวัติคนละ prescription; กำหนด stable ID/version, สถานะครบ selected step (เช่น completion หลายครั้งตามแผนต้นฉบับ ไม่ hardcode ค่าเดียว), readiness และอาการขณะ/หลัง, rest day/interval density warning. การตั้งค่าช่วงแรกไม่เท่ากับความพร้อม; allow actual logging even over cap but avoid recommend progression.
- Schumann [24] meta-analysis concurrent training โดยทั่วไปไม่พบการลด hypertrophy/maximal strength อย่างเด่นชัด แต่ explosive strength อาจได้รับผล โดยเฉพาะ same session; ไม่ใช้เป็นหลักกำหนดระยะห่าง universally.
- WHO guidance [19] สำหรับสุขภาพทั่วไปแยก aerobic (150–300 min moderate หรือ 75–150 vigorous/week) กับ strength ทุกกลุ่ม ≥2 วัน; Liftday time cap 15–60 และ combined scope เป็นข้อจำกัดแผน ไม่รับรองการทำกิจกรรมถึง guideline หรือวัด aerobic intensity แล้ว.

## 8. Priority issue backlog / acceptance criteria
| ID | Priority | Acceptance |
|---|---|---|
| SCI-01 red-flag release | P0 | emergency history คงสถานะต้องประเมิน; 2 วัน Ready ไม่ปลดเอง; แสดง recovery/medical review ต่างกัน; raw logs retained |
| SCI-02 readiness completeness | P1 | Missing domains ไม่ได้คะแนน 0; Ready/insufficient แยก; no automatic progression when data insufficient |
| SCI-03 coverage claim | P1 | 'ถึงเป้าจัดสรร' ≠ optimal physiological. แสดงทุกมัดที่ขาด direct/estimated, แจ้ง non-focus gaps, no blanket minimum |
| SCI-04 effort semantics | P1 | Raw effort source preserved; estimated low effort ≥4 RIR/unknown, separate session RPE; regression for conflict and old import |
| SCI-05 taxonomy | P1 | Primary/co-primary/secondary, variant dependent; review row, squat, deadlift, glute hip extension, rear delt and stabilization individually; annotate limitations, no clinical equivalence |
| SCI-06 e1RM and trends | P1 | 7 formulas v1 preserved; label variant/source; unadjusted vs RIR sensitivity; never use as clearance; comparable sets and measurement uncertainty |
| SCI-07 cardio progression | P1 | Stable prescription ID, no progression merely from same label; include recovery/density/symptoms; no automatic NHS dose |
| SCI-08 plateau and fatigue | P2 | Inconclusive distinct from unchanged, raw comparable performance, no diagnosis; explicit heuristic thresholds; mode/time cap respected |
| SCI-09 warm-up/volume | P2 | Adaptive ramp-up options; differentiate work vs volume-load; keep outcome and load convention; no unvalidated claim exact duration |
| SCI-10 evidence refresh | P2 | Update in-app source registry (current ACSM 2026 foremost; 2002/2009 historical), DOI/PMID and access limits, claim-to-source, systematic version/retraction/COI check |

## 9. Evidence register / claim mapping
Links are retrieved in the audit. Access = snippets/abstract unless expressly described. Primary study sources preferred; 2026 overview restricted to healthy adults, underlying SR search through Oct 2024; potential study overlap. Pelland meta-regression predominantly young men and indirect quantification; no individual causal optimum. Robinson exploratory meta-regression estimated RIR; Halperin scoping/exploratory. LeSuer and Reynolds prediction studies, not clinical validation. Not all studies full-text or bias-assessed.
1. Currier et al. 2026 ACSM Position Stand. PMID 41843416, DOI 10.1249/MSS.0000000000003897. [PubMed](https://pubmed.ncbi.nlm.nih.gov/41843416/) / [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823/). Abstract and discussion excerpt. Load, sets, frequency, order, effort.
2. Currier et al. 2023 systematic review/NMA. [PMID 37414459](https://pubmed.ncbi.nlm.nih.gov/37414459/). Prescription combinations.
3. Nunes et al. 2021 SR/MA. [PMID 32077380](https://pubmed.ncbi.nlm.nih.gov/32077380/), DOI 10.1080/17461391.2020.1733672. Order.
4. Pelland et al. 2026. [PMID 41343037](https://pubmed.ncbi.nlm.nih.gov/41343037/), DOI 10.1007/s40279-025-02344-w. Volume, frequency, fractional; authors disclose coaching/writing in fitness industry.
5. Androulakis-Korakakis et al. [PMID 31797219](https://pubmed.ncbi.nlm.nih.gov/31797219/). Minimum dose for 1RM strength in trained men, not hypertrophy guarantee.
6. Iversen et al. 2021. [PMID 34125411](https://pubmed.ncbi.nlm.nih.gov/34125411/), DOI 10.1007/s40279-021-01490-1. Narrative review, time efficiency.
7. Singer et al. 2024. [PMID 39205815](https://pubmed.ncbi.nlm.nih.gov/39205815/), DOI 10.3389/fspor.2024.1429789. [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11349676/), discussion excerpt. Inter-set rest.
8. Robinson et al. 2024. [PMID 38970765](https://pubmed.ncbi.nlm.nih.gov/38970765/), DOI 10.1007/s40279-024-02069-2. Proximity to failure.
9. Halperin et al. 2022. [PMID 34542869](https://pubmed.ncbi.nlm.nih.gov/34542869/), DOI 10.1007/s40279-021-01559-x. Accuracy of RIR.
10. Deltoid activation systematic review. [PMID 39593452](https://pubmed.ncbi.nlm.nih.gov/39593452/). EMG only, not hypertrophy.
11. Kubo et al. 2019. [PMID 31230110](https://pubmed.ncbi.nlm.nih.gov/31230110/). Squat depth and thigh/glute volume.
12. Plotkin et al. 2022. [PMID 36199287](https://pubmed.ncbi.nlm.nih.gov/36199287/). Reps/load progression.
13. ACSM historical position stands [2002 PMID 11828249](https://pubmed.ncbi.nlm.nih.gov/11828249/) and [2009 PMID 19204579](https://pubmed.ncbi.nlm.nih.gov/19204579/). Historical progression recommendation; superseded by 2026 update in relevant scope.
14. Larsen et al. 2021. [PMID 33520457](https://pubmed.ncbi.nlm.nih.gov/33520457/), DOI 10.7717/peerj.10663. Autoregulation systematic review.
15. Zourdos et al. [PMID 26049792](https://pubmed.ncbi.nlm.nih.gov/26049792/). RIR-specific set RPE, not generic exertion.
16. LeSuer et al. 1997. JSCR 11(4), 211–213. [Original article PDF mirror, Table 1 and results](https://paulogentil.com/pdf/The%20Accuracy%20of%20Prediction%20Equations%20for%20Estimating%201-RM%20Performance%20in%20the%20Bench%20Press%2C%20Squat%2C%20and%20Deadlift.pdf). [Independent table comparator Jiménez & De Paz 2008](https://rua.ua.es/dspace/bitstream/10045/3676/1/JHSE_3_1_2.pdf). Mathematical accuracy not reliability of individual estimate.
17. Reynolds et al. 2006. [PMID 16937972](https://pubmed.ncbi.nlm.nih.gov/16937972/), DOI 10.1519/R-15304.1. Prediction exercise-specific.
18. AHA [Develop a Physical Activity Plan for You](https://www.heart.org/en/health-topics/cardiac-rehab/getting-physically-active/develop-a-physical-activity-plan-for-you). Warning signs, stop and contact professional.
19. WHO [Guidelines on physical activity and sedentary behaviour, recommendations](https://www.ncbi.nlm.nih.gov/sites/books/NBK566046/). General health.
20. NIEMS [official document](https://www.niems.go.th/th/Upload/File/255906101538474568_d2Qw9e18HslgFn47.pdf), 1669.
21. Meeusen et al. 2013. [PMID 23247672](https://pubmed.ncbi.nlm.nih.gov/23247672/), DOI 10.1249/MSS.0b013e318279a10a. Consensus OTS differential.
22. Aspetar [ACLR clinical guideline recommendations](https://www.aspetar.com/en/professionals/aspetar-clinical-guidelines/recommendations-on-rehabilitation-after-aclr) and [Return to running](https://journal.aspetar.com/en/journals/volume-12-targeted-topic-rehabilitation-after-acl-injury/the-latest-guidance-on-return-to-run-after-acl-reconstruction). Criteria-based progression.
23. NHS [Couch to 5K plan](https://www.nhs.uk/better-health/get-active/get-running-with-couch-to-5k/couch-to-5k-running-plan/). Official programme.
24. Schumann et al. 2022. [PMID 34757594](https://pubmed.ncbi.nlm.nih.gov/34757594/), DOI 10.1007/s40279-021-01587-7. Concurrent training.

## 10. Verification status
Build and npm test rerun PASS, 260/260 normal focus logic; 3,150 equipment matrix; 1,664 constrained + 130 flex checks (26 invalid, 262 frequency shortfalls in constrained cases), migration and SW simulation. These verify behavior, not growth, strength, injury or medical safety. Do not ship relabelled Stable without P0/P1 fixes, targeted tests and practical device QA. No modifications made to previous ZIP.
