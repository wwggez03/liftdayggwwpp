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
group('งอลำตัว',11,[],1,'หลัง','abs:Crunch:4|cc:Cable Crunch:3')
const keys=Object.keys(db),big=['sq','bench','dl'],clone=structuredClone
const defaults={goal:'เพิ่มกล้ามเนื้อ',level:'เริ่มต้น',focus:0,injury:'',limit:'',avoid:[],excluded:[],fav:[],eq:[0,1,2,3,4,5],step:2.5,smallStep:0.5,limitPct:10,isoLimit:5,band:2,steps:{},fractional:true,style:'Straight Sets',rpe:8,rest:120,heavy:180,hard:7,daysOff:14,low:2,high:4,window:3,drop:10,recent:48,minimum:5,mild:2,accum:3,streak:2,base:5,setup:90,warmTime:105,setTime:45,repTime:4,dark:false,sound:true,vibrate:false,notify:false}
function allowed(id,p){let d=db[id];return p.eq.includes(d.eq)&&!p.excluded.includes(id)&&!p.avoid.some(a=>d.region.includes(a))}
function tier(a,b,c){
 const x=db[a],y=db[b]
 if(a===b)return 0
 if(x.main===y.main){
  if((x.eq===4)!==(y.eq===4))return 3
  if(x.pattern==='สควอต'&&y.pattern===x.pattern&&(!['sq','high'].includes(a)||!['sq','high'].includes(b)))return 2
  if(a==='ap'||b==='ap')return 2
  if(x.pattern!==y.pattern)return [x.pattern,y.pattern].includes('เหยียดเข่า')||[x.pattern,y.pattern].includes('ดึงแนวตั้ง')?3:2
  if(c.mode==='P'&&(big.includes(a)||big.includes(b)))return 2
  return x.rom===y.rom&&x.stable===y.stable&&x.eq===y.eq?1:2
 }
 return (x.pattern==='พับสะโพก'&&y.pattern==='ยกจากพื้น'||y.pattern==='พับสะโพก'&&x.pattern==='ยกจากพื้น')?3:0
}
function choices(a,c,p){
 function rank(b){let y=db[b];return tier(a,b,c)*100+(y.eq!==db[a].eq)*4+y.stress+Math.abs(y.other.length-db[a].other.length)-p.fav.includes(b)*10}
 return keys.filter(b=>allowed(b,p)&&tier(a,b,c)).sort((b,d)=>rank(b)-rank(d))
}
const splits={
 H:[[],['sq bench cr drl side calf'],['sq bench cr curl side tri','rdl im lat lp bi calf'],['sq bench cr curl side','rdl im lat ext bi','lp incl sr lc tri calf'],['bench cr dp lat tri','sq drl calf abs','im sr np side bi','rdl lp curl mc abs'],['bench dp im tri','cr lat rear bi','sq drl ext calf','incl sr np side tri','rdl lp curl abs calf']],
 P:[[],['sq bench dl cr bi'],['sq bench cr curl side','dl bench lat lp tri'],['sq bench cr curl abs','bench high lat side tri','dl ohp sr lp bi'],['bench cr ohp tri','sq rdl calf abs','bench lat inc bi','dl fs curl abs'],['sq cr ext abs','bench lat tri side','dl curl calf abs','ohp bench sr bi','high rdl np rear calf']]
}
const directLoad=id=>id!=='ap'&&db[id]?.eq!==4
const externalVolume=rows=>rows.reduce((v,s)=>v+(s.id==='ap'?0:s.kg*s.reps),0)
function prescribe(id,c,p){
 const d=db[id],power=c.mode==='P'&&big.includes(id),heavy=power||d.stress===3,iso=d.stress===1
 let lo=power?3:heavy?5:iso?10:6,hi=power?5:heavy?8:iso?15:10
 let n=power&&c.days>1?3:2,rest=heavy?p.heavy:iso?Math.min(90,p.rest):p.rest,w=heavy?2:iso?0:1
 let rpe=p.level==='เริ่มต้น'?Math.min(p.rpe,8):p.rpe,top=directLoad(id)&&p.style!=='Straight Sets'&&!iso
 if((c.kind==='ประคอง'||p.goal==='รักษาระดับ')&&n>2)n=2
 if(c.ease!=='ปกติ'){n=Math.max(1,n-1);rpe=Math.max(5,rpe-(c.ease==='กลับมาฝึก'?2:1));top=false}
 return {id,n,w,lo,hi,rpe,rest,kg:'',top:top&&n>1}
}
const count=xs=>xs.reduce((a,x)=>a+x.n,0)
let clockPrefs=defaults
function minutes(xs,p=clockPrefs){
 return Math.ceil((p.base*60+xs.reduce((s,x)=>s+p.setup+x.w*p.warmTime+Math.max(p.setTime,x.hi*p.repTime)+(x.n-1)*(Math.max(p.setTime,(x.hi+(x.top?2:0))*p.repTime)+x.rest),0))/60)
}
function fit(xs,cap,p=clockPrefs){
 while(minutes(xs,p)>cap&&xs.length){
  const x=xs.at(-1)
  if(xs.length>3)xs.pop()
  else if(xs.some(x=>x.n>1)){const e=xs.findLast(x=>x.n>1);e.n--;if(e.n<2)e.top=false}
  else xs.pop()
 }
 return xs
}
function generate(c,p){
 const len=c.kind==='ปกติ'?c.days:Math.min(c.days,3)
 return {name:c.mode==='H'?'Hypertrophy + Strength':'Powerbuilding',c:clone(c),days:splits[c.mode][len].map((line,i)=>{
  const names=len===4?['Upper A','Lower A','Upper B','Lower B']:len===5?(c.mode==='P'?['Squat','Bench','Deadlift','Upper','Lower']:['Push','Pull','Legs','Upper','Lower']):['Full Body A','Full Body B','Full Body C']
  const used=[],miss=[]
  for(const a of line.split(' ')){
   let id=allowed(a,p)?a:choices(a,c,p).find(b=>tier(a,b,c)<3&&!used.includes(b))
   if(id&&!used.includes(id))used.push(id);else miss.push(db[a].name)
  }
  // Keep the main movements first. Prioritize the requested focus among accessories.
  const lead=used.splice(0,3)
  used.sort((a,b)=>(db[b].main===p.focus)-(db[a].main===p.focus)||p.fav.includes(b)-p.fav.includes(a))
  used.unshift(...lead)
  let xs=used.map(id=>prescribe(id,c,p))
  if(c.kind==='ประคอง'||p.goal==='รักษาระดับ')xs=xs.slice(0,3)
  if(c.ease!=='ปกติ')xs=xs.slice(0,4)
  fit(xs,c.cap,p)
  if(c.cap===60&&c.extraRest){
   for(let x of xs.filter(x=>x.n>1&&db[x.id].stress>1)){
    const old=x.rest
    x.rest=Math.min(600,old+60)
    if(minutes(xs,p)>60)x.rest=old
   }
  }
  return {name:names[i],xs,miss}
 })}
}
function target(x,j){return {lo:x.lo+(x.top&&j>0?2:0),hi:x.hi+(x.top&&j>0?2:0),rpe:x.rpe-(x.top&&j>0?.5:0)}}
function blank(x,warm=false,j=0){return {warm,kg:'',reps:'',rpe:'',rir:'',done:false,rest:0,...{aim:target(x,j)}}}
function live(x){if(!directLoad(x.id))x={...x,top:false};return {...clone(x),goalSets:x.n,skip:false,note:'',sets:Array.from({length:x.w+x.n},(_,j)=>blank(x,j<x.w,Math.max(0,j-x.w)))}}
const working=x=>x.sets.filter(s=>s.done&&!s.warm)
const recorded=logs=>logs.flatMap(l=>l.xs.flatMap(x=>working(x).map(s=>({...s,id:x.id,time:l.time}))))
function coverage(rows,p){
 return muscles.map((name,i)=>{
  const direct=id=>db[id].main===i||(i===9&&['rdl','drl','stiff'].includes(id))
  let a=rows.filter(r=>direct(r.id)),b=rows.filter(r=>!direct(r.id)&&db[r.id].other.includes(i))
  return {name,d:a.length,weighted:a.length+b.length*.5,ind:b.length,hard:a.filter(r=>r.rpe!==''&&r.rpe>=p.hard).length,freq:new Set(a.map(r=>r.time)).size}
 })
}
function planned(days){return days.flatMap((d,i)=>d.xs.flatMap(x=>Array.from({length:x.n},()=>({id:x.id,time:i}))))}
const epley=s=>directLoad(s.id)&&s.kg>0&&s.reps<=10?(s.reps===1?s.kg:s.kg*(1+s.reps/30)):0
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
 return logs.findLast(l=>joint(l)>=p.high&&(!l.review||l.review.score!==1||l.review.peak<joint(l)))
}
function recovery(logs,p){
 if(unresolved(logs,p))return [4,'มีบันทึกปวดข้อรุนแรงที่ยังไม่ได้ประเมินซ้ำ หยุดท่าที่เกี่ยวข้องและปรึกษาผู้เชี่ยวชาญก่อนกลับไปฝึกท่านั้น']
 const win=logs.slice(-p.window)
 const rs=win.map(l=>fields.map((_,i)=>i===2?joint(l):l.post[i]||l.pre[i]||0))
 const flags=rs.map(r=>r.filter((v,i)=>v&&(i===8?v>=p.high*2:[0,1,2,5].includes(i)?v>=p.high:v<=p.low)).length)
 const enough=r=>r[2]>0&&r.slice(0,8).filter(Boolean).length>=p.minimum
 if(win.length===p.window&&rs.every(r=>r[5]>=p.high)&&flags.every(v=>v>=p.mild))return [4,'แรงตกต่อเนื่องร่วมกับสัญญาณอื่น ควรพักและหาสาเหตุร่วมกับผู้เชี่ยวชาญหากยังไม่ดีขึ้น']
 const lastComplete=rs.findLastIndex(enough)
 const recent=flags.slice(0,Math.max(lastComplete+1,0)).slice(-p.streak)
 if((recent.length===p.streak&&recent.every(v=>v>=p.accum))||(flags.length>=p.streak&&flags.slice(-p.streak).every(v=>v>=p.accum)))return [3,'มีสัญญาณสะสมหลายด้าน เพิ่มวันพักหรือลดภาระ และบันทึกความพร้อมให้ครบก่อนเพิ่มโหลด']
 if(flags.at(-1)>=p.mild||rs.at(-1)?.[2]>1)return [2,'ตรวจอาการเจ็บและความล้า ชะลอการเพิ่มภาระ งดท่าที่เจ็บ และประเมินซ้ำ']
 if(win.length<p.window||!rs.every(enough))return [0,'บันทึกอย่างน้อย '+p.minimum+' ด้าน รวมปวดข้อ ให้ครบ '+p.window+' ครั้งล่าสุด ระหว่างนี้ยังไม่เสนอเพิ่มภาระ']
 if(win.at(-1).time&&Date.now()-win.at(-1).time>=p.daysOff*86400000)return [0,'การประเมินเดิมนานเกินไป บันทึกความพร้อมใหม่ก่อนเพิ่มภาระ']
 return [1,'ไม่พบสัญญาณหลายด้านร่วมกันจากข้อมูลล่าสุด ตรวจความพร้อมอีกครั้งก่อนฝึก']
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
function patternTrend(x,hist,p){
 if(!directLoad(x.id)||hist.length<p.window)return ''
 let recent=hist.slice(-p.window)
 if(recent.some((h,i)=>h.top!==x.top||h.lo!==x.lo||h.hi!==x.hi||h.skip||working(h).length!==h.n||h.n!==x.n||working(h).some(s=>s.rpe==='')||(i&&h.time-recent[i-1].time>=p.daysOff*86400000)))return ''
 let best=recent.map(h=>working(h).reduce((a,b)=>epley(b)>epley(a)?b:a))
 if(best.some(s=>!epley(s)))return ''
 let vs=best.map(epley),delta=(vs.at(-1)/vs[0]-1)*100
 if(delta < -p.band&&vs.every((v,i)=>!i||v<=vs[i-1]))return 'down'
 if((Math.max(...vs)/Math.min(...vs)-1)*100<=p.band&&best.at(-1).rpe>=best[0].rpe&&best.at(-1).reps<=best[0].reps&&best.at(-1).kg<=best[0].kg)return 'flat'
 return ''
}
function advice(x,logs,p,c){
 const hist=prior(logs,x.id,p.window),last=hist.at(-1),[status,reason]=recovery(logs,p)
 if(status>=2)return [reason]
 if(!allowed(x.id,p))return ['ท่านี้ติดข้อจำกัด กรุณาเปลี่ยนท่าหรืองดฝึก']
 if(last&&Date.now()-last.time>=p.daysOff*86400000)return ['เว้นท่านี้นาน ลองแผนกลับมาฝึกและประเมินน้ำหนักใหม่']
 if(c.ease!=='ปกติ')return ['ช่วงลดภาระ ประเมินน้ำหนักใหม่ตาม RPE ที่ลดลง']
 if(!last)return ['ยังไม่มีประวัติ เลือกน้ำหนักที่คุมท่าได้ตาม RPE']
 let sets=working(last)
 if(last.skip||sets.length!==x.n||sets.length!==last.n||sets.some(s=>s.rpe==='')||last.top!==x.top||last.lo!==x.lo||last.hi!==x.hi)return ['เซตหรือ RPE ยังไม่ครบ หรือเปลี่ยนรูปแบบฝึก ประเมินซ้ำก่อนเพิ่ม']
 if(sets.some((s,j)=>s.reps<target(x,j).lo||s.rpe>target(x,j).rpe))return ['ต่ำกว่าช่วงครั้งหรือหนักเกินเป้า ตรวจเทคนิค ความล้า คงหรือลดน้ำหนัก']
 if(status!==1)return [reason]
 if(p.goal==='รักษาระดับ'||c.kind==='ประคอง')return ['เน้นรักษาระดับ คงโหลดและจำนวนครั้งที่คุมท่าได้']
 const trend=patternTrend(x,hist,p)
 if(trend==='down')return ['แรงประมาณลดลงต่อเนื่อง ตรวจเทคนิค การพักและการนอนก่อนเพิ่มโหลด']
 let load=sets[0].kg
 if(!load||db[x.id].eq===4||x.id==='ap')return ['ติดตามจำนวนครั้งและ RPE แยกตามท่า น้ำหนักตัวหรือแรงช่วยไม่ใช้กฎเพิ่มกิโลกรัมทั่วไป']
 if(x.top?sets.slice(1).some(s=>s.kg<=0||s.kg>=load):sets.some(s=>s.kg!==load))return ['ตรวจน้ำหนัก เซตตรงใช้โหลดคงที่ เซต Back-off ต้องเบากว่าเซตแรก']
 if(sets.every((s,j)=>s.reps>=target(x,j).hi||c.mode==='P'&&big.includes(x.id)&&s.rpe<=target(x,j).rpe-1)){
  let {step,limit}=increment(x.id,p),kg=+(load+step).toFixed(3),pct=step/load*100
  if(pct>limit+1e-8||kg>1500)return ['ขั้นถัดไป +'+step+' กก. ('+ +pct.toFixed(1)+'%) เกินเพดาน '+limit+'% คงน้ำหนัก ฝึกให้คุมท่าได้ หรือเลือกขั้นที่เล็กลงหากมีอุปกรณ์']
  const back=x.top?backoff(kg,x.id,p):null
  if(x.top&&!back)return ['ขั้นน้ำหนักไม่เหมาะกับเซตลดโหลด ปรับขั้นน้ำหนักตามอุปกรณ์ก่อน']
  return [(x.top?'เซตหลักและเซตลดโหลดผ่านเกณฑ์':c.mode==='P'?'ทำได้ถึงขอบบนหรือมีแรงเหลือตามเป้า':'ครบขอบบนทุกเซตใน RPE เป้า')+' ลอง '+kg+' กก. (+'+ +pct.toFixed(2)+'%)'+(x.top?' แล้วลดเหลือประมาณ '+back+' กก.':'') ,kg]
 }
 if(trend==='flat'&&x.n<15)return ['แรงประมาณแกว่งไม่เกิน '+p.band+'% ใน '+p.window+' ครั้งที่เทียบกันได้ ตรวจเทคนิคและการเพิ่มครั้งก่อนพิจารณาเพิ่ม 1 เซต',null,1]
 return ['คงน้ำหนักและเพิ่มครั้งในช่วงเป้าหมายเมื่อพร้อม']
}

