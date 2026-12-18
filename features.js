'use strict'
const scopeLogs=()=>S.p.scope==='all'?[...S.logs,...S.cardio]:S.logs
const numeric=(id,label,min,max,step=1,value='')=>'<label>'+label+'<input type="number" inputmode="decimal" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></label>'
const readN=id=>$('#'+id).value===''?null:$('#'+id).valueAsNumber
function activeSeconds(l){return Math.max(0,Math.floor(((l.pausedAt||Date.now())-l.time-(l.pausedMs||0))/1000))}
function pauseSession(){
 const l=act()
 if(l.pausedAt){l.pausedMs=(l.pausedMs||0)+Math.max(0,Date.now()-l.pausedAt);delete l.pausedAt}
 else l.pausedAt=Date.now()
 saveLive();render()
}
function controls(){
 return '<div class="quick">'+btn('เช็กความพร้อม','openCheck()','',6)+btn('เดิน / วิ่ง','cardioForm()','',12)+btn('1RM','openPage(10)','',23)+(act()?btn(act().pausedAt?'นับเวลาฝึกต่อ':'พักกิจกรรม','pauseSession()'):'')+'</div>'
}
function openCheck(){
 modal('ความพร้อมวันนี้',small('0 = ไม่มี • 10 = มากที่สุด | คุณภาพ 1 = ต่ำมาก • 5 = ดีมาก')+
 '<div class="form">'+[['fatigue','ความล้า'],['doms','ปวดกล้ามเนื้อ'],['stress','เครียด'],['pain','ปวดข้อ / เจ็บผิดปกติ'],['sleep','การนอน',1],['ready','พร้อมฝึก',1],['recovered','ฟื้นตัว',1]].map(([k,t,q])=>numeric(k,t,q?1:0,q?5:10)).join('')+'</div>'+
 '<label>บริเวณ ลักษณะ เวลาเริ่ม และเหตุที่หยุดฝึก<input id="symptom" maxlength="250"></label>'+
 '<label class="check"><input type="checkbox">ล้าจนทำกิจวัตรลำบาก</label>'+
 '<label class="check"><input type="checkbox" id="unsafe">บวม ทรุด หรือใช้งานผิดปกติ</label><label class="check"><input type="checkbox" id="urgent" onchange="if(this.checked)alert(assess([],\'stop\')[1])">เจ็บหน้าอก เป็นลม หรือหอบรุนแรงผิดปกติ</label>'+
 actions(btn('บันทึกผล','commitCheck()','primary')+btn('ปิด','dlg.close()'))+small('กรณีฉุกเฉินให้หยุดฝึกและโทร 1669'))
}
function commitCheck(){
 if(dlg.querySelector(':invalid'))return alert('ตรวจช่วงคะแนน')
 const p=S.p,r={id:uid(),time:Date.now(),note:$('#symptom').value,severe:dlg.querySelector('input[type=checkbox]').checked,emergency:$('#urgent').checked,unsafe:$('#unsafe').checked}
 for(const k of ['fatigue','doms','stress','pain','sleep','ready','recovered'])r[k]=readN(k)
 const last=S.logs.at(-1)
 r.decline=!!last&&last.time>(p.checks.at(-1)?.time||0)&&last.xs.some(x=>{
  const h=historyFor(x.id,S.logs)
  return h.at(-1)===x&&comparePerformance(h.at(-2),x)===-1
 })
 p.checks.push(r)
 const state=assess(p.checks)
 const hold=r.emergency?'stop':r.unsafe||r.pain>0?'pain':state[0]===4?'rest':state[0]===3?'reduce':''
 const priorities=['','reduce','rest','pain','stop']
 if(hold&&priorities.indexOf(hold)>=priorities.indexOf(p.hold)){p.hold=hold;p.since=r.time}
 if(p.hold){
  if(act()&&hold!=='reduce'){act().hurt=true;stopTimer()}
  const good=new Set(p.checks.filter(x=>x.time>p.since&&assess([x],null,x.time)[0]===1&&!x.unsafe).map(x=>dayKey(x.time)))
  if(!hold&&state[0]===1&&good.size>=2&&confirm('ประเมินแล้วว่าอาการคลี่คลายและกลับมาฝึกได้ ยืนยันเริ่มเบา ๆ ?'))p.hold=''
 }
 if(!save())return
 dlg.close();render();alert(assess(p.checks,p.hold)[1]+(p.hold?' • ต้องประเมินซ้ำอย่างน้อย 2 วันโดยไม่มีอาการและยืนยันก่อนปลดคำเตือน':''))
}
function cardioStep(){
 const r=S.c25kPlan
 modal('แผน C25K ของคุณ',small('กรอกช่วงฝึกจากแผนที่ใช้อยู่เอง • ระบบไม่กำหนดความเร็วหรือเลื่อนสัปดาห์อัตโนมัติ')+
 '<label>ชื่อช่วง / สัปดาห์<input id="stepName" maxlength="80" value="'+esc(r?.label??'')+'"></label>'+
 '<div class="form">'+numeric('stepRun','วิ่ง/รอบ (วินาที)',0,7200,1,r?.run??'')+numeric('stepWalk','เดิน/รอบ (วินาที)',0,7200,1,r?.walk??'')+numeric('stepRounds','จำนวนรอบ',1,100,1,r?.rounds??'')+numeric('stepMin','เวลารวม (นาที)',1,60,1,r?.min??'')+'</div>'+
 actions(btn('บันทึกช่วงนี้','saveCardioStep()','primary')+btn('กลับ','cardioForm()'))+small(statusNow()[1]))
}
function saveCardioStep(){
 const r={label:$('#stepName').value.trim(),run:readN('stepRun'),walk:readN('stepWalk'),rounds:readN('stepRounds'),min:readN('stepMin')}
 if(!validCardioStep(r)||r.min>S.plan.c.cap)return alert('ตรวจชื่อช่วง เวลา และจำนวนรอบให้เหมาะกับกรอบแผน')
 const old=S.c25kPlan
 const increase=old&&(r.run*r.rounds>old.run*old.rounds||r.run>old.run||r.min>old.min)
 if(increase&&(recovery(S.logs,S.p)[0]!==1||!S.cardio.some(a=>a.stepLabel===old.label&&a.complete)))return alert('ยังไม่มีผลครบช่วงเดิมและข้อมูลพร้อมฝึก • คงช่วงเดิมก่อน')
 if(increase&&!confirm('ยืนยันเปลี่ยนเป็นช่วงที่หนักขึ้นจากแผนของคุณ?'))return
 S.c25kPlan=r;if(!save()){S.c25kPlan=old;return}
 cardioForm()
}
function validCardioStep(r){
 return !!r&&typeof r.label==='string'&&r.label.length>0&&r.label.length<=80&&[r.run,r.walk,r.rounds,r.min].every(Number.isInteger)&&r.run>=0&&r.walk>=0&&r.run+r.walk>0&&r.rounds>=1&&r.rounds<=100&&r.min>=1&&r.min<=60&&(r.run+r.walk)*r.rounds<=r.min*60
}
function cardioForm(){
 const last=S.cardio.at(-1),step=S.c25kPlan
 modal('บันทึกคาร์ดิโอ',small('บันทึกสิ่งที่ทำแล้ว • ไม่เพิ่มเซตเวท • ใช้แผน C25K ของคุณเอง ทำช่วงเดิมซ้ำได้เมื่อยังไม่พร้อม')+actions(btn(step?'แก้ช่วง '+esc(step.label):'ตั้งช่วง C25K ของฉัน','cardioStep()')+(step?btn('ใช้ช่วงที่บันทึก','useCardioStep()'):''))+
 sel('กิจกรรม',last?.kind??'เดิน',['เดิน','วิ่ง','เดินสลับวิ่ง · C25K','จักรยาน','อื่น ๆ'],'toggleIntervals()','activity')+
 '<div class="form">'+numeric('mins','เวลารวม (นาที)',1,1440)+numeric('effort','Session RPE 0–10',0,10)+'</div><div class="form" id="intervals">'+numeric('run','วิ่ง / รอบ (วินาที)',0,7200,1,last?.run??'')+numeric('walk','เดิน / รอบ (วินาที)',0,7200,1,last?.walk??'')+numeric('rounds','รอบเต็ม',1,100,1,last?.rounds??'')+'</div>'+
 '<label>สัปดาห์ / วัน / บันทึก<input id="cnote" maxlength="250"></label><label class="check"><input type="checkbox" id="complete">ทำครบตามแผน</label>'+
 actions(btn('บันทึก','saveCardio()','primary'))+small(statusNow()[1]))
 toggleIntervals()
}
function useCardioStep(){
 const r=S.c25kPlan;if(!r)return
 $('#activity').value='เดินสลับวิ่ง · C25K';toggleIntervals()
 for(const [id,val] of [['mins',r.min],['run',r.run],['walk',r.walk],['rounds',r.rounds],['cnote',r.label]])$('#'+id).value=val
}
function toggleIntervals(){
 const section=$('#intervals')
 section.hidden=!$('#activity').value.includes('C25K')
 section.querySelectorAll('input').forEach(el=>el.disabled=section.hidden)
}
function saveCardio(){
 const a={id:uid(),time:Date.now(),min:readN('mins'),kind:$('#activity').value,rpe:readN('effort'),note:$('#cnote').value,complete:$('#complete').checked,run:readN('run'),walk:readN('walk'),rounds:readN('rounds')}
 if($('#intervals').hidden)a.run=a.walk=a.rounds=null
 if([a.run,a.walk,a.rounds].some(v=>v!==null)&&(!a.rounds||!(a.walk+a.run)))return alert('กรอกเวลาวิ่งหรือเดินและจำนวนรอบ หรือล้างทั้งสามช่อง')
 if(dlg.querySelector(':invalid')||!a.min||(a.run+a.walk)*a.rounds>a.min*60)return alert('ตรวจนาทีรวมและช่วงเดินวิ่ง')
 const b=budget([...S.logs,...S.cardio],S.plan.c)
 if(S.p.scope==='all'&&(b.minutes+a.min>S.plan.c.cap||!b.same&&!b.left)&&!confirm('เกินกรอบแผนรวม ยืนยันเก็บเวลาที่ทำจริง?'))return
 if(a.kind.includes('C25K')&&S.c25kPlan&&a.run===S.c25kPlan.run&&a.walk===S.c25kPlan.walk&&a.rounds===S.c25kPlan.rounds)a.stepLabel=S.c25kPlan.label
 S.cardio.push(a);if(save()){dlg.close();render();toast('บันทึกคาร์ดิโอแล้ว')}else S.cardio.pop()
}
let prCache
function allRecords(){
 if(prCache?.logs===S.logs&&prCache.size===S.logs.length&&prCache.edits===S.edits)return prCache.records
 const records=new Map()
 for(const l of S.logs)for(const x of l.xs)for(const raw of working(x)){
  const s={...raw,id:x.id}
  if(!directLoad(s.id)||s.left!=null||s.implements===2)continue
  const key=s.id+'|'+(s.convention||'legacy')
  const old=records.get(key)||{max:0,reps:0,estimate:0}
  records.set(key,{max:Math.max(old.max,s.kg),reps:s.kg>old.max?s.reps:s.kg===old.max?Math.max(old.reps,s.reps):old.reps,estimate:Math.max(old.estimate,epley(s))})
 }

 prCache={logs:S.logs,size:S.logs.length,edits:S.edits,records}
 return records
}
function summaryExtra(){
 const start=weekStart()+weekOffset*604800000,within=l=>l.time>=start&&l.time<start+604800000
 const logs=S.logs.filter(within),sets=attempts(logs),cardio=S.cardio.filter(within),done=recorded(logs),all=[...logs,...cardio]
 const records=allRecords()
 return card('สรุปสัปดาห์ที่เลือก',btn('คาร์ดิโอ','cardioForm()'))+
 small('รวม '+nDays(all)+' วัน • '+sum(all.map(a=>a.min))+' นาที • คาร์ดิโอ '+sum(cardio.map(a=>a.min))+' นาที')+
 small('ตามแผนที่เริ่ม '+adherence(logs).sets+' • ลอง '+sets.length+' • สำเร็จ '+done.length+' เซต • มี RPE '+done.filter(s=>s.rpe!=='').length+' เซต')+
 table(['กล้ามเนื้อ','ตรง','รอง','รวมโดยประมาณ','วันตรง'],coverage(done,S.p).map(m=>[m.name,m.d,m.ind,fmt(m.weighted),m.freq]))+
 small('รวม = ตรง + '+S.p.factor+' × รอง • ศูนย์คือยังไม่มีเซตที่จำแนกได้ ไม่ใช่หลักฐานว่าไม่ได้ใช้งาน')+
 cardio.map(a=>'<p>'+date(a.time)+' · '+esc(a.kind)+' '+a.min+' นาที • RPE '+(a.rpe??'—')+' • '+(a.complete?'ครบ':'บางส่วน')+small((a.run??'—')+' / '+(a.walk??'—')+' วินาที × '+(a.rounds??'—')+' • '+esc(a.note))+btn('ลบคาร์ดิโอ',"removeEntry('cardio',"+S.cardio.indexOf(a)+")",'link danger')+'</p>').join('')+
 '<details><summary>สถิติสูงสุดทุกสัปดาห์ • โหลดรวม</summary>'+table(['ท่า','กก.','ครั้งที่โหลดนี้','Epley v1'],[...records].map(([k,v])=>[db[k.split('|')[0]].name+(k.endsWith('legacy')?' (เดิม)':''),v.max,v.reps,v.estimate?fmt(v.estimate):'—']))+'</details>'+end
}
function equipmentChecks(){
 return '<div class="equipmentChecks">'+equipment.map((label,i)=>check(label,S.p.eq.includes(i),`changeEquipment(${i},this)`)).join('')+'</div>'
}
function changeEquipment(i,input){
 const old=S.p.eq
 const eq=equipment.map((_,n)=>n).filter(n=>n===i?input.checked:old.includes(n))
 if(!eq.length||(!input.checked&&act()?.xs.some(x=>db[x.id].eq===i))){
  input.checked=old.includes(i)
  return alert(!eq.length?'เลือกอุปกรณ์อย่างน้อยหนึ่งหมวด':'กำลังใช้หมวดนี้อยู่ กรุณาจบการฝึกก่อนเอาออก')
 }
 S.p.eq=eq
 if(!save()){S.p.eq=old;input.checked=old.includes(i)}
}
function registerCustom(list){
 for(const [id,name] of Object.entries(list)){
  if(!/^u[a-f0-9-]{36}$/.test(id)||typeof name!=='string'||!name.trim()||name.length>80||/[<>&"'\x00-\x1f]/.test(name))throw Error('custom')
  if(!keys.includes(id))keys.push(id)
  db[id]={name,main:13,pattern:'กำหนดเอง',custom:true,region:'ยังไม่ประเมิน',rom:'ไม่ระบุ',stable:'ไม่ระบุ',other:[],stress:2,eq:0}
 }
}
function addCustom(){
 const name=prompt('ชื่อท่าใช้บาร์เบล (ไม่เกิน 80 ตัวอักษร) • ไม่นับกล้ามเนื้อหรือแนะนำท่าแทน')
 if(!name)return
 const id='u'+uid()
 try{registerCustom({[id]:name})}catch{return alert('ตรวจชื่อและหลีกเลี่ยงเครื่องหมายพิเศษ')}
 S.custom[id]=name;save();render()
}
function adjustSet(i,j){
 const s=act().xs[i].sets[j],id=act().xs[i].id
 if(s.done)return toast('ยกเลิกเครื่องหมายก่อนแก้รูปแบบ')
 modal('ผลของเซต',sel('ผล',s.outcome||'completed',[['completed','สำเร็จ'],['partial','ทำบางส่วน'],['failed','ไม่สำเร็จ'],['skipped','ข้าม']],'','result')+
 sel('น้ำหนัก',s.convention??'total',[['total',loadLabel(id)],...(db[id].eq===1?[['pair','กก. ต่อมือ • ยกพร้อมกัน']]:[]),['sides','กก. ต่อข้าง • แยกซ้ายขวา']],'','conv')+
 numeric('mass','น้ำหนัก (กก.)',0,1500,.001,s.kg)+numeric('rep','ครั้งที่ทำได้ หรือข้างซ้าย',0,500,1,s.left??s.reps)+numeric('right','ครั้งข้างขวา (เฉพาะแยกข้าง)',0,500,1,s.right??'')+
 actions(btn('ยืนยันบันทึกเซต','saveSpecial('+i+','+j+')','primary')))
}
function saveSpecial(i,j){
 const outcome=$('#result').value,convention=$('#conv').value,skip=outcome==='skipped',kg=skip?0:readN('mass'),left=skip?0:readN('rep'),right=convention==='sides'&&!skip?readN('right'):0
 if(dlg.querySelector(':invalid')||kg==null||left==null||right==null||left+right>500||(!skip&&outcome!=='failed'&&left+right===0))return alert('ตรวจน้ำหนักและจำนวนครั้ง')
 const s=act().xs[i].sets[j]
 Object.assign(s,{outcome,kg,reps:left+right,convention,implements:convention==='pair'?2:1,left:convention==='sides'?left:null,right:convention==='sides'?right:null})
 dlg.close();mark(i,j)
}
function setTag(s){
 return (s.outcome&&s.outcome!=='completed'?{failed:'ไม่สำเร็จ',partial:'บางส่วน',skipped:'ข้าม'}[s.outcome]+' • ':'')+(s.left!=null?'ซ้าย '+s.left+' / ขวา '+s.right:s.implements===2?'ต่อมือ × 2':'')
}
function rmOutput(){
 const {error}=rmValue(rmKg,rmReps),r=+rmReps,w=+rmKg,f=S.p.formula
 if(!rmKg||!rmReps||error)return small(error||'กรอกน้ำหนักและครั้ง')
 if(r===1)return small('ยกได้หนึ่งครั้ง '+w+' กก. • ไม่ถือเป็นค่าสูงสุดโดยอัตโนมัติ')+btn('ยืนยันว่าเป็นค่าสูงสุดที่ทดสอบแล้ว','storeMax(true)')
 const v=estimate(f,w,r,rmRir)
 if(!v)return warn('จำนวนครั้งรวม RIR ต้องไม่เกิน 10')
 return '<div class="rmScore"><span>'+f+' • '+(rmRir?'จำลอง RIR +'+rmRir:'ประมาณการ')+'</span><strong>'+v.toFixed(2)+' กก.</strong></div>'+
 table(['สมการ v1','ไม่ปรับ','รวม RIR'],Object.keys(formulas).map(k=>[k,estimate(k,w,r).toFixed(2),estimate(k,w,r,rmRir).toFixed(2)]))+
 actions(btn('เก็บการคำนวณ','storeMax(false)'))+small('ปัดลงจาก '+S.p.minimumKg+' กก. ทีละ '+S.p.step+' กก. • ไม่ใช่คำสั่งให้ยกสูงสุด')+
 table(['สัดส่วน','ค่าดิบ (กก.)','ขั้นที่มี'],Array.from({length:11},(_,i)=>{const n=50+i*5,raw=v*n/100;return [n+'%',raw.toFixed(2),feasible(raw,S.p.minimumKg,S.p.step)??'—']}))
}
function storeMax(single){
 const name=prompt('ชื่อท่า / อุปกรณ์ / วิธีนับน้ำหนัก')
 if(!name||name.length>120)return
 S.estimates.push({id:uid(),time:Date.now(),name,unit:'kg',w:+rmKg,r:+rmReps,f:single?'tested':S.p.formula,version:1,rir:single?0:rmRir,value:single?+rmKg:estimate(S.p.formula,+rmKg,+rmReps,rmRir)})
 if(save())render()
}
function calcTools(){
 return sel('สมการหลัก',S.p.formula,Object.keys(formulas),"pref('formula',this.value);render()")+inp('น้ำหนักขั้นต่ำ (กก.)',S.p.minimumKg,"pref('minimumKg',+this.value);render()",0,600,.001)+
 '<details><summary>ผลที่บันทึก ('+S.estimates.length+')</summary>'+S.estimates.slice(-40).reverse().map(e=>'<p>'+esc(e.name)+' • '+date(e.time)+small(esc(e.f)+' v1 • '+e.w+' × '+e.r+' • RIR +'+e.rir+' → '+e.value.toFixed(2)+' กก.')+'</p>').join('')+'</details>'
}
function guard(obj,depth=0,counter={n:0}){
 if(++counter.n>1500000||depth>24||typeof obj==='number'&&!Number.isFinite(obj)||typeof obj==='string'&&obj.length>4096)throw Error('bounds')
 if(!obj||typeof obj!=='object')return
 for(const k of Object.keys(obj)){
  if(['constructor','__proto__','prototype'].includes(k)||k.length>120)throw Error('key')
  guard(obj[k],depth+1,counter)
 }
}
function migrate(z){
 guard(z)
 if(z.v===1){
  z.v=2;z.custom={};z.cardio=[];z.estimates=[]
  z.p.scope='weights';z.p.gear=['cr','im']
  for(const [i,l] of [...z.logs,...(z.active?[z.active]:[])].entries()){
   l.id='legacy-'+l.time+'-'+i
   l.xs.forEach((x,j)=>x.sets.forEach((s,k)=>{s.uid=l.id+'-'+j+'-'+k;s.session=l.id}))
  }
 }
 if(z.v!==2||!z.custom||Array.isArray(z.custom)||typeof z.custom!=='object'||Object.keys(z.custom).length>300)throw Error('version')
 upgrade(z);registerCustom(z.custom);validate(z)
 const seen=new Set()
 function index(id){
  if(typeof id!=='string'||!/^[a-z0-9-]{1,100}$/.test(id)||seen.has(id))throw Error('id')
  seen.add(id)
 }
 for(const l of z.logs.concat(z.active?[z.active]:[])){
  index(l.id)
  for(const x of l.xs)for(const s of x.sets){
   if(s.uid)index(s.uid)
   if(s.session!==l.id||!s.uid)throw Error('orphan')
   if(s.outcome!==undefined&&!['partial','completed','failed','skipped'].includes(s.outcome))throw Error('outcome')
   if(s.convention==='pair'&&(db[x.id].eq!==1||s.implements!==2)||s.implements===2&&s.convention!=='pair'||s.convention==='sides'&&s.left==null||s.left!=null&&s.convention!=='sides')throw Error('convention')
   if(s.implements!=null&&![1,2].includes(s.implements))throw Error('load')
   if(s.left!=null&&(![s.left,s.right].every(v=>Number.isInteger(v)&&v>=0)||s.left+s.right!==s.reps))throw Error('side')
   if(s.convention&&!['total','pair','sides'].includes(s.convention))throw Error('convention')
   if(s.unit&&s.unit!=='kg')throw Error('unit')
  }
 }
 for(const a of [z.cardio,z.estimates,z.p.checks]){
  if(!Array.isArray(a)||a.length>50000)throw Error('array')
  for(const e of a){index(e.id);if(!Number.isSafeInteger(e.time)||e.time<0||e.time>1e14)throw Error('time')}
 }
 for(const a of z.cardio)if(a.rpe!=null&&a.rpe>10||!Number.isInteger(a.min)||a.min<1||a.min>1440||![a.run,a.walk,a.rounds,a.rpe].every(n=>n===null||Number.isInteger(n)&&n>=0&&n<=7200)||typeof a.note!=='string'||typeof a.kind!=='string')throw Error('cardio')
 for(const a of z.estimates)if(![a.value,a.r,a.w,a.rir].every(Number.isFinite)||a.unit!=='kg'||a.version!==1||a.value!==(a.f==='tested'&&a.r===1?a.w:a.r===1&&a.rir>=1&&a.rir<=3&&Object.hasOwn(formulas,a.f)&&a.w>0?formulas[a.f](a.w,1+a.rir):estimate(a.f,a.w,a.r,a.rir)))throw Error('estimate')
 for(const a of z.p.checks)for(const k of ['fatigue','doms','stress','pain','sleep','ready','recovered']){
  const n=a[k],scale=['sleep','ready','recovered'].includes(k)
  if(n!==null&&(!Number.isInteger(n)||n<(scale?1:0)||n>(scale?5:10)))throw Error('score')
 }
 if(z.c25kPlan&&!validCardioStep(z.c25kPlan))throw Error('cardio plan')
 if(z.active&&!z.active.xs.length)throw Error('session')
 if(!Object.hasOwn(formulas,z.p.formula)||!['all','weights'].includes(z.p.scope)||!['','pain','stop','reduce','rest'].includes(z.p.hold)||!z.p.changes||z.p.factor>1||z.p.buffer<3||z.p.buffer>10)throw Error('prefs')
 if(z.counts&&(z.counts.logs!==z.logs.length||z.counts.cardio!==z.cardio.length||z.counts.sets!==attempts(z.logs).length))throw Error('count')
 delete z.counts;delete z.exportedAt;delete z.appVersion
 if(z.editor){validate({...z,editor:null,plan:z.editor,idx:0})}
 return z
}
function setIdentifiers(l){
 l.xs.forEach((x,i)=>{
  x.context??=[l.c.mode,i,x.id,db[x.id].rom].join('|')
  x.sets.forEach((s,j)=>{
   s.uid??=uid();s.session=l.id;s.unit='kg';s.ordinal=j;s.convention??='total'
  })
 })
}
function packet(){
 return JSON.stringify({...S,appVersion:'3.4.0-preview',exportedAt:new Date().toISOString(),counts:{logs:S.logs.length,sets:attempts(S.logs).length,cardio:S.cardio.length}})
}
function mergeData(current,incoming){
 const next=clone(current);delete next.counts
 if(incoming.active)throw Error('active')
 for(const name of ['logs','cardio','estimates']){
  const known=new Map(next[name].map(x=>[x.id,JSON.stringify(x)]))
  for(const l of incoming[name]){
   if(!known.has(l.id))next[name].push(l)
   else if(known.get(l.id)!==JSON.stringify(l))throw Error('conflict')
  }
  next[name].sort((a,b)=>a.time-b.time)
 }
 for(const [id,n] of Object.entries(incoming.custom)){
  if(next.custom[id]&&next.custom[id]!==n)throw Error('conflict')
  next.custom[id]=n
 }
 return migrate(next)
}
async function restore(file){
 if(!file||readOnly)return
 const original=keys.length
 try{
  if(file.size>16000000)throw Error()
  const incoming=migrate(JSON.parse(await file.text()))
  const option=prompt('พบเวท '+incoming.logs.length+' ครั้ง • คาร์ดิโอ '+incoming.cardio.length+' ครั้ง • คำนวณ '+incoming.estimates.length+' รายการ\n1 รวมเฉพาะประวัติที่จบแล้ว (หยุดหาก ID ขัดกัน)\n2 แทนที่ทั้งหมด รวมแผนและรายการค้าง','1')
  if(!['1','2'].includes(option))return
  const z=option==='1'?mergeData(S,incoming):incoming
  if(!confirm('สำรองชุดปัจจุบันแล้วนำเข้า? ตรวจไฟล์ดาวน์โหลดก่อนล้างข้อมูล'))return
  downloadFile(false);writeBase(z);location.reload()
 }catch{alert('นำเข้าไม่ได้ • ตรวจเวอร์ชัน ขนาด รายการค้าง รหัสซ้ำ และพื้นที่ว่าง ข้อมูลเดิมยังอยู่')}
 finally{for(const id of keys.splice(original))delete db[id];registerCustom(S.custom)}
}
function priorityPanel(plan,start=S.idx,showBudget=true){
 const m=priorityReport(plan,S.p,start),b=budget(scopeLogs(),plan.c)
 const draft=muscleIds[focusIndex(S.p)]??'none'
 const notice=draft!==m.id?small('ค่าที่ตั้งไว้: '+focusName(focusIndex(S.p))+' • ใช้เมื่อสร้าง/ยืนยันแผนใหม่'):''
 if(!m.id)return small('แผนเดิมไม่ระบุค่าเน้นที่ใช้สร้าง • สร้างใหม่เพื่อบันทึกเจตนาของแผน')+notice
 if(m.f===13)return small('กล้ามเนื้อเน้นในแผน: ไม่เน้น')+notice
 const status={MET:'ถึงเป้า',PARTIAL:'ได้บางส่วน',UNMET:'ยังไม่ถึงเป้า',NOT_APPLICABLE:'ไม่ประเมิน'}
 const reasons={recovery_or_reduced:'คงข้อจำกัดของแผนลดภาระ/การฟื้นตัว ไม่ไล่ตามเป้า',no_eligible_direct:'ไม่มีท่าตรงที่ผ่านข้อจำกัด',bounded_search_or_manual_edit:'ยังไม่พบการจัดสรรที่ครบเป้าภายใต้เวลา ท่าที่รักษาไว้ และข้อจำกัดการเพิ่มภาระ หรือมีการแก้แผน',met:''}
 const remaining=priorityReport(plan,S.p,start,b.left)
 return '<p><b>'+focusName(m.f)+' · '+m.freq+' / '+m.ft+' วันฝึกตรง • '+status[m.frequencyStatus]+'</b><br>ตรง '+m.d+' / '+m.dt+' เซต • '+status[m.volumeStatus]+' · รอง '+m.ind+' เซต'+(S.p.fractional?' · ถ่วงน้ำหนัก ≈ '+fmt(m.weighted):'')+'</p>'+
 small('ประมาณ '+m.n+' วันฝึกเวทถัดไป • เป้าหมายเป็นกฎออกแบบแผน ไม่ใช่ค่าขั้นต่ำทางสรีรวิทยา')+
 (m.frequencyStatus!=='MET'||m.volumeStatus!=='MET'?warn('ยังไม่ถึงเป้าทั้งหมด • '+(reasons[m.reason]||'ตรวจข้อจำกัด')):'')+
 (showBudget?small(b.left?'วันใหม่ที่เหลือตามโควตาสัปดาห์นี้ '+b.left+' วัน • คาดว่าฝึกตรง '+remaining.freq+' / '+remaining.ft+' วัน และ '+remaining.d+' / '+remaining.dt+' เซต (ไม่รวมการฝึกเพิ่มในวันเดิม)':'ไม่มีโควตาวันใหม่เหลือในสัปดาห์นี้ • N/A'):'')+
 (m.hardValidity==='INVALID'?warn('แผนขัดกับกรอบเวลา อุปกรณ์ หรือโครงสร้าง'):'')+notice
}
function planFacts(plan){
 const b=budget(scopeLogs(),plan.c),cov=coverage(planned(upcoming(plan,bestDay(plan))),S.p)
 return priorityPanel(plan,bestDay(plan))+
 (plan.focusSpec?.baseline!=null?small('เซตรวมก่อนจัดเน้น '+plan.focusSpec.baseline+' → หลังจัด/แก้ '+count(plan.days.flatMap(d=>d.xs))+' เซต (นับชุดต้นแบบ)'):'')+
 small('เวลาประมาณรวมวอร์มอัปและเวลาสำรอง ระหว่างท่าใช้ค่าที่นานกว่าระหว่างพักกับเตรียมอุปกรณ์ หากต้องรอคิวอาจใช้เวลามากขึ้น')+small('สัปดาห์นี้ใช้แล้ว '+b.days+' / '+plan.c.days+' วัน • เพิ่มได้ '+b.left+' วัน • วันนี้ใช้ '+b.minutes+' นาที')+
 small('7 วันล่าสุด '+attempts(S.logs.filter(l=>Date.now()-l.time<604800000)).length+' เซตที่ลอง • กลุ่มที่ยังไม่มีเซตตรงในรอบใหม่ '+cov.filter(m=>!m.d&&m.name!=='ไม่ระบุ').map(m=>m.name).join(', '))+
 (validPlan(plan,S.p)?'':warn('มีวันที่จัดไม่ได้ ตรวจอุปกรณ์หรือเพิ่มเวลา หากเวลาไม่พอให้พัก'))
}
function applyEditor(){
 if(act())return alert('กรุณาจบครั้งที่กำลังฝึกก่อนใช้ร่าง')
 if(!validPlan(S.editor,S.p))return alert('ตรวจวันว่าง เวลาและอุปกรณ์')
 const m=priorityReport(S.editor,S.p,Math.min(S.idx,S.editor.days.length-1))
 if(!confirm('ใช้ฉบับร่างนี้? '+(m.ft&&(m.freq<m.ft||m.d<m.dt)?'กล้ามเนื้อเน้นยังไม่ครบเป้าหมาย • ':'')+'รายการที่กำลังฝึกยังใช้แผนเดิม'))return
 const prev=S
 S={...S,plan:{...clone(S.editor),version:uid()},editor:null,idx:Math.min(S.idx,S.editor.days.length-1),saved:[...S.saved,S.plan],undo:[],redo:[]}
 if(!save()){S=prev;return}
 openPage(1)
}
function checkTime(){
 const l=act()
 if(!l)return ''
 const todo=l.xs.filter(x=>!x.skip).flatMap(x=>x.sets.filter(s=>!s.done).map(s=>s.warm?S.p.warmTime:Math.max(S.p.setTime,x.hi*S.p.repTime)))
 const remain=(l.c.cap-l.already)*60-(Date.now()-l.time)/1000
 return (todo.length&&remain<todo[0]?warn('เวลาไม่พอเริ่มเซตใหม่ • จบเซตที่ทำอยู่แล้วบันทึก หรือข้ามส่วนที่เหลือ'):'')+small('เหลือประมาณ '+Math.max(0,Math.floor(remain/60))+' นาที • เวลาทำเซตที่เหลืออย่างน้อย '+Math.ceil(sum(todo)/60)+' นาที ยังไม่รวมพัก')
}

// A date always means the training day in Bangkok.
function weekData(start){
 const within=l=>l.time>=start&&l.time<start+604800000
 const weights=S.logs.filter(within),cardio=S.cardio.filter(within)
 const total=list=>sum(list.map(l=>l.min))
 const combined=S.p.scope==='all'
 const dates=new Set((combined?weights.concat(cardio):weights).map(l=>dayKey(l.time)))
 return {dates,days:dates.size,minutes:total(weights)+(combined?total(cardio):0),sets:recorded(weights).length}
}
function fourWeeks(start){
 const rows=Array.from({length:4},(_,i)=>{
  const t=start-(3-i)*604800000
  return {...weekData(t),t}
 })
 const max=Math.max(1,...rows.map(w=>w.minutes))
 return '<div class="weeks"><h3>เวลาฝึก 4 สัปดาห์</h3>'+small((S.p.scope==='all'?'รวมเวทและคาร์ดิโอ':'เฉพาะเวท')+' · แตะแถวเพื่อดูสัปดาห์นั้น')+
 rows.map((w,i)=>'<button type="button" onclick="weekOffset+='+ (i-3)+';render()" '+(i===3?'aria-current="true"':'')+'><span>'+date(w.t,{day:'numeric',month:'short'})+'</span><span class="meter"><i style="width:'+100*w.minutes/max+'%"></i></span><strong>'+fmt(w.minutes)+' นาที</strong></button>').join('')+'</div>'
}
function daySummary(){
 const b=budget(scopeLogs(),S.plan.c)
 const left=Math.max(0,S.plan.c.cap-b.minutes)
 const d=today(),issues=d.xs.filter(x=>!allowed(x.id,S.p))
 if(act())return small('บันทึกแล้ว '+recorded([act()]).length+' / '+adherence([act()]).sets+' เซตฝึก')
 const hint=issues.length?'ตรวจท่า '+issues.map(x=>db[x.id].name).join(', ')+' ตามอุปกรณ์หรือท่าที่งด':!b.same&&!b.left?'ครบวันฝึกสัปดาห์นี้แล้ว':minutes(d.xs)>left?'เวลาที่เหลือไม่พอสำหรับแผนวันนี้':''
 return '<div class="daySummary">'+small('วันนี้เหลือ '+left+' จาก '+S.plan.c.cap+' นาที · '+(S.p.scope==='all'?'รวมคาร์ดิโอ':'เฉพาะเวท'))+
 (hint?warn(esc(hint))+go(1,'ทบทวนแผน',1,'link'):'')+'</div>'
}
function quickPlan(days,cap,kind){
 $('#kind').disabled=false;$('#days').value=days;$('#cap').value=cap;$('#kind').value=kind
 preview()
}
function planShortcuts(){
 return '<div class="shortcuts">'+small('ลองแผนสำรอง · ยังไม่เปลี่ยนแผนที่ใช้อยู่')+
 actions(btn('2 วัน × 45 นาที',"quickPlan(2,45,'ปกติ')")+btn('1 วัน × 30 นาที',"quickPlan(1,30,'ประคอง')")+btn('วันไม่แน่นอน',"quickPlan(+$('#days').value,Math.max(45,+$('#cap').value),'ยืดหยุ่น')")+btn('คืนค่าตามแผนเดิม','render()','link'))+'</div>'
}
let logQuery='',logDate=''
function filterLogs(reset=false){
 logQuery=reset?'':$('#logQuery').value.trim()
 logDate=reset?'':$('#logDate').value
 historyGo(0)
}
function matchingLogs(){
 const q=logQuery.toLowerCase()
 return S.logs.map((l,index)=>({l,index})).filter(({l})=>
  (!logDate||dayKey(l.time)===logDate)&&(!q||l.name.toLowerCase().includes(q)||
  l.xs.some(x=>(db[x.id].name+' '+x.note).toLowerCase().includes(q))))
}
function logFilters(n){
 return '<form class="logFilters" onsubmit="event.preventDefault();filterLogs()"><div class="form"><label>ค้นหาประวัติเวท<input type="search" id="logQuery" placeholder="ชื่อวัน ท่าฝึก หรือหมายเหตุ" maxlength="100" value="'+esc(logQuery)+'"></label><label>วันที่ฝึก<input type="date" id="logDate" value="'+esc(logDate)+'"></label></div>'+
 '<div class="actions"><button type="submit" class="primary">ค้นหา</button>'+btn('ล้างตัวกรอง','filterLogs(true)','link')+small(n+' รายการ')+'</div></form>'
}
function commitLog(i){
 if(dlg.querySelector(':invalid'))return
 const before=S
 S={...S,edits:(S.edits||0)+1,logs:S.logs.slice()}
 S.logs[i]={...draft,edited:Date.now(),revision:(draft.revision||0)+1}
 if(!save()){S=before;return}
 dlg.close();render()
}
function removeEntry(key,i){
 if(!['logs','cardio','saved'].includes(key)||!S[key][i])return
 const item=S[key][i]
 if(!confirm('ยืนยันลบ '+(item.name||item.kind)+(item.time?' • '+date(item.time):'')+'?'))return
 const before=S
 S={...S,[key]:S[key].filter((_,index)=>index!==i)}
 if(!save()){S=before;return}
 render()
}
