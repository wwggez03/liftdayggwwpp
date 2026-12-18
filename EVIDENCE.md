# เพิ่มเติม 3.3.0 • 16 ธันวาคม 2569

ทบทวนเฉพาะบทคัดย่อและข้อความที่เข้าถึงได้ Nunes et al. https://pubmed.ncbi.nlm.nih.gov/32077380/ สนับสนุนการให้ท่าที่ต้องการพัฒนาแรงอยู่ต้นครั้งฝึก ส่วน Larsen et al. https://pubmed.ncbi.nlm.nih.gov/33520457/ ทบทวนการปรับโหลดและปริมาณตามความพร้อม แนวทางเพิ่มน้ำหนักเดิม https://pubmed.ncbi.nlm.nih.gov/19204579/ ใช้กับผู้ใหญ่สุขภาพดี เกณฑ์เฉพาะของแอป เช่น เพดานเพิ่ม 5% คะแนนความล้า และการจัดลำดับท่าดึงในแผนสองวัน เป็นกฎออกแบบ ยังไม่มีการตรวจสอบทางคลินิกสำหรับบุคคลหรือการฟื้นฟูหลังผ่าตัด

# ทะเบียนหลักฐานและการคำนวณ • 3.1 Preview

ทบทวน 15 ธันวาคม 2569 แบบเจาะจงจาก PubMed และข้อความที่เข้าถึงได้ ไม่ใช่ systematic review ใหม่ ระดับ Abstract หมายถึงเข้าถึงบทคัดย่อหรือส่วนหนึ่งของบทคัดย่อ ยังไม่ได้ตรวจ full text, COI, การแก้ไขและเพิกถอนครบทุกงาน ห้ามใช้เป็นการรับรองเกณฑ์เฉพาะบุคคล

