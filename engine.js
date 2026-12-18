'use strict'
const muscles=['อก','หลัง','ไหล่หน้า','ไหล่ข้าง','ไหล่หลัง','หน้าแขน','หลังแขน','หน้าขา','หลังขา','ก้น','น่อง','แกนกลาง']
const equipment=['บาร์เบล','ดัมเบล','เครื่องฝึก','เคเบิล','น้ำหนักตัว','บาร์พิเศษ']
const db={}
function group(pattern,main,other,stress,region,entries){
 for(const line of entries.split('|')){
  const [id,name,eq,rom='ปกติ',stable='อิสระ']=line.split(':')
  db[id]={name,eq:+eq,pattern,main,other,stress,region,rom,stable}
 }
}
group('ดันแนวนอน',0,[2,6],2,'ไหล่ ศอก','bench:Barbell Bench Press:0|dbp:Dumbbell Bench Press:1:กว้าง|press:Flat Machine Chest Press:2:ปกติ:มีพนัก|push:Push-up:4:จำกัด')
group('ดันแนวเอียง',0,[2,6],2,'ไหล่ ศอก','inc:Incline Bench Press:0|incl:Incline Dumbbell Press:1:กว้าง|im:Incline Machine Chest Press:2:ปกติ:มีพนัก')
group('ดึงแนวนอน',1,[4,5],2,'หลัง ไหล่ ศอก','row:Barbell Row:0|dr:Dumbbell Row:1:กว้าง|cr:Chest-Supported Row:2:ปกติ:รองอก|sr:Seated Cable Row:3:ปกติ:นั่ง')
group('ดึงแนวตั้ง',1,[5],2,'ไหล่ ศอก','lat:Lat Pulldown:3:ปกติ:นั่ง|pull:Pull-up:4|ap:Assisted Pull-up:2:ปกติ:มีตัวช่วย|np:Neutral-Grip Pulldown:3:ปกติ:นั่ง')
group('สควอต',7,[9,11],3,'เข่า หลัง สะโพก','sq:Back Squat:0|high:High-Bar Squat:0|fs:Front Squat:0|ss:Safety Bar Squat:5|gs:Goblet Squat:1|air:Bodyweight Squat:4')
group('เหยียดเข่าและสะโพก',7,[9],2,'เข่า สะโพก','lp:Leg Press:2:จำกัด:มีพนัก|hack:Hack Squat:2:ปกติ:มีพนัก')
group('พับสะโพก',8,[9,1],3,'สะโพก หลัง','rdl:Romanian Deadlift:0|drl:Dumbbell RDL:1|stiff:Stiff-Leg Deadlift:0:กว้าง')
group('ยกจากพื้น',9,[8,7,1,11],3,'เข่า หลัง สะโพก','dl:Conventional Deadlift:0|sumo:Sumo Deadlift:0:สั้น|trap:Trap Bar Deadlift:5:ขึ้นกับด้ามจับ')
group('ดันเหนือศีรษะ',2,[3,6],2,'ไหล่ ศอก','ohp:Overhead Press:0|dp:Dumbbell Shoulder Press:1|mp:Machine Shoulder Press:2:ปกติ:มีพนัก')
group('กางไหล่',3,[],1,'ไหล่','side:Dumbbell Lateral Raise:1|cs:Cable Lateral Raise:3|ms:Machine Lateral Raise:2:ปกติ:มีพนัก')
group('กางไหล่แนวราบ',4,[1],1,'ไหล่','rear:Reverse Fly:1|pec:Reverse Pec Deck:2:ปกติ:รองอก')
group('เหยียดเข่า',7,[],1,'เข่า','ext:Leg Extension:2:ปกติ:นั่ง|ue:Unilateral Leg Extension:2:ข้างเดียว:นั่ง|ce:Cable Knee Extension:3')
group('งอเข่า',8,[],1,'เข่า','curl:Seated Leg Curl:2:ปกติ:นั่ง|lc:Lying Leg Curl:2:ปกติ:นอน|sc:Standing Leg Curl:2:ข้างเดียว:ยืน|slide:Sliding Leg Curl:4')
group('งอศอก',5,[],1,'ศอก','bi:Dumbbell Curl:1|ez:EZ-Bar Curl:5|bc:Cable Curl:3|bb:Barbell Curl:0')
group('เหยียดศอก',6,[],1,'ศอก','tri:Rope Pushdown:3|bar:Straight-Bar Pushdown:3|kick:Dumbbell Kickback:1:จำกัด')
group('เขย่งเท้า',10,[],1,'ข้อเท้า','calf:Standing Calf Raise:4|dc:Dumbbell Calf Raise:1|mc:Machine Calf Raise:2:ปกติ:รองไหล่')
group('เหยียดสะโพก',9,[],1,'สะโพก หลัง','cg:Cable Standing Hip Extension:3:ข้างเดียว')
group('งอลำตัว',11,[],1,'หลัง','abs:Crunch:4|cc:Cable Crunch:3')
group('กางไหล่แนวราบ',4,[1],1,'ไหล่','rf:Cable Reverse Fly:3')
group('พับสะโพก',8,[9],1,'หลัง สะโพก','hingeBW:Bodyweight Hip Hinge:4')
group('สควอต',7,[9],2,'เข่า หลัง สะโพก','splitBW:Bodyweight Split Squat:4')
group('ดึงแนวนอน',1,[4,5,12],2,'หลัง ไหล่ ศอก','invRow:Inverted Row:4')
group('ดันแนวนอน',0,[2,6],2,'ไหล่ ศอก','floorPush:Knee Push-up:4')
db.floorPush.region+=' เข่า'
muscles[1]='หลังส่วนบน'
muscles.push('ปีกหลัง','ไม่ระบุ')
for(const id of ['lat','np','ap','pull'])db[id].main=12
for(const id of ['cr','sr','dr','row'])db[id].other.push(12)
for(const id of ['dl','sumo','trap','rdl','drl','stiff'])db[id].other=db[id].other.filter(v=>v!==1&&v!==11)
// Taxonomy v2: conservative primary/co-primary and secondary bookkeeping.
const taxonomyVersion=2
const taxonomyNotes={}
for(const id of ['row','dr','cr','sr','invRow'])taxonomyNotes[id]='แนวศอก ระยะเคลื่อนไหวและการรองรับอาจเปลี่ยนการเน้นหลังส่วนบน/ปีกหลัง; ไม่ถือว่า row ทุกแบบให้ผลเท่ากัน'
for(const id of ['lat','np','ap','pull']){db[id].other.push(4);taxonomyNotes[id]='ปีกหลังเป็นกลุ่มหลัก; ไหล่หลังและหน้าแขนอาจร่วมตามเทคนิค ข้อมูลการทำงานของกล้ามไม่ยืนยันการโตระยะยาว'}
for(const id of ['sq','high','fs','ss','gs','air','splitBW','lp','hack'])taxonomyNotes[id]='หน้าขาเป็นหลักในทะเบียนแบบอนุรักษ์; ก้นอาจเป็นหลักร่วมตามความลึกและเทคนิค ไม่สรุปว่าก้นได้รับเพียงครึ่งเซตจริง'
for(const id of ['dl','sumo','trap'])taxonomyNotes[id]='การยกจากพื้นใช้หลายกลุ่ม; ก้นเป็นหลักในการนับแบบง่าย สัดส่วนหน้าขา/หลังขา/กล้ามพยุงขึ้นกับ variant และเทคนิค ไม่เทียบการกระตุ้นข้าม variant'
for(const id of ['rdl','drl','stiff'])taxonomyNotes[id]='ก้นและหลังขาเป็นกลุ่มหลักร่วมโดยประมาณ; ไม่เทียบเท่าท่างอเข่า ไม่รวมกล้ามพยุงเป็นเซตตรง'
for(const id of ['ohp','dp','mp'])taxonomyNotes[id]='ไหล่หน้าหลัก; ไหล่ข้างมีส่วนร่วมและอาจเด่นต่างกันตามแนวแรง/เทคนิค ไม่ถือค่ารองเป็นปริมาณกระตุ้นจริง'
for(const id of ['side','cs','ms'])taxonomyNotes[id]='ไหล่ข้างหลักในการนับ; การกระตุ้นขึ้นกับแนวแรงและ ROM ไม่รับรองว่าเครื่อง/ดัมเบล/เคเบิลเทียบเท่า'
for(const id of ['inc','incl','im','bench','dbp','press','push','floorPush'])taxonomyNotes[id]='กลุ่มอกเป็นหลักในทะเบียน; ไหล่หน้าและไตรเซปส์ร่วมตามแนวแรงและมุม'
db.cg.other.push(8);taxonomyNotes.cg='เน้นกลุ่มก้น; หลังขาอาจร่วมตามตำแหน่งเข่า/แนวแรง ไม่พิสูจน์ความเทียบเท่ากับ RDL หรือท่าอื่น'
for(const id of ['calf','dc','mc'])taxonomyNotes[id]='ไม่แยก gastrocnemius และ soleus; มุมเข่าเปลี่ยนการเน้น'
for(const [id,d] of Object.entries(db)){
 d.primary=[d.main,...(['rdl','drl','stiff'].includes(id)?[9]:[])]
 d.other=[...new Set(d.other)].filter(m=>!d.primary.includes(m))
 d.taxonomyVersion=taxonomyVersion;d.taxonomyNote=taxonomyNotes[id]??'จัดกลุ่มตามรูปแบบท่าโดยประมาณ ไม่ใช้การนับเซตแทนผลการกระตุ้นหรือการประเมินทางคลินิก'
}
// Last-resort pattern alternatives never inherit a load or count as the original lift.
const alternatives={
 sq:['lp','hack','air','splitBW','ce'],high:['lp','hack','air','splitBW'],fs:['lp','air','splitBW'],gs:['sq','lp','air','splitBW','ce'],
 lp:['sq','gs','air','splitBW','ce'],ext:['air','splitBW'],bench:['im','push','floorPush'],im:['bench','dbp','press','push','floorPush'],
 incl:['dbp','push','floorPush'],inc:['bench','push','floorPush'],ohp:['push','floorPush'],dp:['push','floorPush'],
 rdl:['trap','curl','hingeBW'],drl:['trap','curl','hingeBW'],dl:['trap','drl','curl','hingeBW'],
 curl:['slide','hingeBW'],lc:['slide','hingeBW'],cr:['invRow'],sr:['invRow'],lat:['ap','pull'],np:['ap','pull']
}
const keys=Object.keys(db),big=['sq','bench','dl'],clone=structuredClone
const defaults={goal:'เพิ่มกล้ามเนื้อ',level:'เริ่มต้น',focus:3,focusId:'side-delt',gear:['cr','im'],buffer:3,checks:[],hold:'',medicalReview:null,changes:{},factor:.5,scope:'all',formula:'Epley',minimumKg:20,injury:'',limit:'',avoid:[],excluded:[],fav:[],eq:[0,1,2,3,4],step:2.5,smallStep:0.5,limitPct:5,isoLimit:5,band:2,steps:{},fractional:true,style:'Straight Sets',rpe:8,rest:120,heavy:180,hard:6,daysOff:14,low:2,high:4,window:3,drop:10,recent:48,minimum:5,mild:2,accum:3,streak:2,base:5,setup:90,warmTime:105,setTime:45,repTime:4,dark:false,sound:false,vibrate:false,notify:false}
const splits={
 H:[[],['sq bench cr drl side calf'],['sq bench cr curl side tri','rdl im lat lp bi calf'],['sq bench cr curl side','rdl im lat ext bi','lp incl sr lc tri calf'],['bench cr dp lat tri','sq drl calf abs','im sr np side bi','rdl lp curl mc abs'],['bench dp im tri','cr lat rear bi','sq drl ext calf','incl sr np side tri','rdl lp curl abs calf']],
 P:[[],['sq bench dl cr bi'],['sq bench cr curl side','dl bench lat lp tri'],['sq bench cr curl abs','bench high lat side tri','dl ohp sr lp bi'],['bench cr ohp tri','sq rdl calf abs','bench lat inc bi','dl fs curl abs'],['sq cr ext abs','bench lat tri side','dl curl calf abs','ohp bench sr bi','high rdl np rear calf']]
}
const directLoad=id=>id!=='ap'&&db[id]?.eq!==4
const externalVolume=rows=>rows.reduce((v,s)=>v+(volume(s)),0)
function prescribe(id,c,p){
 const d=db[id],power=c.mode==='P'&&big.includes(id),heavy=power||d.stress===3,iso=d.stress===1
 let lo=power?3:heavy?5:iso?10:6,hi=power?5:heavy?8:iso?15:10
 let n=power&&c.days>1?3:2,rest=heavy?p.heavy:iso?Math.min(90,p.rest):p.rest,w=heavy?2:iso?0:1
 let rpe=p.level==='เริ่มต้น'?Math.min(p.rpe,8):p.rpe,top=directLoad(id)&&p.style!=='Straight Sets'&&!iso
 if((c.kind==='ประคอง'||p.goal==='รักษาระดับ')&&n>2)n=2
 if(c.ease!=='ปกติ'){n=Math.max(1,n-1);rpe=Math.max(5,rpe-(c.ease==='กลับมาฝึก'?2:1));top=false}
 return {id,n,w,lo,hi,rpe:Math.min(rpe,c.ease!=='ปกติ'?7:heavy?8:9),rest,kg:'',top:top&&n>1}
}
const count=xs=>xs.reduce((a,x)=>a+x.n,0)
let clockPrefs=defaults
// Legacy index order is frozen; unknown taxonomy is not a selectable focus.
const muscleIds=Object.freeze(['chest','upper-back','front-delt','side-delt','rear-delt','biceps','triceps','quadriceps','hamstrings','glutes','calves','core','lats'])
const focusIndex=p=>Number.isInteger(p?.focus)&&p.focus>=0&&p.focus<13?p.focus:13
const focusName=i=>i===13?'ไม่เน้น':muscles[i]
const directFor=(id,i)=>!!db[id]&&i>=0&&i<13&&(db[id].primary??[db[id].main]).includes(i)
const priorityStatus=(a,t)=>!t?'NOT_APPLICABLE':a>=t?'MET':a?'PARTIAL':'UNMET'
function priorityReport(plan,p,start=0,n=plan.c.days){
 const spec=plan.focusSpec,idx=muscleIds.indexOf(spec?.id),f=idx<0?13:idx
 const nDays=Math.max(0,Math.min(plan.c.days,n)),rows=coverage(planned(upcoming(plan,start,nDays)),p)
 const m=f===13?{d:0,ind:0,weighted:0,freq:0}:rows[f]
 const ft=f===13?0:Math.min(2,nDays),dt=f===13||!nDays?0:nDays===1?1:4
 const reason=!spec?'legacy':f===13?'neutral':!nDays?'budget':spec.limited?'recovery_or_reduced':!keys.some(id=>!db[id].custom&&directFor(id,f)&&allowed(id,p))?'no_eligible_direct':m.freq<ft||m.d<dt?'bounded_search_or_manual_edit':'met'
 return {...m,id:spec?.id??null,f,ft,dt,n:nDays,frequencyStatus:priorityStatus(m.freq,ft),volumeStatus:priorityStatus(m.d,dt),hardValidity:validPlan(plan,p)?'VALID':'INVALID',reason}
}
function prioritize(plan,p){
 const {days,c}=plan,f=focusIndex(p)
 const limited=c.kind==='ประคอง'||c.ease!=='ปกติ'||p.goal==='รักษาระดับ'||c.cap<45||p.priorityBlocked===true||medicalGate(p)||assess(p.checks||[],p.hold)[0]>=2
 plan.focusSpec={id:muscleIds[f]??'none',rule:2,limited,baseline:count(days.flatMap(d=>d.xs)),policy:'reallocate-only',taxonomyVersion}
 if(f===13||limited)return
 const candidates=keys.filter(id=>!db[id].custom&&directFor(id,f)&&allowed(id,p))
 .sort((a,b)=>db[a].stress-db[b].stress||Number(p.fav.includes(b))-Number(p.fav.includes(a))||a.localeCompare(b,'en'))
 const ds=d=>d.xs.reduce((v,x)=>v+(directFor(x.id,f)?x.n:0),0)
 // Preserve all existing exercises and protect exposure; reallocate only sets.
 // Donor selection explores several deterministic orderings, never cuts warm-ups/rest.
 for(let round=0;round<10;round++){
  const scores=days.map(ds),goal=c.days===1?days.length:Math.min(2,days.length)
  const have=scores.filter(Boolean).length,total=scores.reduce((a,b)=>a+b,0)
  if(have>=goal&&(c.days===1||total>=4))break
  let best
  for(let i=0;i<days.length;i++){
   const d=days[i],current=scores[i]
   if(have<goal&&current||!d.xs.length||current>=3)continue
   const existing=d.xs.filter(x=>directFor(x.id,f)&&x.n<3).map(x=>x.id)
   const options=[...new Set([...existing,...candidates.filter(id=>!d.xs.some(x=>x.id===id))])]
   for(const id of options){
    const old=d.xs.find(x=>x.id===id)
    // Do not insert additional high-stress compounds or increase their effort.
    if(!old&&db[id].stress>=3)continue
    for(const n of [2,1]){
     if(old&&old.n+n>3||c.days===1&&n>1||c.days>1&&n>Math.max(1,4-total))continue
     if(old&&db[id].stress>=3)continue
     for(let order=0;order<3;order++){
      const xs=clone(d.xs),notes=[],limit=count(xs);let pen=0
      const t=xs.find(x=>x.id===id)
      if(t)t.n+=n
      else xs.push({...prescribe(id,c,p),n,top:false,slot:i+'-focus-'+id,priority:'secondary'})
      let steps=0
      while((count(xs)>limit||minutes(xs,p)>c.cap)&&steps++<8){
       const donors=xs.filter(x=>x.id!==id&&!directFor(x.id,f)&&x.n>1)
       const cost=x=> (x.priority==='essential'?18:x.priority==='secondary'?4:0)+(big.includes(x.id)?25:0)+(p.fav.includes(x.id)?15:0)+db[x.id].stress*3+(x.n===2?2:0)
       donors.sort((a,b)=>order===1?db[b.id].stress-db[a.id].stress||cost(a)-cost(b):order===2?b.rest-a.rest||cost(a)-cost(b):cost(a)-cost(b))
       const x=donors[0];if(!x)break
       pen+=cost(x);x.n--;if(x.n===1)x.top=false
       notes.push('ลด '+db[x.id].name+' เหลือ '+x.n+' เซต')
      }
      if(count(xs)>limit||minutes(xs,p)>c.cap)continue
      const lower=[7,8,9,10].includes(f)
      const mismatch=c.kind==='ปกติ'&&c.days>=4&&!d.xs.some(x=>lower?[7,8,9,10].includes(db[x.id].main):![7,8,9,10,11].includes(db[x.id].main))
      const near=days.some((_,j)=>scores[j]&&[1,days.length-1].includes(Math.abs(i-j)))
      const score=(current?0:500)+n*70-pen-Number(mismatch)*20-Number(near)*5-db[id].stress*12+(old?12:0)
      if(!best||score>best.score)best={i,xs,notes,score,id,n}
     }
    }
   }
  }
  if(!best)break
  days[best.i].xs=best.xs
  days[best.i].miss.push(...best.notes,'จัดสรร '+db[best.id].name+' เพิ่ม '+best.n+' เซตเพื่อเน้น'+muscles[f]+' โดยไม่เพิ่มเซตรวม')
 }
}
function generate(c,p){
 const len=c.kind==='ปกติ'?c.days:Math.min(c.days,3)
 const plan={version:1,template:[c.mode,c.days,c.cap,c.kind,c.ease].join('-'),name:c.mode==='H'?'Hypertrophy + Strength':'Powerbuilding',c:clone(c),days:(c.mode==='P'&&len===1?['sq bench cr drl','bench dl cr gs','dl im cr gs']:splits[c.mode][len]).map((line,i)=>{
  const names=len===4?['Upper A','Lower A','Upper B','Lower B']:len===5?(c.mode==='P'?['Squat','Bench','Deadlift','Upper','Lower']:['Push','Pull','Legs','Upper','Lower']):['Full Body A','Full Body B','Full Body C']
  if(c.mode==='P'&&len===5&&i===3)line='bench ohp sr bi'
  if(len===2)line=i?(c.mode==='H'?'rdl im lat rear bi calf':'dl bench lat rear tri'):(c.mode==='H'?'sq im cr side drl':'sq bench cr side drl')
  if(len===1&&c.mode==='H')line='gs im cr drl side rear'
  const used=[],miss=[],source=new Map()
  for(const a of line.split(' ')){
   let id=allowed(a,p)?a:choices(a,c,p).find(b=>tier(a,b,c)<3&&!used.includes(b))
   if(a==='cr'&&len===2&&id==='dr'&&used.length){
    const fitsRow=k=>minutes([used[0],k].map(t=>({...prescribe(t,c,p),n:1,top:false})),p)<=c.cap
    if(!fitsRow(id))id=['sr','row'].find(k=>allowed(k,p)&&!used.includes(k)&&fitsRow(k))||id
   }
   if(!id)id=(alternatives[a]||[]).find(k=>allowed(k,p)&&!used.includes(k))
   if(!id&&['bench','incl','inc'].includes(a)&&allowed('im',p))id='im'
   const reason=restrictions(a,p).join(' • ')
   if(!id||used.includes(id)){
    const detail=id?'มี '+db[id].name+' ในวันนี้แล้ว':'ไม่มีท่าทดแทนที่ตรงเงื่อนไข'
    miss.push('เว้น '+db[a].name+' — '+[reason,detail].filter(Boolean).join(' • '))
   }else{
    used.push(id)
    source.set(id,{a,reason})
   }
  }
  const pullSlot=len===2?(i?'lat':'cr'):null
  const pullId=used.find(id=>source.get(id).a===pullSlot)
  const canFit=id=>minutes([{...prescribe(id,c,p),n:1,top:false}],p)<=c.cap
  if(!used.some(canFit)){
   const id=['sq','gs','lp','air','ss','sr','trap','push','dr','row','lat','ce','ez','abs','hingeBW'].find(k=>allowed(k,p)&&canFit(k))
   if(id){used.splice(0,used.length,id);miss.push('เลือก '+db[id].name+' เสริมให้วันนี้ • ไม่ครบตามเป้าหมายเดิม')}
  }
  // Keep first compound, then protected pull and other compounds before accessories.
  const main=used.find(id=>db[id].stress>1||id==='hingeBW')
  const rank=id=>!canFit(id)?6:id===main?0:id===pullId?1:db[id].stress>1||id==='hingeBW'?2:p.fav.includes(id)?4:5
  used.sort((a,b)=>rank(a)-rank(b))
  let xs=used.map((id,j)=>({...prescribe(id,c,p),slot:i+'-'+j,priority:j<3?'essential':j===3?'secondary':'optional'}))
  if(c.cap<=30)xs.forEach(x=>{x.n=1;x.top=false})
  if(len===1)xs.forEach((x,j)=>{if(j>0||c.cap<45){x.n=1;x.top=false}})
  const reduced=c.kind==='ประคอง'||p.goal==='รักษาระดับ'
  if(reduced)xs=xs.slice(0,3)
  if(c.ease!=='ปกติ')xs=xs.slice(0,4)
  if(c.mode==='P'&&xs[1]?.id===pullId&&xs[2]?.id==='bench'){
   const ordered=[xs[0],xs[2],xs[1]]
   if(minutes(ordered.map(x=>({...x,n:1,top:false})),p)<=c.cap)xs.splice(0,3,...ordered)
  }
  const original=new Map(xs.map(x=>[x.id,x.n]))
  const pair=pullId&&main&&main!==pullId?xs.filter(x=>[main,pullId].includes(x.id)).map(x=>({...x,n:1,top:false})):[]
  fit(xs,c.cap,p)
  if(xs.some(x=>x.id==='ss'||x.id==='trap'))miss.push('ตรวจชนิดบาร์พิเศษให้ตรงกับชื่อท่าก่อนฝึก')
  if(xs.some(x=>x.id==='invRow'||x.id==='pull'))miss.push('ตรวจบาร์ก่อนฝึก • Inverted Row ต้องมีบาร์แนวนอนที่มั่นคง และ Pull-up ต้องมีบาร์ดึงข้อ หากไม่มีให้เลือกงดท่านั้น')
  if(pullSlot&&!xs.some(x=>x.id===pullId)){
   const label=i?'Pulldown':'Row'
   miss.push('ยังขาด '+label+(pair.length===2?' • ท่าหลักและท่าดึงอย่างละ 1 เซตใช้ประมาณ '+minutes(pair,p)+' นาที':' • ตรวจอุปกรณ์และท่าที่งด'))
  }
  if(pullId&&xs.some(x=>x.id===pullId)&&['pull','ap'].includes(pullId))miss.push('ฝึกดึงแนวตั้งแทน • ยังไม่ได้ฝึก Pulldown โดยตรง')
  if(c.mode==='P'&&line.split(' ').some(k=>big.includes(k)&&!xs.some(x=>x.id===k)))miss.push('แผนดัดแปลง • ฝึกท่าหลัก Powerbuilding ได้ไม่ครบตามวันนี้')
  if(!xs.length)miss.push('จัดวันนี้ไม่ได้ภายใต้เวลาและอุปกรณ์ที่เลือก โปรดเพิ่มเวลาหรือเปลี่ยนแผน')

  for(const [id,{a,reason}] of source){
   const x=xs.find(t=>t.id===id)
   const cap='เพื่อให้รวมวอร์มอัปและพักแล้วไม่เกิน '+c.cap+' นาที'
   if(!x){
    const why=original.has(id)?cap:reduced?(c.kind==='ประคอง'?'แผนประคอง':'เป้าหมายรักษาระดับ')+' เลือกไว้ 3 ท่า':'แผน'+c.ease+' เลือกไม่เกิน 4 ท่า'
    miss.push('เว้น '+db[a].name+' — '+(id===a?why:reason+' • เว้นท่าแทน '+db[id].name+' '+why))
    continue
   }
   if(id!==a)miss.push('เปลี่ยน '+db[a].name+' → '+db[id].name+' — '+reason)
   if(original.get(id)>x.n)miss.push('ลด '+db[id].name+' จาก '+original.get(id)+' เหลือ '+x.n+' เซต — '+cap)
  }
  const balanced=[ [0,2,6],[1,12],[7,8,9] ].every(area=>xs.some(x=>area.includes(db[x.id].main)))
  if(len<=3&&!balanced)miss.push('วันนี้ฝึกไม่ครบทั้งดัน ดึง และขา • ตรวจท่าที่เว้นก่อนใช้แผน')
  return {reasonVersion:1,name:xs.length<2?'ชุด '+('ABCDE'[i])+' • '+(db[xs[0]?.id]?.name??'จัดไม่ได้'):len<=3&&!balanced?'ชุดย่อ '+('ABC'[i]):len===1&&c.mode==='P'?'Full Body '+('ABC'[i])+' • '+(db[xs[0]?.id]?.name??'—'):names[i],xs,miss}
 })}
 prioritize(plan,p)
 for(const {xs} of plan.days){
  if(c.cap===60&&c.extraRest){
   for(let x of xs.filter(x=>x.n>1&&db[x.id].stress>1)){
    const old=x.rest
    x.rest=Math.min(600,old+60)
    if(minutes(xs,p)>60)x.rest=old
   }
  }
 }
 return plan
}
function target(x,j){return {lo:x.lo+(x.top&&j>0?2:0),hi:x.hi+(x.top&&j>0?2:0),rpe:x.rpe-(x.top&&j>0?.5:0)}}
function blank(x,warm=false,j=0){return {warm,kg:'',reps:'',rpe:'',rir:'',done:false,rest:0,...{aim:target(x,j)}}}
function live(x){if(!directLoad(x.id))x={...x,top:false};return {...clone(x),goalSets:x.n,skip:false,note:'',sets:Array.from({length:x.w+x.n},(_,j)=>blank(x,j<x.w,Math.max(0,j-x.w)))}}
const working=x=>x.sets.filter(s=>s.done&&!s.warm&&(!s.outcome||s.outcome==='completed'))
const recorded=logs=>logs.flatMap(l=>l.xs.flatMap(x=>working(x).map(s=>({...s,id:x.id,time:l.time}))))
function coverage(rows,p){
 return muscles.map((name,i)=>{
  const direct=id=>i===13?db[id]?.main===13:directFor(id,i)
  let a=rows.filter(r=>direct(r.id)),b=rows.filter(r=>i<13&&!direct(r.id)&&db[r.id]?.other.includes(i))
  return {name,d:a.length,weighted:a.length+b.length*(p.factor??.5),ind:b.length,hard:a.filter(r=>effortKnown(r)&&r.rpe>=p.hard).length,freq:new Set(a.map(r=>r.time>1000000?dayKey(r.time):r.time)).size}
 })
}
function planned(days){return days.flatMap((d,i)=>d.xs.flatMap(x=>Array.from({length:x.n},()=>({id:x.id,time:i}))))}
const epley=s=>(!s.id||directLoad(s.id))&&s.left==null&&s.implements!==2?(estimate('Epley',s.kg,s.reps)||0):0
function prior(logs,id,limit=Infinity){
 const found=[]
 for(let i=logs.length-1;i>=0&&found.length<limit;i--){
  const l=logs[i]
  for(let j=l.xs.length-1;j>=0&&found.length<limit;j--){
   const x=l.xs[j]
   if(x.id===id&&working(x).length)found.push({...x,time:l.time})
  }
 }
 return found.reverse()
}
const fields=['ความล้า','ปวดกล้ามเนื้อ','ปวดข้อ / เจ็บผิดปกติ','คุณภาพการนอน','ความพร้อม','แรงตก','แรงจูงใจ','การฟื้นตัว','Session RPE']
// Count each prescribed slot once. Extra sets cannot compensate for a missed movement.
function adherence(logs){
 let sets=0,done=0,moves=0,full=0,legacy=false
 for(const l of logs)for(const x of l.xs){
  if(x.goalSets===undefined)legacy=true
  let n=x.goalSets??x.n
  if(!n)continue
  let completed=working(x).length
  sets+=n;done+=Math.min(n,completed);moves++;if(completed>=n)full++
 }
 return {sets,done,moves,full,legacy}
}
function upcoming(plan,start=0,n=plan.c.days){
 return Array.from({length:n},(_,i)=>plan.days[(start+i)%plan.days.length])
}
function joint(l){return Math.max(l?.peakPain||0,l?.pre?.[2]||0,l?.post?.[2]||0)}
function unresolved(logs,p){
 return logs.findLast(l=>joint(l)>1&&(!l.review||l.review.score!==1||l.review.peak<joint(l)))
}
function increment(id,p){
 let iso=db[id].stress===1
 return {step:p.steps?.[id]??(iso?p.smallStep:p.step),limit:iso?p.isoLimit:p.limitPct}
}
function backoff(load,id,p){
 if(!directLoad(id))return null
 let {step}=increment(id,p)
 // Increment means the smallest available change relative to the top set.
 let diff=Math.max(1,Math.round(load*p.drop/100/step))*step
 return diff>=load||diff/load*100>p.drop+5?null:+(load-diff).toFixed(3)
}
