'use strict'
// Domain rules 3.1. Thresholds are conservative product choices.
const uid=()=>crypto.randomUUID()
const formulas={
 Epley:(w,r)=>w*(1+r/30), Brzycki:(w,r)=>36*w/(37-r),
 Lombardi:(w,r)=>w*r**.1, Mayhew:(w,r)=>100*w/(52.2+41.9*Math.exp(-.055*r)),
 "O’Conner":(w,r)=>w*(1+.025*r), Wathen:(w,r)=>100*w/(48.8+53.8*Math.exp(-.075*r)),
 Lander:(w,r)=>100*w/(101.3-2.67123*r)
}
function estimate(f,w,r,rir=0){
 if(!Object.hasOwn(formulas,f)||!Number.isFinite(w)||w<=0||!Number.isInteger(r)||r<2||!Number.isInteger(rir)||rir<0||rir>3||r+rir<2||r+rir>10)return null
 const result=formulas[f](w,r+rir)
 return Number.isFinite(result)&&result>0?result:null
}
function feasible(raw,min,step){
 if(!(raw>=min&&min>=0&&step>0)||![raw,min,step].every(Number.isFinite))return null
 const value=+(min+Math.floor((raw-min)/step+1e-10)*step).toFixed(6)
 return value>0?value:null
}
// Options are OR across setups, AND within each setup. These are supported
// configurations for planning, not universal anatomical requirements.
const squatSetups=[['rack'],['half'],['stand']]
const flatSetups=[['flat'],['adjustBoth']]
const inclineSetups=[['incline'],['adjustBoth']]
const combine=(a,b)=>a.flatMap(x=>b.map(y=>x.concat(y)))
const requirements={invRow:[['invSupport']],
 sq:squatSetups,high:squatSetups,fs:squatSetups,ss:combine([['ss']],squatSetups),
 bench:[...combine(squatSetups,flatSetups),['benchStation']],
 inc:[...combine(squatSetups,inclineSetups),['inclineStation']],
 dbp:flatSetups,incl:inclineSetups,
 ohp:[...squatSetups,['pressStand']],
 lat:[['wide'],['latStation']],np:[['neutral']],sr:[['low'],['rowStation']],
 tri:[['rope']],bar:[['straight']],ce:[['ankle']],cg:[['ankle']],cc:[['rope'],['crunchHandle']],
 cs:[['single'],['wrist']],bc:[['single'],['straight'],['rope'],['curlBar']],
 rf:[['single'],['wrist']],pull:[['pullbar'],['pullStation']],slide:[['slider'],['slideTowel']]
}
const gear={invSupport:'บาร์แนวนอนที่ยึดมั่นคงและรองรับน้ำหนักตัว',
 rack:'Power Rack พร้อม Safety Bars / Straps / Arms',
 half:'Half Rack พร้อม Safety Spotter Arms',
 stand:'Squat Stand พร้อม Safety Spotter Arms',
 pressStand:'ขาตั้งบาร์สำหรับ Standing Overhead Press',
 benchStation:'Flat Bench Press Station พร้อมระบบรับบาร์',
 inclineStation:'Incline Bench Press Station พร้อมระบบรับบาร์',
 flat:'Flat Bench',incline:'Incline Bench (แบบคงที่หรือปรับได้)',adjustBoth:'Adjustable Bench ที่ปรับได้ทั้งราบและเอียง',
 single:'D-Handle',wrist:'Cable Wrist Cuff',curlBar:'Cable Curl Bar',crunchHandle:'Ab Crunch Attachment',
 latStation:'Lat Pulldown Station พร้อมบาร์และที่ล็อกต้นขา',rowStation:'Low Pulley พร้อมที่นั่ง ที่ยันเท้าและด้ามดึง',
 pullStation:'ชุดโหนบน Rack หรือ Power Tower',slideTowel:'ผ้าสำหรับเลื่อนส้นเท้าบนพื้นผิวที่เหมาะสม',
 wide:'Lat Pulldown Bar พร้อมที่ล็อกต้นขา',neutral:'Neutral-Grip Pulldown Handle พร้อมที่ล็อกต้นขา',
 low:'Seated Cable Row Station พร้อมที่ยันเท้า',rope:'Triceps Rope',straight:'Straight Bar Attachment',
 ankle:'Ankle Strap',pullbar:'Pull-up Bar',slider:'Exercise Sliders'
}
const machineNames={
 press:'Chest Press Machine',im:'Incline Chest Press Machine',cr:'Chest-Supported Row Machine',
 ap:'Assisted Pull-up Machine',ss:'Safety Squat Bar',lp:'Leg Press Machine',hack:'Hack Squat Machine',
 trap:'Trap Bar',mp:'Shoulder Press Machine',ms:'Lateral Raise Machine',pec:'Reverse Pec Deck',
 ext:'Leg Extension Machine',ue:'Leg Extension Machine (ใช้ขาเดียวได้)',curl:'Seated Leg Curl Machine',
 lc:'Lying Leg Curl Machine',sc:'Standing Leg Curl Machine',ez:'EZ Curl Bar',mc:'Standing Calf Raise Machine'
}
const gearName=k=>gear[k]??machineNames[k]??db[k]?.name??k
function setups(id){
 return requirements[id]??([2,5].includes(db[id].eq)?[[id]]:[[]])
}
function requiredGear(id){return [...new Set(setups(id).flat())]}
function setupLabel(id){
 const names={sq:'ชุดวางและรับบาร์สำหรับ Squat',high:'ชุดวางและรับบาร์สำหรับ Squat',fs:'ชุดวางและรับบาร์สำหรับ Squat',ss:'Safety Squat Bar และชุดวางและรับบาร์ที่รองรับ',bench:'Flat Bench กับชุดวางและรับบาร์ที่เข้ากัน หรือ Flat Bench Press Station พร้อมระบบรับบาร์',inc:'Incline Bench กับชุดวางและรับบาร์ที่เข้ากัน หรือ Incline Bench Press Station พร้อมระบบรับบาร์',ohp:'จุดวางบาร์สำหรับ Overhead Press ที่มีระยะเหนือศีรษะเพียงพอ',dr:'เลือกแบบยืนก้มตัว หรือใช้ม้านั่งรองรับได้'}
 return names[id]??requiredGear(id).map(gearName).join(' หรือ ')
}
function restrictions(id,p){
 const d=db[id],why=[]
 if(!d)return ['ไม่พบข้อมูลท่า']
 if(p.excluded.includes(id))why.push('เลือกงดท่านี้ไว้ในคลังท่า')
 const areas=p.avoid.filter(a=>d.custom||d.region.includes(a))
 if(areas.length)why.push((d.custom?'ท่ากำหนดเองยังตรวจบริเวณที่งดไม่ได้':'ตั้งค่างดท่าที่ใช้')+' '+areas.join(' / '))
 if(!p.eq.includes(d.eq))why.push('ยังไม่ได้เลือก'+equipment[d.eq])
 return why
}
function allowed(id,p){return restrictions(id,p).length===0}
const links=new Map()
for(const family of ['bench dbp press push floorPush','inc incl im','cr sr dr row invRow','lat np ap pull','sq high fs ss gs air splitBW','lp hack','rdl drl stiff hingeBW','dl sumo trap','ohp dp mp','side cs ms','rear pec rf','ext ue ce','curl lc sc slide','bi ez bc bb','tri bar kick','calf dc mc','abs cc']){
 for(const a of family.split(' '))for(const b of family.split(' ')){
  if(a===b)continue
  let level=['air','push','floorPush','hingeBW','splitBW','invRow','slide','pull','trap','kick'].some(id=>[a,b].includes(id))?3:
    ['side','cs','ms','tri','bar','rear','pec','rf','bi','bc','sq','high'].includes(a)&&db[a].rom===db[b].rom&&db[a].stable===db[b].stable&&!['fs','gs','ss'].includes(b)?1:2
  links.set(a+'>'+b,{from:a,to:b,level,version:1,goal:db[a].main,limits:'ตรวจแนวแรง ระยะเคลื่อนไหวและการรองรับ • ไม่โอนน้ำหนัก',review:'heuristic'})
 }
}
function tier(a,b,c){
 const edge=links.get(a+'>'+b)
 if(!edge||db[a].main!==db[b].main||db[a].pattern!==db[b].pattern)return 0
 return c.mode==='P'&&big.includes(a)?Math.max(2,edge.level):edge.level
}
function choices(a,c,p){
 const rank=b=>tier(a,b,c)*100+(big.includes(b)&&c.mode==='P'?-10:0)-Number(p.fav.includes(b))
 return keys.filter(b=>allowed(b,p)&&tier(a,b,c)).sort((b,d)=>rank(b)-rank(d)||b.localeCompare(d))
}
function seconds(xs,p){
 return (p.base+p.buffer)*60+xs.reduce((t,x,index)=>{
  const both=['ue','sc','ce','cg','dr','cs','kick','splitBW'].includes(x.id)?2:1
  const work=j=>Math.max(p.setTime,(x.hi+(j&&x.top?2:0))*p.repTime)*both
  // A station change can also require rest. Count only the longer interval.
  const previous=xs[index-1]
  const transition=previous?Math.max(p.setup,previous.rest):p.setup
  return t+transition+x.w*Math.max(p.warmTime,30*both+60)+work(0)+(x.n-1)*(work(1)+x.rest)
 },0)
}
function minutes(xs,p=clockPrefs){return Math.ceil(seconds(xs,p)/60)}
function fit(xs,cap,p=clockPrefs){
 while(xs.length&&minutes(xs,p)>cap){
  const optional=xs.findLastIndex(x=>x.priority==='optional')
  if(optional>=0){xs.splice(optional,1);continue}
  const e=xs.findLast(x=>x.n>1&&x.priority!=='essential')||xs.findLast(x=>x.n>1)
  if(e){e.n--;if(e.n===1)e.top=false}
  else xs.pop()
 }
 return xs
}
function validPlan(v,p){
 return !!v?.c&&Array.isArray(v.days)&&v.days.length>0&&v.days.length<=5&&[15,20,30,45,60].includes(v.c.cap)&&Number.isInteger(v.c.days)&&v.c.days>=1&&v.c.days<=5&&v.days.every(d=>Array.isArray(d.xs)&&d.xs.length&&new Set(d.xs.map(x=>x.id)).size===d.xs.length&&new Set(d.xs.filter(x=>x.slot!=null).map(x=>x.slot)).size===d.xs.filter(x=>x.slot!=null).length&&d.xs.every(x=>allowed(x.id,p)&&Number.isInteger(x.n)&&x.n>0&&x.n<=15&&Number.isInteger(x.w)&&x.w>=0&&x.w<=8&&Number.isInteger(x.lo)&&Number.isInteger(x.hi)&&x.lo>=1&&x.hi>=x.lo&&x.hi<=62&&Number.isFinite(x.rpe)&&x.rpe>=1&&x.rpe<=10&&Number.isFinite(x.rest)&&x.rest>=15&&x.rest<=600)&&minutes(d.xs,p)<=v.c.cap)
}
function volume(s){
 if(s.id==='ap'||s.warm||s.outcome==='skipped')return 0
 return s.kg*(s.left!=null?s.left+s.right:s.reps*(s.implements??1))
}
function attempts(logs){
 return logs.flatMap(l=>l.xs.flatMap(x=>x.sets.filter(s=>s.done&&!s.warm&&s.outcome!=='skipped').map(s=>({...s,id:x.id,time:l.time}))))
}
const dayFormat=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Bangkok',year:'numeric',month:'2-digit',day:'2-digit'})
const dayKey=t=>dayFormat.format(t)
function weekStart(t=Date.now()){
 const d=new Date(dayKey(t)+'T00:00:00+07:00')
 return +d-((d.getUTCDay()+7)%7)*86400000
}
function budget(logs,c,t=Date.now()){
 const start=weekStart(t),week=logs.filter(l=>l.time>=start&&l.time<start+604800000)
 const days=new Set(week.map(l=>dayKey(l.time))),today=week.filter(l=>dayKey(l.time)===dayKey(t))
 return {days:days.size,left:Math.max(0,c.days-days.size),same:!!today.length,minutes:today.reduce((a,l)=>a+l.min,0)}
}
function signals(r){
 return [r.fatigue>=7||r.doms>=7,[r.sleep,r.ready,r.recovered].some(n=>n!=null&&n<=2)||r.stress>=7,!!r.decline]
}
// Readiness is a self-report, not medical clearance. Missing values never count as zero.
const readinessFields=['fatigue','doms','stress','pain','sleep','ready','recovered']
const completeReadiness=r=>!!r&&readinessFields.every(k=>Number.isInteger(r[k])&&r[k]>=(['sleep','ready','recovered'].includes(k)?1:0)&&r[k]<=(['sleep','ready','recovered'].includes(k)?5:10))
const medicalGate=p=>p.medicalReview&&!p.medicalReview.clearedAt?p.medicalReview:null
const medicalText=g=>g?.kind==='urgent'?'หยุดฝึก • หากมีเจ็บหน้าอก เป็นลม หรือหอบรุนแรงผิดปกติในขณะนี้ โทร 1669 ในไทย • ต้องได้รับการประเมินจากบุคลากรทางการแพทย์ก่อนกลับไปฝึก':'หยุดฝึกและรับการประเมินจากบุคลากรทางการแพทย์ก่อนกลับไปฝึก • อาการบวม ทรุด ใช้งานผิดปกติ หรือปวดมากไม่สามารถประเมินจากคะแนนความพร้อมได้'
function latchMedical(p,kind,at=Date.now()){
 const old=medicalGate(p)
 p.medicalReview={kind:old?.kind==='urgent'||kind==='urgent'?'urgent':'injury',at:Math.max(at,old?.at??0),clearedAt:null}
 p.hold=p.medicalReview.kind==='urgent'?'stop':'pain';p.since=p.medicalReview.at
}
function canReleaseHold(p){
 if(medicalGate(p)||p.hold==='stop')return false
 if(!['reduce','rest','pain'].includes(p.hold)||assess(p.checks)[0]!==1)return false
 return new Set(p.checks.filter(x=>x.time>p.since&&assess([x],null,x.time)[0]===1&&!x.unsafe&&!x.emergency).map(x=>dayKey(x.time))).size>=2
}
function registerReadiness(p,r){
 p.checks.push(r)
 if(r.emergency||r.unsafe||r.pain>=8){latchMedical(p,r.emergency?'urgent':'injury',r.time);return}
 if(medicalGate(p))return
 const state=assess(p.checks),hold=r.pain>0?'pain':state[0]===4?'rest':state[0]===3?'reduce':''
 const priorities=['','reduce','rest','pain','stop']
 if(hold&&priorities.indexOf(hold)>=priorities.indexOf(p.hold)){p.hold=hold;p.since=r.time}
}
function carryMedicalGate(target,source){
 const g=medicalGate(source.p)
 if(g){const old=medicalGate(target.p);latchMedical(target.p,old?.kind==='urgent'||g.kind==='urgent'?'urgent':'injury',Math.max(old?.at??0,g.at))}
}
function reconcileMedical(z){
 // A legacy confirmation of readiness is not evidence of professional assessment.
 const p=z.p,cleared=p.medicalReview?.clearedAt??-1
 const events=(p.checks||[]).filter(r=>r.emergency||r.unsafe||r.pain>=8).map(r=>({kind:r.emergency?'urgent':'injury',at:r.time}))
 for(const a of z.cardio||[]){if(a.urgent)events.push({kind:'urgent',at:a.time});if(a.afterUrgent)events.push({kind:'urgent',at:a.afterUrgentAt??a.afterAt??a.time})}
 for(const l of [...(z.logs||[]),...(z.active?[z.active]:[]),...(z.painEvent?[z.painEvent]:[])])if(joint(l)>=4)events.push({kind:'injury',at:l.time})
 if(p.hold==='stop'&&!medicalGate(p)&&!(p.medicalReview?.clearedAt))events.push({kind:'urgent',at:p.since??0})
 const fresh=events.filter(e=>e.at>cleared&&(!medicalGate(p)||e.at>p.medicalReview.at||e.kind==='urgent'&&p.medicalReview.kind!=='urgent'))
 if(fresh.length)latchMedical(p,fresh.some(e=>e.kind==='urgent')?'urgent':'injury',fresh.reduce((n,e)=>Math.max(n,e.at),0))
 if(medicalGate(p))p.hold=p.medicalReview.kind==='urgent'?'stop':'pain'
}
function recordMedicalReview(p,now=Date.now()){
 if(!medicalGate(p)||!p.checks.length)return false
 const r=p.checks.at(-1)
 if(!completeReadiness(r)||r.time<p.medicalReview.at||now-r.time>86400000||r.pain!==0||r.emergency||r.unsafe||r.severe||assess([r],null,now)[0]!==1)return false
 p.medicalReview={...p.medicalReview,clearedAt:Math.max(now,p.medicalReview.at),reportedProfessionalAssessment:true}
 p.hold='reduce';p.since=now
 return true
}
function assess(records,hold=null,now=Date.now()){
 if(hold==='stop'||records.at(-1)?.emergency)return [4,'หยุดฝึกทันที หากเจ็บหน้าอก เป็นลม หรือหอบผิดปกติรุนแรง ขอความช่วยเหลือฉุกเฉิน โทร 1669 ในไทย']
 if(hold==='pain'||records.at(-1)?.unsafe||records.at(-1)?.pain>0)return [4,'หยุดท่าที่เจ็บ หากบวม เข่าทรุด หรือใช้งานผิดปกติ ให้รับการประเมินก่อนกลับมาฝึก']
 const list=records.filter(r=>r.time<=now&&now-r.time<=14*86400000)
 const recent=[...new Map(list.map(r=>[dayKey(r.time),r])).values()].slice(-3)
 const last=recent.at(-1),flags=recent.map(signals)
 if(hold==='rest'||last?.severe||flags.slice(-2).filter(a=>a[2]).length===2&&flags.filter(a=>a[0]||a[1]).length>=2)return [4,'พักและประเมินใหม่ • พิจารณาลดเซต 30–50% หรือฝึกเบาลงเมื่อพร้อม']
 if(hold==='reduce'||flags.filter(a=>a.filter(Boolean).length>=2).length>=2)return [3,'มีสัญญาณสะสม • ลองลดเซต 20–30% หรือเพิ่มวันพัก']
 if(flags.at(-1)?.some(Boolean))return [2,'คงน้ำหนัก พักเพิ่ม และเหลือแรงอีกประมาณหนึ่งครั้ง']
 if(!last||now-last.time>86400000||!completeReadiness(last))return [0,'ข้อมูลความพร้อมไม่ครบหรือเก่า • เช็กครบทุกด้านก่อนเสนอเพิ่มภาระ']
 return [1,'พร้อมตามข้อมูลที่รายงาน'+(recent.length<3?' • ข้อมูลแนวโน้มยังน้อย':'')]
}
function recovery(logs,p){
 if(medicalGate(p))return [4,medicalText(medicalGate(p))]
 if(unresolved(logs,p))return [4,'หยุดและประเมินอาการเจ็บก่อนฝึก']
 const state=assess(p.checks,p.hold)
 const l=logs.at(-1)
 if(l&&l.time>=(p.checks.at(-1)?.time??0)&&[l.pre,l.post].some(a=>a?.[0]>=4||a?.[1]>=4||a?.[4]&&a[4]<=2)&&state[0]<2)return [2,'บันทึกความพร้อมใหม่หลังพบความล้าหรือความพร้อมต่ำ']
 return state
}
// Set-specific effort; the raw response is kept. At low effort, exact RIR is unreliable.
const effortKnown=s=>Number.isFinite(s.rpe)&&s.rpe>=1&&s.rpe<=10
const effortForComparison=s=>effortKnown(s)&&s.rpe>6
const targetRirText=r=>r<=6?'4+ / ไม่แน่ใจ':String(10-r)
function effortFields(source,raw){
 if(!['rpe','rir'].includes(source)||!Number.isFinite(raw))return {rpe:'',rir:'',effortSource:source,effortRaw:null}
 return source==='rpe'?{rpe:raw,rir:raw>6?10-raw:'',effortSource:source,effortRaw:raw}:{rir:raw,rpe:raw<4?10-raw:'',effortSource:source,effortRaw:raw}
}
function effortText(s){
 if(s.effortSource==='rpe'&&s.effortRaw!==undefined&&s.effortRaw!==null)return 'RPE '+s.rpe+' (รายงาน) · RIR ≈ '+(s.rir===''?'4+ / ไม่แน่ใจ':s.rir)
 if(s.effortSource==='rir'&&s.effortRaw!==undefined&&s.effortRaw!==null)return 'RIR '+(s.rir>=4?'4+ (รายงาน '+s.rir+')':s.rir+' (รายงาน)')+' · RPE '+(s.rpe===''?'ไม่ประมาณ':'≈ '+s.rpe)
 if(!effortKnown(s))return 'ไม่ระบุ'
 return 'RPE '+s.rpe+' · RIR ≈ '+targetRirText(s.rpe)+' (ข้อมูลเดิม)'
}
function comparePerformance(a,b){
 if(!a||!b||a.id!==b.id||a.context!==b.context||!a.context||a.n!==b.n||a.top!==b.top||a.hi!==b.hi||a.lo!==b.lo)return null
 const A=working(a),B=working(b)
 if(A.length!==a.n||B.length!==b.n)return null
 for(let i=0;i<A.length;i++){
  const x=A[i],y=B[i]
  if(!effortForComparison(x)||!effortForComparison(y)||Math.abs(x.rpe-y.rpe)>1||x.convention!==y.convention||x.unit!==y.unit||x.implements!==y.implements||x.left!=null||y.left!=null)return null
  if(i<A.length-1&&(!x.rest||!y.rest||['unknown','pending'].includes(x.restMode)||['unknown','pending'].includes(y.restMode)||Math.abs(x.rest-y.rest)>Math.max(30,x.rest*.2)))return null
 }
 // No averaging of opposing changes: mixed results/effort differences are inconclusive.
 const cmp=A.map((x,i)=>[B[i].kg-x.kg,B[i].reps-x.reps,B[i].rpe-x.rpe])
 if(cmp.every(([k,r,e])=>!k&&!r&&!e))return 0
 if(cmp.every(([k,r,e])=>k>=0&&r>=0&&e<=0)&&cmp.some(([k,r,e])=>k>0||r>0||e<0))return 1
 if(cmp.every(([k,r,e])=>k<=0&&r<=0&&e>=0)&&cmp.some(([k,r,e])=>k<0||r<0))return -1
 return null
}
function historyFor(id,logs){
 return logs.filter(l=>Date.now()-l.time<=42*86400000&&l.c.ease==='ปกติ'&&l.status==='completed'&&!jointPain(l)&&!l.edited).flatMap(l=>l.xs.filter(x=>x.id===id)).slice(-4)
}
function jointPain(l){return joint(l)>1||l.hurt}
function advice(x,logs,p,c){
 const [level,message]=recovery(logs,p)
 if(level!==1)return [message]
 const hist=historyFor(x.id,logs),last=hist.at(-1),latest=logs.findLast(l=>l.xs.some(y=>y.id===x.id))
 if(!directLoad(x.id)||db[x.id].custom||c.ease!=='ปกติ'||!last||!latest.xs.includes(last)||latest.c.mode!==c.mode||last.n!==x.n||last.lo!==x.lo||last.hi!==x.hi||last.top!==x.top||last.rpe!==x.rpe||last.skip||last.rest!==x.rest)return ['ทบทวนท่าและโหลด • ยังไม่มีข้อมูลเทียบได้']
 const sets=working(last),load=sets[0]?.kg
 if(last.goalSets!=null&&last.goalSets!==x.n||last.sets.some(s=>!s.warm&&s.outcome&&s.outcome!=='completed'))return ['ปรับจำนวนเซตหรือทำไม่ครบ • รอข้อมูลใหม่']
 if(hist.length>=2&&comparePerformance(hist.at(-2),last)===-1)return ['ผลลดลง คงโหลดและตรวจการพัก']
 if(!load||sets.length!==x.n||sets.some((s,j)=>!effortForComparison(s)||s.left!=null||s.implements===2||s.kg!==(j&&x.top?backoff(load,x.id,p):load))||x.kg!==''&&x.kg!==load)return ['คงโหลด • ตรวจเซต น้ำหนัก และ RPE ให้ครบ']
 if(sets.some((s,j)=>s.rpe>target(x,j).rpe||s.reps<target(x,j).lo))return ['ทบทวนเทคนิคและความล้า พิจารณาลดน้ำหนัก']
 if(sets.every((s,j)=>s.reps>=target(x,j).hi)){
  const {step,limit}=increment(x.id,p),next=+(load+step).toFixed(3)
  if(step/load*100>Math.min(5,limit)||next>1500||x.top&&!backoff(next,x.id,p))return ['ขั้นน้ำหนักกว้างเกินไป • คงโหลดหรือใช้ขั้นเล็กลง']
  return ['ครบขอบบนทุกเซต ลอง '+next+' กก. เริ่มที่ '+x.lo+' ครั้ง',next]
 }
 const changes=hist.slice(1).map((b,i)=>comparePerformance(hist[i],b))
 const event=p.changes[x.id]
 if(changes.length>=2&&changes.every(v=>v===0)&&x.n<3&&directFor(x.id,p.focus)&&(!event||Date.now()-event>=604800000&&logs.filter(l=>l.time>event&&l.xs.some(y=>hist.includes(y))).length>=2))return ['ผลทรงตัว • ตรวจการพัก อาหาร เทคนิคและเวลา ก่อนพิจารณาเพิ่ม 1 เซต',null,1]
 return ['คงน้ำหนัก ลองเพิ่มครั้งในช่วงเป้าหมาย']
}