| รหัส | แหล่ง | การเข้าถึง / การนำไปใช้และข้อจำกัด |
|---|---|---|
| TRAIN | [Currier et al., 2026, ACSM position stand](https://pubmed.ncbi.nlm.nih.gov/41843416/) | Abstract ผ่านผลค้นหา • งานทบทวนในผู้ใหญ่สุขภาพดี สนับสนุนการพัฒนาภาระตามเป้าหมาย ไม่รับรอง 20 แผนหรือการกลับหลังบาดเจ็บ |
| VOL | [Pelland et al., 2026](https://pubmed.ncbi.nlm.nih.gov/41343037/) | Abstract ผ่านผลค้นหา • meta-regression ประมาณผลของ volume/frequency และวิธีนับเซตรอง ผลระดับกลุ่มไม่ใช่ค่าเทียบทางสรีรวิทยารายมัด |
| EFFORT | [Robinson et al., 2024](https://pubmed.ncbi.nlm.nih.gov/38970765/) • [Halperin et al.](https://pubmed.ncbi.nlm.nih.gov/34542869/) | ข้อมูลบรรณานุกรมและข้อความบางส่วน • proximity to failure และความไม่แน่นอนของ RIR ไม่รับรองสูตรแปลงทุกราย |
| TIME | [Iversen et al., 2021](https://pubmed.ncbi.nlm.nih.gov/34125411/) • [Singer et al., 2024](https://pubmed.ncbi.nlm.nih.gov/39205815/) | ข้อมูลบรรณานุกรมและบางส่วนของบทคัดย่อ • ทบทวนเชิงบรรยายและ meta-analysis ช่วงพัก ไม่กำหนดเวลาเปลี่ยนอุปกรณ์รายคน |
| MIN | [Androulakis-Korakakis et al.](https://pubmed.ncbi.nlm.nih.gov/31797219/) | Abstract บางส่วน • กลุ่มชายที่ฝึกเวทมาก่อนกับผล 1RM การขยายผลสู่คนเริ่มฝึกหรือ hypertrophy มีข้อจำกัด |
| REC | [Meeusen et al., 2013](https://pubmed.ncbi.nlm.nih.gov/23247672/) | ข้อมูลบรรณานุกรมและข้อความบางส่วน • consensus เกี่ยวกับ overtraining ไม่ใช่แบบวินิจฉัยในแอป |
| CARDIO | [Schumann et al.](https://pubmed.ncbi.nlm.nih.gov/34757594/) | บรรณานุกรม • systematic review และ meta-analysis ของ concurrent training ไม่ใช้กำหนดการเลื่อน C25K |
| EMERGENCY | [สถาบันการแพทย์ฉุกเฉินแห่งชาติ](https://www.niems.go.th/) | ข้อมูลสาธารณะเกี่ยวกับระบบ 1669 ไม่ได้ตรวจสอบอัลกอริทึมคัดกรองทางคลินิกของแอป |
| CALC | LeSuer et al., JSCR 1997, 11(4), 211–213 | บรรณานุกรมและแหล่งเปรียบเทียบรอง ยังไม่ได้ตรวจตารางต้นฉบับครบทุกค่าคงที่ |

## สมการ v1

ดูสูตรที่รันจริงใน www/domain.js และผลคาดหวังใน tests/spec.js ทุกสูตรใช้จำนวนครั้งเต็ม 2–10 และแรงต้านบวกหน่วย kg ตัวเลขต่อไปนี้เป็นผลทดสอบเลขคณิต W=100, r=5 ไม่ยืนยันความแม่นยำทางสรีรวิทยา

| สมการ | นิพจน์ | ผล |
|---|---|---:|
| Epley | W(1+r/30) | 116.67 |
| Brzycki | 36W/(37−r) | 112.50 |
| Lombardi | W·r^0.1 | 117.46 |
| Mayhew | 100W/(52.2+41.9 exp(−0.055r)) | 119.01 |
| O’Conner | W(1+0.025r) | 112.50 |
| Wathen | 100W/(48.8+53.8 exp(−0.075r)) | 116.58 |
| Lander | 100W/(101.3−2.67123r) | 113.71 |

ค่าคงที่อิง SPEC.md ใช้ Epley 1/30 และ Brzycki แบบ 36/(37−r) คงผลดิบก่อนแสดงสองตำแหน่ง การบวก RIR เป็นแบบจำลองจำกัด 0–3 และรวมไม่เกิน 10 การบันทึก 1 ครั้งแยกจากการประมาณ

คะแนนความล้าและอาการเป็นสิ่งที่ผู้ใช้รายงาน น้ำหนักและครั้งเป็นบันทึกที่ไม่ได้ตรวจวัดอิสระ e1RM เวลาฝึกและเซตถ่วงเป็นค่าประมาณ จุดตัด 7/10, 2/5, 24 ชม., 14 วัน, 5% และช่วง 6 สัปดาห์เป็นเกณฑ์เชิงปฏิบัติ ไม่ทราบปริมาณเหมาะสมรายบุคคล ไม่แนะนำให้ใช้เพื่อวินิจฉัยหรือตัดสินการกลับมาฝึกหลังผ่าตัด

## 3.4.0 update • 18 ธันวาคม 2569
- Rechecked bibliographic metadata via PubMed search: Pelland et al. (2026), PMID 41343037, DOI 10.1007/s40279-025-02344-w; Currier et al. (2026), PMID 41843416, DOI 10.1249/MSS.0000000000003897. These identify the existing resistance-training meta-regression and position stand; only search metadata/snippets were accessed this turn, not full text. Earlier accessible-abstract findings retained as historical evidence, not independently revalidated in full.
- MP rule 2: default fTarget=min(2,intended weight sessions), D target one (single session) or four (multiple), no automatic increase of total sets, protect all post-fit baseline exercises: product design heuristics, **not** clinical or physiological cutoffs established by the cited studies.
- Cable Standing Hip Extension: qualitative exercise taxonomy (registry addition), no claim of validated equivalence to RDL/Deadlift or rehabilitation suitability; pending independent anatomical/exercise review. Requires ankle attachment and contextual confirmation.
- C25K step stores user's own prescription and readiness-gates increased steps; no externally authored C25K progression or new dosing/effectiveness claim.
