'use strict'
const $=s=>document.querySelector(s), dlg=$('dialog'), view=$('#view')
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const numberFormat=new Intl.NumberFormat('en-US',{maximumFractionDigits:2})
const fmt=n=>numberFormat.format(n),dateFormats=new Map()
function date(t=Date.now(),opt={day:'numeric',month:'short',year:'numeric'}){
 const key=JSON.stringify(opt)
 if(!dateFormats.has(key))dateFormats.set(key,new Intl.DateTimeFormat('th-TH',{timeZone:'Asia/Bangkok',...opt}))
 return dateFormats.get(key).format(t)
}
const sum=ar=>ar.reduce((a,b)=>a+b,0),duration=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
let notice
function toast(s){clearTimeout(notice);$('#msg').textContent=s;notice=setTimeout(()=>$('#msg').textContent='',3500)}
function err(s){$('#error').textContent=s}
window.addEventListener('error',()=>err('เกิดข้อผิดพลาด โปรดส่งออกข้อมูลสำรองแล้วเปิดหน้าใหม่'))
const path=[
'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
'M4 5h16q1 0 1 1v14q0 1-1 1H4q-1 0-1-1V6q0-1 1-1M7 3v4m10-4v4M3 10h18M7 14h2m4 0h2m-8 4h2',
'M7 17 17 7M3 13l8 8m2-18 8 8M1 16l7 7M16 1l7 7',
'M4 20l4-1L21 6l-3-3L5 16zM15 6l3 3M12 21h9',
'M3 4h5v16H3zM11 4v16M14 5l4-1 4 15-4 1z',
'M3 3v18h18M7 16v-4m5 4V7m5 9V4',
'M2 12h5l3-8 4 16 3-8h5',
'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l4 2',
'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
'M9 4l1-2h4l1 2 2 1 3-.2 2 4-2 2v2l2 2-2 4-3-.2-2 1-1 2h-4l-1-2-2-1-3 .2-2-4 2-2v-2l-2-2 2-4L7 5zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11',
'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
'M6 4v16l14-8z','M3 7h17l-4-4m5 14H4l4 4',
'M5 5l14 14M5 19 19 5','M4 12l5 5L20 6','M12 3v18M3 12h18','M4 5h16M4 12h16M4 19h16',
'M12 2l8 3v7q0 6-8 10-8-4-8-10V5zM8 12l3 3 5-6',
'M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3M10 10v7m4-7v7',
'M4 17l6-6 4 3 7-9M15 5h6v6','M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
'M5 4v16M19 4v16M2 8v8m20-8v8M5 12h14','M4 4h16v16H4zM4 10h16M10 10v10',
'M9 3h6M12 3v3M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 14l3-4M18 7l2-2']
function icon(i){return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${path[i]}" ${i===12?'fill="currentColor"':''}/></svg>`}
function btn(t,cmd,cls='',i=-1,alt=''){return `<button type="button" class="${cls}" onclick="${cmd}" ${alt?'aria-label="'+esc(alt)+'" title="'+esc(alt)+'"':''}>${i>=0?icon(i):''}${t}</button>`}
const go=(n,t,i=n,cls='link')=>btn(t,'openPage('+n+')',cls,i)
const disclose=(title,body,cls='')=>'<details class="quietDisclosure '+cls+'"><summary>'+title+'</summary><div class="disclosureBody">'+body+'</div></details>'
const small=t=>'<small>'+t+'</small>',warn=t=>'<div class="warn">'+t+'</div>',pill=t=>'<span class="pill">'+t+'</span>',card=(t,a='',c='')=>`<article class="card ${c}">${t?`<div class="between"><h2>${t}</h2>${a}</div>`:''}`,end='</article>',actions=t=>'<div class="actions">'+t+'</div>',line='<div class="line"></div>',stats=ar=>'<div class="stats">'+ar.map(([k,v])=>`<div>${small(k)}<strong>${v}</strong></div>`).join('')+'</div>'
function options(list,v){return list.map(item=>{let [k,t]=Array.isArray(item)?item:[item,item];return `<option value="${esc(k)}" ${String(k)===String(v)?'selected':''}>${esc(t)}</option>`}).join('')}
function sel(t,v,list,fn,id=''){return `<label>${t}<select id="${id}" onchange="${fn}">${options(list,v)}</select></label>`}
function inp(t,v,fn,min=0,max=1500,step=1,optional=false,more=''){return `<label>${t}<input value="${esc(v)}" type="number" min="${min}" max="${max}" step="${step}" ${optional?'':'required'} onchange="if(this.reportValidity()){${fn}}else{this.value=this.defaultValue}" ${more}></label>`}
const txt=(t,v,fn)=>`<label>${t}<input type="text" value="${esc(v)}" maxlength="250" oninput="${fn}"></label>`
const check=(t,v,fn)=>`<label class="check"><input type="checkbox" ${v?'checked':''} onchange="${fn}">${t}</label>`
function modal(title,body){dlg.innerHTML=`<div class="between"><h2>${esc(title)}</h2>${btn('','dlg.close()','ghost',14,'ปิด')}</div>${body}`;dlg.setAttribute('aria-label',title);if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function table(head,rows,cls=''){cls=cls||'mobileTable cols'+head.length;return `<div class="scroll"><table class="${cls}"><thead><tr>${head.map(h=>'<th>'+h+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map((v,i)=>'<td data-label="'+esc(head[i])+'">'+v+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`}
const config={mode:'H',days:3,cap:45,kind:'ปกติ',ease:'ปกติ'},storeKey='liftday.th.2'
let S={v:2,custom:{},cardio:[],estimates:[],p:clone(defaults),plan:generate(config,defaults),logs:[],active:null,timer:null,next:null,idx:0,until:0,saved:[],workouts:[],undo:[],redo:[],trail:[]}
let page=0,ed=0,filter='',groupFilter=-1,selected='sq',pending,editDrag,readOnly=false
// The base record remains a complete v1 export. A small journal stores only
// the in-progress session. Bind it to the last successful base write so a
// crash between replacing the base and clearing the journal is harmless.
const liveKey=storeKey+'.live'
let revision=null,lastJournal=null
function loadState(){
 const src=localStorage.getItem(storeKey)?storeKey:'liftday.th.1'
 const raw=localStorage.getItem(src)
 if(!raw)return
 const obj=JSON.parse(raw)
 upgrade(obj)
 if(obj.active){
  revision=obj.liveRevision??('v1-'+obj.active.time)
  lastJournal=localStorage.getItem(src+".live")
  const snapshot=JSON.parse(lastJournal||'null')
  if(snapshot&&snapshot.revision===revision&&snapshot.active.time===obj.active.time){
   obj.active=snapshot.active
   obj.timer=snapshot.timer
  }
 }
 delete obj.liveRevision
 migrate(obj)
 if(src!==storeKey){
  const restored=migrate(JSON.parse(JSON.stringify(obj)))
  if(JSON.stringify(restored)!==JSON.stringify(obj))throw Error('roundtrip')
  writeBase(restored)
 }
 S=obj
 if(S.timer&&(Date.now()<S.timer.start||Date.now()-(S.timer.end||0)>86400000)){
  S.timer.paused=Math.max(0,Math.min(S.timer.sec*1000,S.timer.end-Date.now()))
  S.timer.clockUncertain=true
 }
}
function writeBase(state){
 if(readOnly)throw Error('locked')
 if(state.active)setIdentifiers(state.active)
 const next=state.active?Date.now()+'-'+Math.random().toString(36).slice(2):null
 localStorage.setItem(storeKey,JSON.stringify({...state,liveRevision:next}))
 revision=next
 try{localStorage.removeItem(liveKey);lastJournal=null}catch{}
}
// Don't synchronously retry the complete history for every keystroke if
// storage is full. Keep the draft in memory until retry or JSON export.
let writeBlocked=false
function save(retry=false){
 if(readOnly||writeBlocked&&!retry)return false
 try{writeBase(S);writeBlocked=false;err('');return true}catch{
  writeBlocked=true
  err('ยังบันทึกไม่ได้ ตรวจพื้นที่และสิทธิ์ของเบราว์เซอร์ หรือสำรองก่อนปิดหน้า')
  $('#error').insertAdjacentHTML?.('beforeend',actions(btn('ลองอีกครั้ง','retryWrite()')+btn('สำรอง JSON','downloadFile(false)')))
  return false
 }
}
function retryWrite(){
 if(save(true))toast(act()?'บันทึกการฝึกค้างแล้ว จบฝึกเมื่อพร้อม':'บันทึกข้อมูลแล้ว')
}
function saveLive(){
 if(act())setIdentifiers(act())
 if(readOnly||writeBlocked)return false
 if(!S.active||!revision)return save()
 try{
  const next=JSON.stringify({revision,active:S.active,timer:S.timer})
  localStorage.setItem(liveKey,next);lastJournal=next
  return true
 }catch{return save()}
}
function staleTab(){
 readOnly=true;clearTimeout(wake);releaseAudio()
 $('#timer').innerHTML=''
 err('ข้อมูลเปลี่ยนในแท็บอื่น หยุดบันทึกและแจ้งเตือนในแท็บนี้ โปรดโหลดหน้าใหม่')
}
window.addEventListener('storage',e=>{if(e.key===storeKey||e.key===liveKey||e.key===null)staleTab()})
const labels=['ภาพรวม','โปรแกรมฝึก','ฝึกวันนี้','แก้ไขโปรแกรม','คลังท่าฝึก','ความก้าวหน้า','การฟื้นตัว','ประวัติการฝึก','หลักฐานวิชาการ','ตั้งค่า','คำนวณ 1RM']
const kind=c=>c.mode==='H'?'Hypertrophy + Strength':'Powerbuilding'
const desc=c=>`${c.days} วัน/สัปดาห์ · ${c.cap} นาที${c.kind==='ปกติ'?'':' · '+c.kind}${c.ease==='ปกติ'?'':' · '+c.ease}`
const today=()=>S.plan.days[S.idx],act=()=>S.active
const weekLogs=(start=weekStart())=>S.logs.filter(l=>l.time>=start&&l.time<start+604800000),nDays=logs=>new Set(logs.map(l=>dayKey(l.time))).size
function openPage(i){dlg.close();if(i===3)handset.editor=-1;page=i;ed=S.idx;render();window.scrollTo(0,0)}
function menu(){return [0,1,2,3,4,5,10,6,7,8,9].map(i=>(i===0?'<small>การฝึก</small>':i===5?'<small>ติดตามผล</small>':i===8?'<div class="spacer"></div>':'')+go(i,labels[i],i===10?23:i,page===i?'selected':'')).join('')}
let shellKey,renderedPhone
function render(){
 clockPrefs=S.p
 if(page===3)S.editor??=clone(S.plan)
 const key=[page,!!act(),S.p.dark,phone(),dayKey(Date.now())].join('|')
 if(shellKey!==key){
  shellKey=key
  renderedPhone=phone()
  document.documentElement.classList.toggle('dark',S.p.dark)
  $('aside').innerHTML='<div class="brand"><img src="icon.svg?v=351" alt="">Liftday</div>'+menu()+'<div class="local">'+icon(18)+'ข้อมูลอยู่ในเครื่องนี้</div>'
  $('nav').innerHTML=[0,1,2,5].map((i,j)=>go(i,['ภาพรวม','โปรแกรม','ฝึกวันนี้','สถิติ'][j],i,i===page?'selected':'')).join('')+btn('เพิ่มเติม',"modal('Liftday','<div class=menulist>'+menu()+'</div>')",![0,1,2,5].includes(page)?'selected':'',17)
  $('header').innerHTML=`<div><h1>${page===0&&phone()?'<img src="icon.svg?v=351" alt="">Liftday':labels[page]}</h1>${small(date(Date.now(),{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</div><div class="row">${btn('','toggleDark()','round',S.p.dark?21:10,'เปลี่ยนธีม')}${page===2?go(7,'ประวัติ',7,''):''}</div>`
 }
 view.innerHTML=[home,plans,session,editor,library,progress,recoverPage,historyPage,evidence,settings,calculator][page]()
 if(page===6)view.insertAdjacentHTML('afterbegin','<div class="quick">'+btn('เช็กความพร้อม','openCheck()','primary',6)+'</div>');
 if(page===2&&act()&&!phone()){view.insertAdjacentHTML('afterbegin',checkTime());view.insertAdjacentHTML('beforeend',disclose('เครื่องมือฝึก',controls(),'utilityDisclosure'))}
 if(page===2&&!act())view.insertAdjacentHTML('beforeend',disclose('เครื่องมือเพิ่มเติม',controls(),'utilityDisclosure'))
 if(page===5)view.insertAdjacentHTML('beforeend',summaryExtra())
 if(page===4)view.insertAdjacentHTML('afterbegin',btn('เพิ่มท่าเอง','addCustom()'))
 if(page===3)view.insertAdjacentHTML('afterbegin','<div class="quick">'+btn('ใช้ฉบับร่าง','applyEditor()','primary')+btn('ทิ้งร่าง',"if(confirm('ทิ้งฉบับร่าง?')){S.editor=null;S.undo=[];S.redo=[];save();render()}")+'</div>')
 if(page===1)preview()
 window.LiftPwa?.paint()
 if(window.matchMedia){document.body.dataset.page=page;phoneLayout()}
 showTimer()
}
function toggleDark(){S.p.dark=!S.p.dark;save();render()}
function symbol(id){
 let d=db[id],a=[['#ebe7ff','#6941d8'],['#def5ee','#107963'],['#e2eeff','#3360c4'],['#fff0d9','#bb6510'],['#ffe5ed','#bf446a'],['#e3f4ff','#2967ad']][[2,1,0,4,4,3,3,0,3,0,1,2,1,2][d.main]]
 const art=['M5 12h22M5 6v13m4-15v17M23 4v17m4-15v13M4 28l3-6m21 6-3-6','M4 20l12-12m-15 9 6 6m6-18 6 6m-3 13 10-10m-13 7 6 6m4-16 6 6','M5 28V5h21v23M3 28h7m11 0h8M5 8h14l5 7M10 22h12m-6 0v6M8 17l6 5','M6 28V4h19v24M4 28h24M14 5v8m-6 2 6-2 6 2M22 9v14m-3 0h6','M6 26h20M11 26l7-15 5 15M6 17l4 5 6-4M18 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0','M4 16h24M5 10v12m4-15v18M23 7v18m4-15v12']
 return `<span class="symbol" style="background:${a[0]};color:${a[1]}"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${art[d.eq]}"/></svg></span>`
}
function exercise(id,sub=''){const d=db[id];return `<div class="exercise">${symbol(id)}<div>${d.name}${small(sub||(d.primary??[d.main]).map(i=>muscles[i]).join(' / ')+' · '+equipment[d.eq])}</div></div>`}
const range=x=>x.lo===x.hi?x.lo:x.lo+'–'+x.hi
function planNotes(day){
 const current=day.xs.flatMap(x=>{
  const why=restrictions(x.id,S.p)
  return why.length?[db[x.id].name+' — '+why.join(' • ')]:[]
 })
 const notes=(day.miss||[]).map(m=>{
  if(day.reasonVersion===1)return m
  if(m.endsWith(' (เวลา)'))return 'เว้น '+m.slice(0,-7)+' เพื่อให้ทันเวลา'
  const id=keys.find(k=>db[k].name===m.split(' → ')[0])
  const why=id?restrictions(id,S.p):[]
  return m.replace(' (ปรับแผน)','')+' • แผนเดิมไม่ได้เก็บเหตุผลรายท่า'+(why.length?' • ตรวจตอนนี้พบว่า'+why.join(' • '):'')
 })
 const list=rows=>'<ul>'+rows.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'
 return (current.length?warn('ท่าที่ติดเงื่อนไขปัจจุบัน'+list(current)):'')+
  (notes.length?disclose('เหตุผลที่ปรับแผน ('+notes.length+')',list(notes)+(!current.length?actions(go(9,'ตรวจท่าที่งด',9,'link')+(page===1?'':go(1,'จัดแผนใหม่',1,'link'))):''),'planReasons'):'')+
  (current.length?actions(go(9,'ตรวจท่าที่งด',9,'link')+(page===1?'':go(1,'จัดแผนใหม่',1,'link'))):'')
}
function routine(day){
 if(!day.xs.length)return warn('วันนี้ยังไม่มีท่าฝึก')+planNotes(day)
 return table(['ท่าฝึก','เซต × ครั้ง','RPE','พัก'],day.xs.map(x=>[exercise(x.id),x.n+' × '+range(x)+small((x.top&&directLoad(x.id)?'Top + ลดโหลด ':'')+(x.w?'วอร์ม '+x.w:'')+'<span class="short">RPE '+x.rpe+'</span>'),x.rpe,duration(x.rest)]),'routine')+planNotes(day)
}
function percent(a,b){return b?Math.round(Math.min(1,a/b)*100)+'%':'—'}
function adherenceView(logs,compact=false){
 const {sets,done,moves,full,legacy}=adherence(logs)
 if(!sets)return compact?'':small('ยังไม่มีชุดฝึกที่บันทึกในช่วงนี้')
 const tile=(label,n,total)=>`<div class="between hint"><span>${label} · ${n}/${total}</span><b>${percent(n,total)}</b></div><div class="bar"><i style="width:${percent(n,total)}"></i></div>`
 return '<div class="adherence">'+tile('เซตตามแผน',done,sets)+tile('ท่าที่ทำครบเซต',full,moves)+'</div>'+(compact?'':small('คิดเฉพาะครั้งที่บันทึกแล้ว เทียบเป้าตอนเริ่มฝึก เซตเกินหรือท่าที่เพิ่มระหว่างฝึกไม่นับชดเชยท่าที่ขาด'+(legacy?' · รายการเก่าใช้จำนวนเซตที่เหลือตอนจบเป็นค่าประมาณ':'')))
}
function painPending(){return unresolved(S.logs,S.p)||unresolved(S.painEvent?[S.painEvent]:[],S.p)}
function reviewPain(){
 if(medicalGate(S.p))return medicalReviewForm()
 let l=painPending()
 if(!l)return
 modal('ประเมินอาการปวดข้อซ้ำ',warn(safety)+'<p>ครั้งที่แจ้งเตือน '+date(l.time)+' · สูงสุด '+joint(l)+'/5</p>'+
 sel('อาการปัจจุบัน',0,[[0,'เลือกผลการประเมิน'],[1,'ไม่มีอาการและประเมินแล้วว่ากลับไปฝึกได้'],[2,'ยังเจ็บหรือยังไม่แน่ใจ']],'','painNow')+
 small('การบันทึกนี้เก็บคะแนนเดิมไว้ หากยังเจ็บหรือยังไม่พร้อม ระบบจะคงคำเตือน')+actions(btn('บันทึกผล','closeReview()','primary')+btn('ไว้ภายหลัง','dlg.close()')))
}
function closeReview(){
 if(medicalGate(S.p))return medicalReviewForm()
 let l=painPending(),v=+$('#painNow').value
 if(!l||!v)return alert('เลือกผลการประเมินก่อน')
 if(l===S.painEvent){if(v===1)delete S.painEvent}else l.review={score:v,peak:joint(l),time:Date.now()}
 save();dlg.close();render()
}
function statusNow(){
 if(medicalGate(S.p))return [4,medicalText(medicalGate(S.p))]
 if(painPending())return [4,'มีอาการผิดปกติที่ยังไม่ได้ประเมินซ้ำ หยุดท่าที่เกี่ยวข้องและปรึกษาผู้เชี่ยวชาญ']
 const a=act(), previous=recovery(S.logs,S.p)
 if(!a)return previous
 // painPending() checked the entire history above. Only the rolling window remains.
 const current=recovery([...S.logs.slice(1-S.p.window),a],S.p)
 if(previous[0]>=2&&previous[0]>=current[0])return previous
 if(!a.pre.some(Boolean)&&!a.post.some(Boolean))return [0,'เช็กความพร้อมก่อนฝึก หากเจ็บหรือยังล้าให้ทบทวนแผน']
 return current
}
function checkUpdate(k,i,v){
 const l=act()
 l[k][i]=v
 if(i===2&&v>1)l.peakPain=Math.max(l.peakPain||0,v)
 if(i===2&&v>1){l.hurt=true;stopTimer()}
 if(i===2&&v>=4){latchMedical(S.p,'injury',Date.now());save()}else saveLive()
 if(i===2&&v>1)alert(medicalGate(S.p)?medicalText(medicalGate(S.p)):safety)
 const [status,reason]=statusNow()
 const note=$('#liveAdvice')
 if(note)note.innerHTML=status>=2?warn(reason):phone()?'':small(reason)
 for(let el of document.querySelectorAll('.liveRule')){
  const x=l.xs[+el.dataset.move]
  el.textContent=status===1?recommend(x,l.c)[0]:reason
 }
}
function stepField(id){
 const info=increment(id,S.p),iso=db[id].stress===1,defaultKg=iso?S.p.smallStep:S.p.step
 return `<div class="stepfield">${inp('ขั้นน้ำหนักเฉพาะท่า (กก.)',S.p.steps[id]??'',`setStep('${id}',this.value)`,.001,100,.001,true,`placeholder="${defaultKg}"`)}${small('เว้นว่างใช้ '+defaultKg+' กก. · เพดาน +'+info.limit+'%')}</div>`
}
function setStep(id,v){
 if(v==='')delete S.p.steps[id]
 else S.p.steps[id]=+v
 save()
}
function backText(x){
 const load=working(x)[0]?.kg,back=load?backoff(load,x.id,S.p):null
 return load?(back?' · ประมาณ '+fmt(back)+' กก.':' · ตรวจขั้นน้ำหนักก่อนลดโหลด'):''
}
function restText(s){
 if(s.warm)return '—'
 if(s.restMode==='measured')return s.rest+' วิ.'
 if(s.restMode==='manual')return s.rest+' วิ. (แก้ไข)'
 if(s.restMode==='pending')return 'กำลังพัก'
 if(s.restMode==='unknown')return 'ไม่ได้จับ'
 return s.rest+' วิ. (เวลาเดิม)'
}
function changeRest(s,v){s.rest=v;s.restMode='manual'}


function weekly(logs=weekLogs(),more=''){
 let n=budget(scopeLogs(),S.plan.c).days,goal=S.plan.c.days
 const extra=adherenceView(logs,true),data=weekData(weekStart()),trained=data.dates
 return card('สัปดาห์นี้',pill('ฝึกแล้ว '+n+' / '+goal+' วัน'),'weekly')+`<div class="week">${['จ','อ','พ','พฤ','ศ','ส','อา'].map((w,i)=>{let d=new Date(weekStart()+i*86400000+43200000);let done=trained.has(dayKey(d));return `<div>${w}<b class="${done?'done':dayKey(d)===dayKey(Date.now())?'today':''}">${done?icon(15):Number(dayKey(d).slice(-2))}</b></div>`}).join('')}</div><small>${data.sets} เซตเวท · ${fmt(data.minutes)} นาที</small>`+(extra?disclose('เซตและท่าที่ทำครบ',extra):'')+more+end
}
const states=['ข้อมูลไม่เพียงพอ','พร้อมฝึก','ควรติดตาม','ควรปรับการฝึก','ควรพักและประเมิน']
function recoveryCard(){
 let [n,t]=statusNow()
 return card(icon(6)+' การฟื้นตัว',page===0?go(6,'ดูรายละเอียด',-1):'')+`<span class="pill ${n===1?'positive':n>1?'danger':''}">${states[n]}</span><p class="hint">${t}</p>`+(medicalGate(S.p)?btn('บันทึกผลประเมินจากผู้เชี่ยวชาญ','medicalReviewForm()','link'):'')+(painPending()?btn('ประเมินอาการซ้ำ','reviewPain()','primary'):page===0?go(2,act()?'บันทึกระหว่างฝึก':'ดูแผนก่อนฝึก',-1,''):'')+end
}
function bars(rows){
 const cs=coverage(rows,S.p).filter(c=>c.d).sort((a,b)=>b.d-a.d)
 return cs.slice(0,6).map((c,i)=>`<div class="between hint"><span>${c.name}</span>${c.d} เซต</div><div class="bar"><i class="${i%2?'green':''}" style="width:${c.d/cs[0].d*100}%"></i></div>`).join('')||small('ยังไม่มีเซต')
}
function gap(){return S.logs.length&&Date.now()-S.logs.at(-1).time>=S.p.daysOff*86400000}
function lineup(d){
 if(!d.xs.length)return routine(d)
 return d.xs.map(x=>`<details class="move"><summary>${exercise(x.id,muscles[db[x.id].main])}<b>${x.n} × ${range(x)}</b></summary>
 <div>${equipment[db[x.id].eq]} · พัก ${duration(x.rest)} นาที:วินาที${x.w?' · วอร์ม '+x.w+' เซต':''}${x.top&&directLoad(x.id)?' · ลดน้ำหนักหลังเซตแรก':''}
 ${small('ความหนัก RPE '+x.rpe+' · เหลือแรงประมาณ '+targetRirText(x.rpe)+' ครั้ง')}</div></details>`).join('')+planNotes(d)
}
function home(){
 const [state,reason]=statusNow(),d=act()||today(),c=act()?.c||S.plan.c,week=weekLogs()
 const g=medicalGate(S.p)
 return '<div class="stack dashboard">'+card('', '', 'todayCard')+
 '<div class="todayMeta">'+small(act()?'กำลังฝึก':'ชุดฝึกถัดไป')+'<span>≈ '+minutes(d.xs)+' นาที</span></div>'+
 '<h2 class="todayName">'+esc(d.name)+'</h2>'+small(kind(c)+(c.ease!=='ปกติ'?' · '+c.ease:''))+
 '<div class="todayStats"><strong>'+d.xs.length+' <small>ท่า</small></strong><strong>'+count(d.xs)+' <small>เซต</small></strong></div>'+
 (state>=2?warn(esc(reason)):'<div class="recoveryRow"><span class="pill '+(state===1?'positive':'')+'">'+states[state]+'</span>'+go(6,'การฟื้นตัว',-1,'link')+'</div>')+daySummary()+
 (g?btn('บันทึกผลประเมินจากผู้เชี่ยวชาญ','medicalReviewForm()','primary'):painPending()?btn('ประเมินอาการซ้ำ','reviewPain()','primary'):btn(act()?'ฝึกต่อ':'เริ่มฝึก',act()?'openPage(2)':'start()','primary',12))+
 '<div class="todayUtilities">'+btn('เช็กความพร้อม','openCheck()','link',6)+btn('เดิน / วิ่ง','cardioForm()','link',12)+go(10,'1RM',23,'link')+'</div>'+end+
 (S.next?warn('รอบถัดไป · '+esc(S.next.name)+' '+desc(S.next.c)):'')+
 (S.until>Date.now()?warn('เลื่อนนัดฝึกถึง '+date(S.until)):'')+
 (gap()?warn('เว้นช่วงฝึกนาน แนะนำเลือก “กลับมาฝึก” ในหน้าโปรแกรม'):'')+
 '<div class="grid dashboardGrid"><div class="stack">'+card('ท่าฝึกวันนี้',act()?go(2,'บันทึกต่อ',-1,'link'):go(3,'แก้ไข',3,'link'))+lineup(d)+end+'</div>'+
 '<div class="stack">'+weekly(week,disclose('สถิติการฝึก',small('โหลดภายนอก (กก. × ครั้ง)')+'<h2>'+fmt(externalVolume(attempts(week)))+'</h2>'+bars(recorded(week))+trend(selected,true)+go(5,'ดูทั้งหมด',-1,'link')))+
 card('กล้ามเนื้อเน้น',go(1,'ปรับแผน',-1,'link'))+priorityPanel(S.plan,S.idx,false)+end+'</div></div>'+
 '</div>'
}

function plans(){
 const c=S.plan.c
 return '<div class="stack">'+card('แผนที่ใช้อยู่',go(3,'แก้ไข'))+'<h2 class="accent">'+esc(S.plan.name)+'</h2>'+small(kind(c)+' · '+desc(c))+priorityPanel(S.plan,S.idx)+
 (S.next?warn('รอบถัดไป · '+esc(S.next.name)+' '+desc(S.next.c))+btn('ยกเลิกแผนรอ','S.next=null;save();render()'):'')+
 actions(S.plan.days.map((d,i)=>btn(esc(d.name),'selectDay('+i+')',S.idx===i?'selected':'' )).join(''))+
 small('เลือกวันเพื่อเปลี่ยนลำดับเริ่มต้น · วันถัดไปจะเลื่อนไปเมื่อบันทึกเสร็จ')+end+
 card('ปรับแผนฝึก')+small('เป้าหมาย '+esc(S.p.goal)+' · กล้ามเนื้อเน้น '+focusName(focusIndex(S.p))+' • ตรวจแผนใหม่ก่อนยืนยัน')+actions(btn('ใช้ตัวเลือกตามเป้าหมาย','suggestConfig()','link'))+'<div class="form">'+sel('รูปแบบ',c.mode,[['H',kind(config)],['P','Powerbuilding']],'preview()','mode')+sel('วันต่อสัปดาห์',c.days,[1,2,3,4,5],'preview()','days')+sel('เวลาฝึกต่อวัน (นาที)',c.cap,[15,20,30,45,60],'preview()','cap')+sel('ตาราง',c.kind,['ปกติ',['ยืดหยุ่น','ยืดหยุ่น · Flexible'],['ประคอง','ประคอง · Survival']],'preview()','kind')+sel('ความหนัก',c.ease,['ปกติ',['ลดโหลด','ลดโหลด · Deload'],'กลับมาฝึก'],'preview()','ease')+'</div>'+disclose('ตัวเลือกเพิ่มเติม',planShortcuts()+sel('การนับวันและเวลา • มีผลทันที',S.p.scope,[['all','รวมเวทและคาร์ดิโอ'],['weights','เฉพาะเวท']],"pref('scope',this.value);preview()")+'<div id="optionalRest"><label class="check"><input type="checkbox" id="extraRest" onchange="preview()" '+(c.extraRest?'checked':'')+'>ใช้เวลาที่เหลือเพิ่มพัก 60 วินาทีในท่าหลายข้อเมื่อยังไม่เกิน 60 นาที</label></div>')+'<small id="capNote" hidden>เวลาต่ำกว่า 45 นาที: ใช้ตารางประคอง</small><div id="compare"></div>'+end+card('โปรแกรมที่บันทึกไว้',pill(S.saved.length+' แผน'))+disclose('เปิดรายการและสำรองแผน',btn('บันทึกสำเนาแผนนี้','copyPlan()','',16)+S.saved.map((v,i)=>`<div class="entry"><b>${esc(v.name)}</b>${small(desc(v.c))}${actions(btn('เปรียบเทียบ','compareSaved('+i+')')+btn('ลบ','removeSaved('+i+')','danger'))}</div>`).join(''))+end+'</div>'
}
function selectDay(i){if(act())return toast('กำลังฝึกอยู่ กรุณาจบหรือยกเลิกครั้งนี้ก่อน');S.idx=i;S.until=0;save();openPage(2)}
function suggestConfig(){
 $('#mode').value=S.p.goal==='พัฒนาแรง'?'P':'H'
 $('#kind').value=S.p.goal==='รักษาระดับ'?'ประคอง':'ปกติ'
 preview()
}
function planningPrefs(){return {...S.p,priorityBlocked:recovery(S.logs,S.p)[0]>=2}}
function preview(){
 let c={mode:$('#mode').value,days:+$('#days').value,cap:+$('#cap').value,kind:$('#kind').value,ease:$('#ease').value}
 const kindInput=$('#kind')
 if(c.cap<45){if(!kindInput.disabled)kindInput.previous=c.kind;c.kind='ประคอง';kindInput.value=c.kind}
 else if(kindInput.disabled&&kindInput.value==='ประคอง')c.kind=kindInput.value=kindInput.previous||'ปกติ'
 kindInput.disabled=c.cap<45
 $('#capNote').hidden=c.cap>=45
 $('#optionalRest').hidden=c.cap!==60
 c.extraRest=c.cap===60&&$('#extraRest').checked
 pending=generate(c,planningPrefs());$('#compare').innerHTML=compare(pending)
}
function bestDay(plan){
 let recent=recorded(S.logs.filter(l=>Date.now()-l.time<S.p.recent*3600000)),a=plan.days.map(d=>d.xs.length?sum(d.xs.map(x=>recent.filter(r=>db[r.id].main===db[x.id].main).length+(recent.some(r=>r.id===x.id)?5:0))):Infinity)
 return Math.max(0,a.indexOf(Math.min(...a)))
}
function compare(plan,savedIndex=-1){
 const c=plan.c,b=bestDay(plan),recent=coverage(recorded(S.logs.filter(l=>Date.now()-l.time<S.p.recent*3600000)),S.p).filter(m=>m.d)
 const overview=[S.plan,plan].map((v,i)=>{const days=upcoming(v,i?b:S.idx);return '<div class="compareSide"><small>'+(i?'แผนใหม่':'แผนปัจจุบัน')+'</small><b>'+esc(v.name)+'</b><small>'+v.c.days+' วัน · '+v.c.cap+' นาที/วัน</small><strong>'+planned(days).length+' เซต</strong><small>≈ '+sum(days.map(d=>minutes(d.xs)))+' นาที/รอบ</small></div>'}).join('')
 return '<section class="previewPanel"><h3>ตัวอย่างแผนใหม่</h3><div class="comparePair">'+overview+'</div>'+planFacts(plan)+
 (c.kind!=='ปกติ'?small(c.kind==='ประคอง'?'ตารางประคอง · ไม่เกิน 3 ท่าต่อครั้ง':'ตารางยืดหยุ่น · วนตามลำดับ'):'')+
 (c.ease!=='ปกติ'?warn('ลดเซตและ RPE ชั่วคราว · ประเมินใหม่ก่อนกลับแผนปกติ'):'')+
 '<h3 class="dayListTitle">ชุดฝึก</h3>'+plan.days.map(d=>'<details class="previewDay"><summary><span>'+esc(d.name)+'</span><small>'+count(d.xs)+' เซต · ≈ '+minutes(d.xs)+' นาที</small></summary>'+routine(d)+'</details>').join('')+
 '<div class="previewActions">'+btn('ใช้แผนนี้','switchPlan(false,'+savedIndex+')','primary')+btn(act()?'หลังจบครั้งนี้':'เริ่มรอบถัดไป','switchPlan(true,'+savedIndex+')')+'</div>'+
 disclose('รายละเอียดการจัดแผน',small(c.mode==='H'?'เน้นกล้ามเนื้อ เพิ่มครั้งก่อนเพิ่มน้ำหนัก':'เน้นแรงใน Squat, Bench และ Deadlift ใช้ช่วงครั้งต่ำในท่าหลัก')+small('ฝึกตรงใน '+S.p.recent+' ชม. ล่าสุด · '+(recent.map(m=>m.name+' '+m.d+' เซต').join(', ')||'ยังไม่มี'))+small('เสนอเริ่ม '+esc(plan.days[b].name)+' เพื่อลดการฝึกซ้ำ')+small('สลับแผนจะเก็บแผนเดิมและประวัติไว้ · รอบสิ้นสุดเมื่อวนครบชุดฝึก'))+'</section>'
}

function compareSaved(i){modal('เปรียบเทียบโปรแกรม',compare(S.saved[i],i))}
function copyPlan(){let name=prompt('ชื่อโปรแกรม',S.plan.name+' (สำเนา)');if(name?.trim()){S.saved.push({...clone(S.plan),name:name.trim().slice(0,80)});if(!save()){S.saved.pop();return}toast('บันทึกสำเนาในหน้าโปรแกรมแล้ว');render()}}
function removeSaved(i){removeEntry('saved',i)}
function switchPlan(later,savedIndex=-1){
 const candidate=savedIndex<0?pending:S.saved[savedIndex]
 if(!candidate)return
 if(act()&&!later)return alert('มีรายการฝึกค้าง ให้จบครั้งนี้ก่อน หรือเลือกเริ่มรอบถัดไป')
 const problems=candidate.days.flatMap(d=>{
  const why=d.xs.flatMap(x=>restrictions(x.id,S.p).map(t=>db[x.id].name+' — '+t))
  if(!d.xs.length)why.push('ไม่มีท่าฝึก',...(d.miss||[]))
  if(minutes(d.xs)>candidate.c.cap)why.push('ใช้เวลาประมาณ '+minutes(d.xs)+' นาที เกินกรอบ '+candidate.c.cap+' นาที')
  return why.map(t=>d.name+' • '+t)
 })
 if(problems.length)return alert(problems.join('\n'))
 if(!validPlan(candidate,S.p))return alert('แผนไม่ผ่านการตรวจโครงสร้าง')
 const m=priorityReport(candidate,S.p,bestDay(candidate))
 if(!confirm((m.ft&&(m.freq<m.ft||m.d<m.dt)?'แผนยังไม่ครบเป้ากล้ามเนื้อเน้น • ':'')+'ยืนยันใช้ '+candidate.name+' • '+desc(candidate.c)+' '+(later?'รอบถัดไป':'ตอนนี้')+'?'))return
 const old=S
 S={...S,saved:[...S.saved]}
 if(later)S.next={...clone(candidate),afterSession:!!act()};else install(candidate)
 if(!save()){S=old;return}
 openPage(0)
}
function install(v){S.saved.push(clone(S.plan));S.plan={...clone(v),version:uid()};S.editor=null;S.idx=bestDay(v);S.next=null;S.until=0;S.undo=[];S.redo=[];S.round=0}
function advance(){S.idx=(S.idx+1)%S.plan.days.length;S.round=(S.round||0)+1;S.until=0;if(S.round>=S.plan.days.length){S.round=0;if(S.next){if(!validPlan(S.next,S.p)){alert('แผนที่รอไว้ขัดกับข้อจำกัดใหม่ โปรดเลือกแผนอีกครั้ง');S.next=null}else install(S.next)}}}
function checkpoint(){S.undo.push(clone(S.editor));S.undo=S.undo.slice(-24);S.redo=[]}
function undo(back){let a=back?S.undo:S.redo,b=back?S.redo:S.undo;if(!a.length)return toast('ไม่มีรายการ');b.push(S.editor);S.editor=a.pop();ed=Math.min(ed,S.editor.days.length-1);save();render()}
const editing=()=>S.editor.days[ed]
function alter(fn){checkpoint();fn();save();render()}
function property(i,key,value){let x=editing().xs[i];handset.editor=i;if(key==='lo'&&value>x.hi||key==='hi'&&value<x.lo)return alert('ช่วงครั้งไม่ถูกต้อง'),render();alter(()=>{x[key]=value;if(x.n===1)x.top=false})}
function move(i,j){let xs=editing().xs;handset.editor=j;if(j>=0&&j<xs.length&&i!==j)alter(()=>xs.splice(j,0,...xs.splice(i,1)))}
function resetPlan(){if(confirm('คืนแผนมาตรฐานตามการตั้งค่าปัจจุบัน? ประวัติฝึกยังอยู่'))alter(()=>{S.editor=generate(S.editor.c,planningPrefs());ed=0})}
function rename(day){let v=day?editing():S.editor,name=prompt('ชื่อใหม่',v.name);if(name?.trim())alter(()=>v.name=name.trim().slice(0,80))}
function saveDay(){const name=prompt('บันทึกชุดฝึกเป็น',editing().name);if(name?.trim()){S.workouts.push({...clone(editing()),name:name.trim().slice(0,80)});if(save())toast('บันทึกชุดฝึกแล้ว');render()}}
function loadDay(i){if(confirm('แทนที่วันฝึกที่เลือกด้วยสำเนานี้?'))alter(()=>S.editor.days[ed]=clone(S.workouts[i]))}
function editor(){
 const d=editing(),c=S.editor.c
 return card(esc(S.editor.name),btn('เปลี่ยนชื่อ','rename(false)','link',3))+small(desc(c))+priorityPanel(S.editor,Math.min(S.idx,S.editor.days.length-1),false)+
 actions(btn('สร้างโปรแกรมใหม่',"newPlan()")+btn('คัดลอกโปรแกรม',"S.saved.push(clone(S.editor));save();toast('เก็บสำเนาแล้ว')")+btn('คืนค่ามาตรฐาน','resetPlan()')+btn('ย้อนกลับ','undo(true)')+btn('ทำซ้ำ','undo(false)'))+
 actions(S.editor.days.map((d,i)=>btn(esc(d.name),`ed=${i};render()`,i===ed?'selected':'')).join(''))+line+
 '<div class="between"><h2>'+esc(d.name)+'</h2>'+btn('แก้ชื่อวัน','rename(true)','link',3)+'</div>'+
 actions(btn('บันทึกสำเนาวันนี้','saveDay()')+btn('ล้างท่าของวันนี้',"if(confirm('เริ่มชุดฝึกว่าง?'))alter(()=>editing().xs=[])"))+
 (S.workouts.length?'<details><summary>ชุดฝึกที่บันทึก</summary>'+S.workouts.map((a,i)=>actions(btn('ใช้ '+esc(a.name),'loadDay('+i+')')+btn('ลบ',`if(confirm('ลบชุดนี้?')){S.workouts.splice(${i},1);save();render()}`,'danger'))).join('')+'</details>':'')+
 stats([['ท่าฝึก',d.xs.length],['เซตจริงตามแผน',count(d.xs)],['นาทีโดยประมาณ',minutes(d.xs)+' / '+c.cap]])+
 (minutes(d.xs)>c.cap?warn('เกินเวลาที่เลือก ลดท่าเสริมก่อนเริ่มฝึก')+btn('ปรับให้พอดี',`if(confirm('ตัดท่าท้ายหรือลดเซต?'))alter(()=>fit(editing().xs,S.editor.c.cap))`):'')+
 disclose('รายละเอียดและวิธีแก้แผน',small('เซตวอร์มเป็นค่าตั้งต้น เพิ่มตามโหลด ความคุ้นเคย และคำแนะนำผู้เชี่ยวชาญ; ถ้าเกินเวลา ให้ลดท่าเสริมหรือเปลี่ยนแผน ไม่ตัดวอร์มเพื่อไล่เวลา')+small(coverage(planned([d]),S.p).filter(m=>m.d).map(m=>m.name+' '+m.d).join(' · ')+' เซตตรง')+small('บันทึกอัตโนมัติ · ลากการ์ดหรือใช้ปุ่มเลื่อนเพื่อจัดลำดับ แผนที่แก้ไม่มีผลกับครั้งที่เริ่มแล้ว'))+
 d.xs.map((x,i)=>{
 let f=(label,k,min,max,step=1)=>inp(label,x[k],`property(${i},'${k}',this.value===''?'':+this.value)`,min,max,step,k==='kg')
 return `<div class="entry" draggable="true" ondragstart="editDrag=${i};this.classList.add('drag')" ondragend="this.classList.remove('drag')" ondragover="event.preventDefault()" ondrop="event.preventDefault();move(editDrag,${i})"><div class="between">${exercise(x.id)}${btn('เปลี่ยนท่า','pick('+i+')','link',13)}</div>
 ${allowed(x.id,S.p)?'':warn(esc(restrictions(x.id,S.p).join(' • ')))}
 <div class="form compact">${f('วอร์ม','w',0,8)+f('เซตฝึก','n',1,15)+f('ครั้งต่ำสุด','lo',1,60)+f('ครั้งสูงสุด','hi',1,60)+f('RPE / RIR ≈ '+targetRirText(x.rpe),'rpe',5,10,.5)+f('พัก (วิ.)','rest',15,600)+f(loadLabel(x.id),'kg',0,1500,.001)}</div>
 ${loadHint(x.id)}${stepField(x.id)}${directLoad(x.id)&&x.n>1?check('Top Set + Back-off · ลด '+S.p.drop+'% เพิ่ม 2 ครั้ง ลด RPE 0.5',x.top,"property("+i+",'top',this.checked)"):""}
 ${actions((i?btn('เลื่อนขึ้น',`move(${i},${i-1})`):'')+(i<d.xs.length-1?btn('เลื่อนลง',`move(${i},${i+1})`):'')+btn('ลบ',`alter(()=>editing().xs.splice(${i},1))`,'danger',19))}</div>`
 }).join('')+actions(btn('เพิ่มท่าฝึก','pick(-1)','primary',16)+btn('ใช้ฉบับร่าง','applyEditor()'))+end
}
function newPlan(){let name=prompt('ตั้งชื่อโปรแกรมใหม่ โดยใช้จำนวนวันและเวลาของแผนปัจจุบัน');if(!name?.trim())return;if(act())return toast('กรุณาจบครั้งที่ค้างก่อน');let v=generate(S.editor.c,planningPrefs());v.name=name.trim().slice(0,80);v.days.forEach(d=>{d.xs=[];d.miss=[]});checkpoint();S.editor=v;ed=0;save();render()}
function info(id){let d=db[id];return small('อุปกรณ์ • '+esc([equipment[d.eq],setupLabel(id)].filter(Boolean).join(' • ')))+small(d.pattern+' · ช่วงเคลื่อนไหว '+d.rom+' · '+d.stable+' · ภาระล้า '+['','ต่ำ','กลาง','สูง'][d.stress])}
function pick(i,inSession=false,any=false){
 let d=inSession?act():editing(),x=d.xs[i],c=inSession?d.c:S.plan.c
 let list=x&&!any?choices(x.id,c,S.p):keys.filter(id=>allowed(id,S.p)&&!d.xs.some(t=>t.id===id))
 list=list.filter(id=>!d.xs.some(t=>t.id===id))
 modal(x?'เปลี่ยน '+db[x.id].name:'เพิ่มท่าฝึก',(x?info(x.id)+small('ประเมินน้ำหนักใหม่ทุกครั้ง · ไม่มีการโอนน้ำหนักข้ามท่า'):'')+
 (!list.length?warn('ไม่มีตัวเลือกที่ตรงข้อจำกัด'):'')+
 list.map(id=>{
 let t=x?tier(x.id,id,c):0,v=prescribe(id,c,S.p)
 return '<div class="entry">'+exercise(id)+info(id)+(x?'<p>'+['เปลี่ยนเอง · คนละเป้าหมาย','ระดับ 1 · กล้ามเนื้อและรูปแบบตรงกัน','ระดับ 2 · กล้ามเนื้อหลักเหมือนกัน แต่ระยะ ท่าหรือการพยุงอาจต่างกัน','ระดับ 3 · ทดแทนได้บางส่วน รูปแบบการเคลื่อนไหวหรือการเพิ่มแรงต้านต่างกัน'][t]+'</p>'+small(c.mode==='P'?'ความแข็งแรงในท่าเดิมอาจไม่พัฒนาเท่าการซ้อมท่าเดิม':'ความหนักและเทคนิคอาจต่างจากเดิม'):'')+actions(btn('เลือก · '+v.n+' × '+range(v)+' · RPE '+v.rpe+' · พัก '+v.rest+' วิ.',`choose(${i},'${id}',${inSession})`))+'</div>'
 }).join('')+(x&&!any&&!inSession?btn('เลือกเองจากคลังทั้งหมด','pick('+i+',false,true)'):''))
}
function choose(i,id,inSession){
 const d=inSession?act():editing(),x=d.xs[i],c=inSession?d.c:S.plan.c,v=prescribe(id,c,S.p)
 if(x&&[0,3].includes(tier(x.id,id,c))&&!confirm('ท่านี้แทนได้ไม่ครบทุกเป้าหมาย ยืนยันเปลี่ยน?'))return
 if(inSession){
 if(requiredGear(id).length&&!confirm('ยืนยันอุปกรณ์พร้อม: '+setupLabel(id)+'?'))return
 if(x?.sets.some(s=>s.done))return alert('มีเซตบันทึกแล้ว ให้ข้ามส่วนที่เหลือแล้วเพิ่มท่าใหม่')
 let ar=d.xs.slice();ar.splice(i<0?ar.length:i,i<0?0:1,{...live(v),goalSets:x?(x.goalSets??x.n):0})
 if(activeMinutes(ar)+d.already>c.cap)return alert('เกินเวลา ลองข้ามท่าเสริมก่อน')
 d.xs=ar
 if(phone()){handset.move=i<0?ar.length-1:i;handset.set=-1}
 }else{checkpoint();d.xs.splice(i<0?d.xs.length:i,i<0?0:1,v)}
 dlg.close();if(inSession)saveLive();else save();render()
}
function library(){
 return '<div class="form">'+txt('ค้นหาชื่อท่าหรืออุปกรณ์',filter,'filter=this.value;listLibrary()')+sel('กล้ามเนื้อหลัก',groupFilter,[[-1,'ทั้งหมด'],...muscles.map((m,i)=>[i,m])],'groupFilter=+this.value;listLibrary()')+'</div><div id="lib" class="library">'+libraryRows()+'</div>'
}
function listLibrary(){$('#lib').innerHTML=libraryRows()}
function libraryDetail(id){
 const d=db[id]
 return info(id)+stepField(id)+small('หลัก / หลักร่วม · '+(d.primary??[d.main]).map(i=>muscles[i]).join(', '))+small('รองโดยประมาณ · '+(d.other.map(i=>muscles[i]).join(', ')||'—'))+small(esc(d.taxonomyNote??'ท่ากำหนดเอง ยังไม่ยืนยันการจัดกลุ่มกล้ามเนื้อ'))+check('ท่าโปรด',S.p.fav.includes(id),`toggle('fav','${id}',this.checked)`)+check('งดท่านี้',S.p.excluded.includes(id),`toggle('excluded','${id}',this.checked);listLibrary()`)+(allowed(id,S.p)?btn('ดูสถิติท่านี้',`selected='${id}';openPage(5)`,'link',5):warn(esc(restrictions(id,S.p).join(' • '))))
}
function expandMove(node,id){
 if(node.open&&!node.dataset.ready){
  node.insertAdjacentHTML('beforeend',libraryDetail(id))
  node.dataset.ready='1'
 }
}
function libraryRows(){
 const needle=filter.toLowerCase().trim(),compact=phone()
 return keys.filter(k=>{
  const d=db[k]
  return (groupFilter<0||(d.primary??[d.main]).includes(groupFilter))&&(d.name+' '+equipment[d.eq]+' '+d.pattern+' '+requiredGear(k).map(gearName).join(' ')).toLowerCase().includes(needle)
 }).map(id=>{
  if(compact)return card('','','foldCard')+`<details class="sectionFold" ontoggle="expandMove(this,'${id}')"><summary>${exercise(id)}</summary></details>`+end
  return card('')+exercise(id)+line+libraryDetail(id)+end
 }).join('')||'ไม่พบท่าฝึก'
}
function toggle(k,v,on){S.p[k]=on?[...new Set([...S.p[k],v])]:S.p[k].filter(x=>x!==v);save()}

const safety='หากเจ็บผิดปกติ ปวดข้อรุนแรง บวม หรือขยับไม่ได้ ให้หยุดท่าที่เกี่ยวข้องและรับการประเมินจากผู้เชี่ยวชาญ'
function checklist(k){
 let a=act()?.[k]||[]
 return '<div class="form">'+fields.map((f,i)=>sel(f,a[i]||0,[[0,'ยังไม่ระบุ'],...Array.from({length:i===8?10:5},(_,j)=>[j+1,j+1+(j===0?' · ต่ำ':j===(i===8?9:4)?' · สูงมาก':'')])],`checkUpdate('${k}',${i},+this.value)`)).join('')+'</div>'+small(safety)
}
function recommend(x,c){
 if(painPending()||act()?.hurt||gap())return [gap()?'ประเมินใหม่หลังเว้นฝึก':statusNow()[1]]
 const last=S.logs.findLast(l=>l.xs.some(t=>t.id===x.id))
 const index=(act()?.xs??today().xs).indexOf(x)
 if(last&&index>=0&&last.xs.findIndex(v=>v.id===x.id)!==index)return ['ลำดับท่าเปลี่ยน • เก็บข้อมูลรอบใหม่']
 return advice(x,S.logs,{...S.p,focus:muscleIds.indexOf((act()?act().focusSpec:S.plan.focusSpec)?.id)},c)
}
function applyAdvice(i){
 let x=today().xs[i],[reason,kg,n]=recommend(x,S.plan.c)
 if(!kg&&!n||kg===x.kg||act())return
 let tmp=clone(today().xs)
 if(n)tmp[i].n+=n;else tmp[i].kg=kg
 if(tmp[i].n>15||minutes(tmp)>S.plan.c.cap)return alert('เกินจำนวนเซตหรือเวลา ให้แก้โปรแกรมก่อน')
 if(confirm(reason+' ยืนยันปรับแผน?')){
  const before=S
  S={...S,plan:clone(S.plan),p:clone(S.p),trail:[...S.trail,{time:Date.now(),id:x.id,reason,rule:'3.1',state:'accepted',source:S.logs.at(-1)?.id,proposal:kg??n}]}
  if(n)S.p.changes[x.id]=Date.now()
  S.plan.version=uid();today().xs=tmp
  if(!save())S=before
  render()
 }
}
function lighten(){
 if(act())return
 const d=today(),temp=clone(d.xs),base=count(temp),fraction=statusNow()[0]>=3?.25:0
 const targetCount=Math.max(1,base-Math.round(base*fraction))
 while(count(temp)>targetCount){
  const x=temp.findLast(x=>x.n>1&&x.priority!=='essential')||temp.findLast(x=>x.n>1)
  if(x)x.n--
  else if(temp.at(-1).priority!=='essential')temp.pop()
  else break
 }
 for(const x of temp){x.rpe=Math.min(7,Math.max(5,x.rpe-1));x.kg='';x.top=false}
 if(!base||!confirm('เฉพาะครั้งนี้ • '+base+' → '+count(temp)+' เซต (ลดจริง '+fmt(100*(1-count(temp)/base))+'%) ลด RPE และประเมินโหลดใหม่?'))return
 start({...d,xs:temp})
}
function prep(){
 const d=today(),c=S.plan.c
 let recent=weekLogs(),same=recent.some(l=>dayKey(l.time)===dayKey(Date.now()))
 return card(esc(d.name),go(3,'แก้ไขแผน'))+small(desc(c)+' · ประมาณ '+minutes(d.xs)+' นาที')+(S.until>Date.now()?warn('เลื่อนไว้ถึง '+date(S.until)):'')+
 (same?warn('วันนี้บันทึกแล้ว โปรดตรวจเวลารวมและการฝึกซ้ำ'):'')+
 (S.p.injury||S.p.limit?warn(esc(S.p.injury+' '+S.p.limit)):'')+
 (gap()?warn('เว้นช่วงนาน ลองใช้แผนกลับมาฝึก'):'')+
 (recovery(S.logs,S.p)[0]>1?warn(recovery(S.logs,S.p)[1])+(recovery(S.logs,S.p)[0]<4?btn('ลดภาระเฉพาะครั้งนี้','lighten()','link'):''):'')+
 actions(btn('เริ่มฝึก','start()','primary',12))+disclose('กำหนดการฝึก',actions(btn('เลื่อน 1 วัน','S.until=Math.max(Date.now(),S.until)+86400000;save();render()')+btn('ข้ามชุดนี้',"if(confirm('ข้ามโดยไม่บันทึกและไม่ทบภาระฝึก?')){advance();save();render()}")))+
 line+routine(d)+disclose('คำแนะนำรายท่า ('+d.xs.length+')',d.xs.map((x,i)=>{const [r,k,n]=recommend(x,c);return '<div class="entry"><b>'+db[x.id].name+'</b><p>'+r+'</p>'+((k&&k!==x.kg||n)?btn('ยืนยันปรับแผน','applyAdvice('+i+')'):'')+'</div>'}).join(''))+end
}
function start(adjusted=null){
 if(readOnly)return
 if(medicalGate(S.p))return medicalReviewForm()
 if(act())return openPage(2)
 let d=adjusted||today(),c=adjusted?{...S.plan.c,ease:'ลดโหลด'}:S.plan.c,logs=weekLogs(),b=budget(scopeLogs(),c),already=b.minutes
 if(!b.same&&!b.left)return alert('ครบวันตามแผนสัปดาห์นี้แล้ว')
 if(painPending()){reviewPain();return}
 if(S.p.hold==='pain'||S.p.hold==='stop'||recovery(S.logs,S.p)[0]===4)return openCheck()
 if(gap()&&c.ease!=='กลับมาฝึก'){alert('เว้นฝึกนาน เลือกแผนกลับมาฝึกและประเมินความพร้อมใหม่');openPage(1);$('#ease').value='กลับมาฝึก';preview();return}
 if(gap()&&recovery(S.logs,S.p)[0]!==1)return openCheck()
 if(painPending()){reviewPain();return}
 if(S.p.hold==='reduce'&&c.ease==='ปกติ')return lighten()
 const heavy=d.xs.filter(x=>db[x.id].stress===3||big.includes(x.id)).map(x=>db[x.id].pattern)
 if(S.logs.some(l=>Date.now()-l.time<86400000&&l.xs.some(x=>heavy.includes(db[x.id].pattern)&&working(x).length))&&!confirm('มีท่าหนักรูปแบบเดียวกันใน 24 ชม. ล่าสุด ตรวจการฟื้นตัว เลื่อนหรือสลับชุดหากยังล้า ยืนยันว่าพร้อม?'))return
 if(!d.xs.length)return alert('วันนี้ยังไม่มีท่าฝึก กรุณาแก้ไขโปรแกรม'),openPage(3)
 const issues=d.xs.filter(x=>!allowed(x.id,S.p)).map(x=>db[x.id].name+' — '+restrictions(x.id,S.p).join(' • '))
 if(issues.length)return alert(issues.join('\n')),openPage(9)
 if(minutes(d.xs)+already>c.cap)return alert('วันนี้ใช้ไป '+already+' นาที แผนนี้ประมาณ '+minutes(d.xs)+' นาที รวมแล้วเกิน '+c.cap+' นาที'),openPage(3)
 if(!logs.some(l=>dayKey(l.time)===dayKey(Date.now()))&&nDays(logs)>=c.days)return alert('ครบจำนวนวันของสัปดาห์นี้แล้ว')
 if((gap()||S.until>Date.now()||recovery(S.logs,S.p)[0]>=2||already>0)&&!confirm((gap()?'เว้นช่วงนาน พิจารณาแผนกลับมาฝึก ':'')+(S.until>Date.now()?'เคยเลื่อนไว้ ':'')+(already?'ฝึกแล้ววันนี้ ':'')+recovery(S.logs,S.p)[1]+' ยืนยันเริ่มเมื่อพร้อม?'))return
 const setupsNeeded=d.xs.filter(x=>requiredGear(x.id).length)
 if(setupsNeeded.length&&!confirm('ยืนยันว่าอุปกรณ์และการติดตั้งพร้อมใช้งานอย่างปลอดภัยทุกท่า:\n'+setupsNeeded.map(x=>db[x.id].name+' — '+setupLabel(x.id)).join('\n')+'\nหากไม่พร้อม กดยกเลิก แล้วเลือกทดแทน/งดท่าในตัวแก้ไข'))return
 S.active={focusSpec:S.plan.focusSpec?clone(S.plan.focusSpec):null,gearConfirmed:setupsNeeded.map(x=>x.id),id:uid(),zone:'Asia/Bangkok',localDate:dayKey(Date.now()),planVersion:S.plan.version??1,snapshot:clone(d),status:'in_progress',name:d.name,c:clone(c),time:Date.now(),xs:d.xs.map(live),pre:[],post:[],already}
 if(!save()){S.active=null;return}openPage(2)
}
function loadLabel(id){
 return id==='ap'?'แรงช่วย (กก.)':db[id].eq===4?'ถ่วงเพิ่ม (กก.)':db[id].eq===1?'น้ำหนักรวม (กก.)':'น้ำหนัก (กก.)'
}
function pairWeight(el){
 const n=Number(el.value)
 el.nextElementSibling.textContent=!el.value?'':n>0&&el.checkValidity()?'รวมสองข้าง '+Number((2*n).toFixed(3))+' กก. · กรอกยอดนี้ในช่องน้ำหนักรวม':'ตรวจน้ำหนักต่อข้าง'
}
function loadHint(id){
 return id==='ap'?small('กรอกแรงช่วยของเครื่อง ยิ่งมากยิ่งเบา ไม่นับในปริมาณยกหรือ 1RM'):db[id].eq===4?small('กรอก 0 หากไม่ถ่วงน้ำหนัก ไม่ต้องบวกน้ำหนักตัว'):db[id].eq===1?small('กรอกน้ำหนักรวมต่อครั้ง เช่น ข้างละ 10 กก. ยกพร้อมกัน 2 ข้าง กรอก 20 · สลับแขนให้กรอก 10 และรวมครั้งสองข้าง ตรวจหน่วยของประวัติเดิมก่อนเทียบ')+'<details><summary>คำนวณดัมเบลสองข้าง</summary><label>กก. ต่อข้าง<input type="number" min="0.001" max="750" step="0.001" inputmode="decimal" oninput="pairWeight(this)"><output aria-live="polite"></output></label></details>':''
}
function historyText(x){return working(x).map(s=>setTag(s)+' '+s.kg+' × '+s.reps+(' • '+effortText(s))).join(' · ')}
function session(){
 if(!act())return prep()
 if(phone())return compactSession()
 let l=act(),n=attempts([l]).length,[status,reason]=statusNow()
 return '<div class="stack">'+card(esc(l.name),pill('ทำแล้ว '+n+' เซต · แผน '+adherence([l]).sets+' เซต'))+'<div id="elapsed"></div><div id="liveAdvice">'+(status>=2?warn(reason):small(reason))+'</div>'+
 small('RPE เซต / RIR: ช่องที่กรอกล่าสุดเป็นข้อมูลหลัก • เมื่อ RIR ≥4 ระบบไม่แปลงเป็นค่าที่แม่นยำ • ต่างจาก Session RPE ของทั้งครั้ง')+small('วอร์มทั่วไป '+S.p.base+' นาที แล้วไล่น้ำหนักตามเซตวอร์ม · กดจบพักเมื่อเริ่มเซตถัดไปเพื่อบันทึกเวลาจริง หากไม่กดจะแสดงว่าไม่ได้จับ · กรอกผลจริงก่อนกดเครื่องหมายถูก · RIR ≈ 10 − RPE')+
 (S.p.limit||S.p.injury?warn(esc(S.p.limit+' '+S.p.injury)):'')+
 '<details id="pre" '+(!l.pre.some(Boolean)&&!n?'open':'')+'><summary>เช็กความพร้อมก่อนฝึก</summary>'+checklist('pre')+'</details>'+end+
 l.xs.map((x,i)=>{
 let last=prior(S.logs,x.id,1).at(-1),d=db[x.id],a=recommend(x,l.c),workIndex=0
 return card('')+'<div class="between">'+exercise(x.id)+'<div class="row tight">'+(x.sets.some(s=>s.done)?'':btn('เปลี่ยนท่า',`pick(${i},true)`,'link',13))+btn(x.skip?'กลับมาฝึก':'ข้ามท่า',`skipMove(${i})`,'ghost')+'</div></div>'+
 (x.skip?small('ข้ามส่วนที่เหลือ · เก็บเซตที่ทำแล้ว'):'<p>'+pill('แผน '+x.n+' × '+range(x)+' · RPE '+x.rpe+' / RIR ≈ '+targetRirText(x.rpe))+' '+pill('พัก '+duration(x.rest))+'</p>'+
 (x.kg!==''?small('เริ่ม '+x.kg+' กก.'):'')+small('ครั้งก่อน · '+(last?historyText(last)+' กก. × ครั้ง @RPE':'ยังไม่มีบันทึก'))+'<small class="liveRule" data-move="'+i+'">'+(status===1?a[0]:reason)+'</small>'+
 (x.top&&directLoad(x.id)?'<p>เซตแรกตามแผน จากนั้นลด '+S.p.drop+'% เพิ่ม 2 ครั้งและลด RPE 0.5'+backText(x)+'</p>':'')+
 loadHint(x.id)+x.sets.map((s,j)=>{
 let field=(label,key,min,max,step=1)=>`<label>${label}<input aria-label="${d.name} เซต ${j+1} ${label}" type="number" inputmode="${step===1?'numeric':'decimal'}" min="${min}" max="${max}" step="${step}" value="${s[key]}" id="s${i}-${j}-${key}" oninput="logInput(this,${i},${j},'${key}')" onchange="if(!this.checkValidity()){this.value='';logInput(this,${i},${j},'${key}')}"></label>`
 return (s.done?small(setTag(s)+' · '+effortText(s)):btn('รูปแบบ / ผลเซต '+(j+1),`adjustSet(${i},${j})`,'link'))+`<div class="setrow ${s.done?'logged':''}"><span>${s.warm?'W':++workIndex}</span>${field(loadLabel(x.id),'kg',0,1500,.001)+field('ครั้ง','reps',1,500)+field('RPE เซต','rpe',1,10,.5)+field('RIR','rir',0,9,.5)}${btn('',`mark(${i},${j})`,s.done?'primary':'',15,s.done?'ยกเลิกเซต':'เสร็จเซต')+btn('',`deleteSet(${i},${j})`,'ghost',14,'ลบเซต')}</div>${s.done?small(s.warm?'วอร์มแล้ว':'<span id="rest'+i+'-'+j+'">'+restText(s)+'</span> · เป้า '+range(s.aim)+' @'+s.aim.rpe):''}`
 }).join('')+actions(btn('เซตฝึก',`addSet(${i},false)`,'',16)+btn('วอร์ม',`addSet(${i},true)`,'',16))+
 txt('หมายเหตุท่าฝึก',x.note,`act().xs[${i}].note=this.value;saveLive()`))+end
 }).join('')+card('สรุปหลังฝึก',btn('เพิ่มท่า','pick(-1,true)','link',16))+checklist('post')+
 actions(btn('จบและบันทึก','finish()','primary',15)+btn('ยกเลิกครั้งนี้','discard()','danger'))+end+'</div>'
}
function logInput(el,i,j,k){
 const s=act().xs[i].sets[j]
 if(s.done&&(s.left!=null||s.outcome==='skipped')){render();return}
 if(s.done&&(!el.checkValidity()||el.value===''&&['kg','reps'].includes(k))){s.done=false;if(S.timer?.i===i&&S.timer.j===j)stopTimer();const row=el.closest('.setrow,.recordGrid');row.classList.remove('logged');if(phone()){const group=$('.undoSet');if(group){group.className='primary';group.textContent='บันทึกเซต'}}else row.querySelector('button').classList.remove('primary')}
 const raw=el.value===''||!el.checkValidity()?'':+el.value
 if(k==='rpe'||k==='rir'){
  const prev=s.effortSource, prior=s[k]
  if(prev&&prev!==k&&raw!==''&&raw!==prior&&(s[prev]!==''||Number.isFinite(s.effortRaw))&&!confirm('ใช้ '+k.toUpperCase()+' ที่รายงานล่าสุดเป็นข้อมูลหลัก? ช่องอื่นเป็นค่าประมาณหรือไม่ทราบ')){el.value=prior;return}
  Object.assign(s,effortFields(k,raw))
  const other=k==='rpe'?'rir':'rpe',field=$('#s'+i+'-'+j+'-'+other)
  if(field)field.value=s[other]
  const status=$('#effortStatus');if(status)status.textContent=effortText(s)==='ไม่ระบุ'?'กรอก RPE หรือ RIR (ไม่บังคับ)':effortText(s)
 }else s[k]=raw
 saveLive()
}
let lastTap=null
function mark(i,j,redraw=true){
 if(readOnly)return
 let x=act().xs[i],s=x.sets[j]
 if(lastTap?.set===s&&performance.now()-lastTap.time<450)return
 lastTap={set:s,time:performance.now()}
 if(!s.done&&(s.kg===''||s.reps===''||!s.reps&&!['failed','skipped'].includes(s.outcome)))return toast('กรอกน้ำหนักและจำนวนครั้ง ใช้ 0 สำหรับน้ำหนักตัว')
 if(!s.done&&!allowed(x.id,S.p))return alert(db[x.id].name+' — '+restrictions(x.id,S.p).join(' • '))
 if(!s.done&&(joint(act())>1||medicalGate(S.p)||['pain','stop','rest'].includes(S.p.hold)||act().hurt)&&!confirm((medicalGate(S.p)?medicalText(medicalGate(S.p)):safety)+' ยืนยันบันทึกเฉพาะสิ่งที่ทำไปแล้ว?'))return
 const before=clone(act()),timer=clone(S.timer)
 s.done=!s.done;s.at=Date.now()
 if(s.done)s.outcome??='completed'
 else {delete s.outcome;s.convention='total';s.implements=1;s.left=s.right=null}
 if(!s.warm&&s.done&&s.outcome==='completed'&&joint(act())<=1&&!act().hurt&&!medicalGate(S.p)&&!['pain','stop','rest'].includes(S.p.hold))startTimer(i,j,x.rest)
 else if(s.done&&!s.warm)s.restMode='unknown'
 else if(S.timer?.i===i&&S.timer.j===j)stopTimer()
 if(!saveLive()){S.active=before;S.timer=timer;render();return}
 if(redraw)render()
}
function updateSets(x){x.w=x.sets.filter(s=>s.warm).length;x.n=x.sets.length-x.w;let i=0;for(let s of x.sets)if(!s.warm)s.aim=target(x,i++)}
function deleteSet(i,j){
 let x=act().xs[i];if(!x.sets[j].warm&&x.n===1)return toast('เหลือเซตเดียว ใช้ข้ามท่าแทน')
 if(x.sets[j].done&&!confirm('ลบเซตที่ทำแล้ว?'))return
 if(S.timer?.i===i){if(S.timer.j===j)stopTimer();else if(S.timer.j>j)S.timer.j--}
 x.sets.splice(j,1);updateSets(x);saveLive();render()
}
function activeMinutes(xs){
 return minutes(xs.filter(x=>!x.skip||working(x).length).map(x=>x.skip?{...x,n:working(x).length,w:x.sets.filter(s=>s.done&&s.warm).length}:x))
}
function skipMove(i){
 let x=act().xs[i];x.skip=!x.skip
 if(!x.skip&&activeMinutes(act().xs)+act().already>act().c.cap){x.skip=true;return toast('เกินเวลาตามแผน')}
 saveLive();render()
}
function addSet(i,w,redraw=true){
 let x=act().xs[i]
 if(w?x.w>=8:x.n>=15)return toast('ถึงจำนวนสูงสุด')
 if(w)x.sets.unshift(blank(x,true));else x.sets.push(blank(x))
 updateSets(x)
 if(activeMinutes(act().xs)+act().already>act().c.cap){if(w)x.sets.shift();else x.sets.pop();updateSets(x);return toast('เกินเวลาตามแผน ลองข้ามท่าเสริมก่อน')}
 if(w&&S.timer?.i===i)S.timer.j++
 saveLive();if(redraw)render()
}
function discard(){
 if(readOnly)return
 if(attempts([act()]).length)return finish()
 if(!confirm(joint(act())>1?'ยกเลิกการฝึกและเก็บเฉพาะคำเตือนปวดข้อไว้ประเมินซ้ำ?':'ลบบันทึกครั้งนี้ทั้งหมด?'))return
 const before=S
 S={...before,active:clone(act())}
 if(joint(act())>1)S.painEvent={time:act().time,peakPain:joint(act()),pre:[],post:[]}
 stopTimer();S.active=null
 if(!save(true)){restoreSession(before);return}
 openPage(0)
}
function restoreSession(before){
 S=before;dlg.close();render()
 if(S.timer)primeAudio()
}
function finish(){
 if(readOnly)return
 let l=act(),n=attempts([l]).length
 if(!n)return alert('ยืนยันอย่างน้อย 1 เซตฝึกก่อนบันทึก หรือเลือกยกเลิกครั้งนี้')
 if(l.xs.some(x=>x.sets.some(s=>!s.done&&(s.kg!==''||s.reps!==''||s.rpe!=='')))&&!confirm('มีเซตที่กรอกแล้วแต่ยังไม่ติ๊ก เซตเหล่านี้จะไม่ถูกรวมในสถิติ ยืนยันจบ?'))return
 let min=prompt('ยืนยันเวลาฝึกจริง (นาที) บันทึกเฉพาะเซตที่ติ๊กแล้ว '+n+' เซต',Math.max(1,Math.round((Date.now()-l.time)/60000)))
 if(min===null)return
 if(!Number.isInteger(+min)||+min<1||+min>1440)return alert('ใส่นาทีเต็ม 1–1440')
 // Stage only changed objects. Preserve the live workout and the original
 // rotation if storage fails, even when a queued plan would be activated.
 const before=S
 S={...before,active:clone(l),logs:[...S.logs],saved:[...S.saved]}
 stopTimer()
 const complete=adherence([l]).sets===adherence([l]).done
 const keep=!complete&&confirm('จบก่อนครบ • เก็บลำดับวันนี้ไว้ครั้งหน้า? กดยกเลิกเพื่อไปชุดถัดไป')
 S.logs.push({...act(),activeSeconds:activeSeconds(act()),min:+min,status:complete?'completed':'ended_early',finished:Date.now()});S.active=null;if(S.next?.afterSession&&validPlan(S.next,S.p))install(S.next);else if(!keep)advance()
 if(!save(true)){restoreSession(before);return}
 logDate=logQuery='';historyIndex=0;openPage(7);toast('บันทึกแล้ว '+n+' เซต · '+min+' นาที')
}
let audioCtx,audioCleanup
function primeAudio(){
 const t=S.timer
 if(readOnly||!S.p.sound||!t||t.expired){releaseAudio();return}
 try{
  if(t.paused!==null){audioCtx?.suspend().catch(()=>{});return}
  if(audioCleanup)releaseAudio()
  audioCtx??=new AudioContext()
  audioCtx.resume().catch(()=>{})
 }catch{releaseAudio()}
}
function releaseAudio(){
 clearTimeout(audioCleanup);audioCleanup=null
 const ctx=audioCtx;audioCtx=null
 if(ctx)try{ctx.close().catch(()=>{})}catch{}
}
function alarm(){
 toast('ครบเวลาพักแล้ว')
 if(S.p.sound&&audioCtx)try{
  const ctx=audioCtx,o=ctx.createOscillator(),g=ctx.createGain()
  o.frequency.value=880;g.gain.value=.12;o.connect(g);g.connect(ctx.destination)
  o.onended=()=>{if(audioCtx===ctx)releaseAudio()}
  // Also release a context if a suspended browser never delivers "ended".
  audioCleanup=setTimeout(()=>{if(audioCtx===ctx)releaseAudio()},2000)
  o.start();g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.7);o.stop(ctx.currentTime+.8)
 }catch{releaseAudio()}
 if(S.p.vibrate)try{navigator.vibrate?.([200,100,200])}catch{}
 if(S.p.notify)try{
  if('Notification' in window&&Notification.permission==='granted')new Notification('Liftday · ครบเวลาพักแล้ว',{tag:'liftday-rest'})
 }catch{}
}
function startTimer(i,j,sec){
 stopTimer()
 let now=Date.now()
 S.timer={id:uid(),i,j,sec,start:now,end:now+sec*1000,paused:null,expired:false}
 act().xs[i].sets[j].restMode='pending'
 primeAudio()
}
function stopTimer(manual=false){
 releaseAudio()
 const t=S.timer
 if(t&&act()){
  let s=act().xs[t.i]?.sets[t.j]
  if(s){
   s.rest=manual?Math.max(0,Math.round((Date.now()-t.start)/1000)):0
   s.restMode=manual?'measured':'unknown'
   let tag=$('#rest'+t.i+'-'+t.j)
   if(tag)tag.textContent=restText(s)
  }
 }
 S.timer=null;handset.extra=false;$('#timer').innerHTML=''
}
function timerAction(op){
 const t=S.timer;if(!t)return
 let now=Date.now()
 if(t.clockUncertain&&op!=='reset'&&op!=='end'&&op!=='skip')return alert('เวลาเครื่องไม่แน่นอน กรุณาจบพักหรือล้างเวลาก่อน')
 if(op==='end'||op==='skip')stopTimer(!t.clockUncertain)
 else if(op==='reset')stopTimer()
 else if(op==='pause'&&!t.expired){if(t.paused===null)t.paused=Math.max(0,t.end-now);else{t.end=now+t.paused;t.paused=null}}
 else if(typeof op!=='number')return
 else if(t.paused===null){if(t.expired&&op<=0)return;t.end=Math.max(now,(t.expired?now:t.end)+op*1000);t.expired=false}
 else t.paused=Math.max(0,t.paused+op*1000)
 primeAudio();saveLive();showTimer()
}
function showTimer(){
 let t=S.timer
 if(readOnly)return
 if(!t){$('#timer').innerHTML='';tick();return}
 if(phone())return mobileTimer()
 const controls=t.expired?[[15,'+15'],["'reset'",'ล้างเวลา']]:[[-15,'−15'],[15,'+15'],["'pause'",t.paused===null?'หยุดนับ':'นับต่อ'],["'reset'",'ล้างเวลา']]
 $('#timer').innerHTML='<b id="counter"></b>'+controls.map(([op,n])=>btn(n,'timerAction('+op+')')).join('')+btn(t.expired?'จบพัก':'จบพักก่อนเวลา',"timerAction('end')",'primary')
 tick()
}
// One deadline at a time. In the background only wake for the rest alarm.
// Wall-clock timestamps let the display catch up after a suspended tab.
let wake,clockBase={wall:Date.now(),mono:performance.now()}
function tick(){
 clearTimeout(wake)
 if(readOnly)return
 const now=Date.now(),t=S.timer,visible=!document.hidden
 const elapsed=visible&&page===2&&act()&&$('#elapsed')
 let delay=Infinity
 if(elapsed){
  const ms=Math.max(0,now-act().time),limit=act().c.cap-act().already
  if(ms>=limit*60000){
   if(!elapsed.firstElementChild)elapsed.innerHTML=warn('ครบเวลาแล้ว จบและบันทึกเมื่อพร้อม')
  }else{
   const text='เวลาฝึก '+duration(ms/1000)+' / '+limit+' นาที • เหลือ '+duration((limit*60000-ms)/1000)
   if(elapsed.textContent!==text)elapsed.textContent=text
   delay=1000-ms%1000
  }
 }
 if(t){
  const delta=(now-clockBase.wall)-(performance.now()-clockBase.mono)
  if(Math.abs(delta)>5000||now<t.start-1000){
   t.paused=Math.max(0,Math.min(t.sec*1000,t.end-now));t.clockUncertain=true
   clockBase={wall:now,mono:performance.now()};t.start=Math.min(now,t.start)
   saveLive();toast('เวลาเครื่องเปลี่ยน • หยุดนับ กรุณาตรวจเวลาหรือล้างเวลา')
   return showTimer()
  }
  const ms=t.paused??(t.end-now+delta),total=Math.max(0,now-t.start)
  if(!t.clockUncertain&&!t.expired&&ms<=0){
   // A frozen tab can wake before the queued storage event. Check the
   // small session journal before sounding an already-handled alarm.
   if(!writeBlocked)try{
    if(localStorage.getItem(liveKey)!==lastJournal){staleTab();return}
   }catch{}
   const notifyOnce=!t.alerted&&!t.clockUncertain
   t.expired=true;t.alerted=true
   if(!saveLive())return
   showTimer()
   // A restored or long-frozen tab still shows that rest is over, silently.
   if(t.paused===null&&now-t.end>60000)releaseAudio()
   else if(notifyOnce)alarm()
   return
  }
  if(visible){
   const counter=$('#counter')
   const text=t.clockUncertain?'เวลาไม่แน่นอน • ล้างเวลา':t.expired?'ครบแล้ว · พักรวม '+duration(total/1000):(t.paused!==null?'หยุดที่ ':'เหลือ ')+duration(Math.ceil(ms/1000))
   if(counter&&counter.textContent!==text)counter.textContent=text
   if(t.expired)delay=1000-total%1000
   else if(t.paused===null)delay=(ms-1)%1000+1
  }else if(!t.expired&&t.paused===null)delay=ms
 }
 if(Number.isFinite(delay))wake=setTimeout(tick,Math.min(2147483647,delay))
}

let weekOffset=0
function trend(id,brief=false){
 let rows=prior(S.logs,id,12).map(x=>[date(x.time,{day:'numeric',month:'short'}),id==='ap'||db[id].eq===4?0:Math.max(...working(x).map(epley)),historyText(x)]),vs=rows.filter(r=>r[1])
 if(brief)return '<p>'+db[id].name+'</p>'+small(vs.length<2?'ยังไม่มีค่าประมาณ 1RM ให้เทียบ 2 ครั้ง':'e1RM ไม่ปรับ RIR · '+fmt(vs.at(-2)[1])+' → '+fmt(vs.at(-1)[1])+' กก.')
 if(!rows.length)return '<p>ยังไม่มีประวัติของท่านี้</p>'
 const max=Math.max(...vs.map(r=>r[1]))
 return table(['วันที่',loadLabel(id)+' × ครั้ง @RPE','e1RM ไม่ปรับ RIR (กก.)'],rows.reverse().map(([d,v,h])=>[d,h,v?fmt(v)+'<div class="bar"><i style="width:'+v/max*100+'%"></i></div>':'—']))
}
// Calculator drafts are kept in memory only.
let rmKg='',rmReps='',rmSource='',rmRir=0
function rmValue(k,r){
 const kg=Number(k), reps=Number(r)
 if(!/^(?:[0-9]+|[0-9]*[.][0-9]{1,3})$/.test(k)||!(kg>=.01&&kg<=1500))return {error:'กรอกน้ำหนัก 0.01–1,500 กก. ทศนิยมไม่เกิน 3 ตำแหน่ง'}
 if(!/^\d+$/.test(r)||reps<1||reps>10)return {error:'กรอกจำนวนเต็ม 1–10 ครั้ง'}
 return {max:epley({kg,reps})}
}
function rmRecent(){
 const list=[]
 for(const l of S.logs.slice(-12).reverse()){
  for(const x of l.xs){
   if(x.id==='ap'||db[x.id].eq===4)continue
   const best=working(x).filter(s=>s.kg>=.01&&epley(s)).sort((a,b)=>epley(b)-epley(a))[0]
   if(best)list.push([best.kg+','+best.reps+','+list.length,db[x.id].name+' · '+best.kg+' × '+best.reps+' · '+date(l.time)])
  }
 }
 return list
}
function rmRead(source){
 const k=$('#rmKg'),r=$('#rmReps')
 if(source!==undefined){
  rmSource=source;rmRir=0;if($('#rmRir'))$('#rmRir').value='0'
  const [a,b]=source.split(',')
  k.value=a||'';r.value=b||''
 }else rmSource=''
 if($('#rmSource'))$('#rmSource').value=rmSource
 rmKg=k.value;rmReps=r.value
 $('#rmResult').innerHTML=rmOutput()
}
function calculator(){
 const recent=rmRecent()
 return '<div class="grid rm">'+card('น้ำหนักที่ยกได้',btn('ล้างค่า',"rmRead('')",'link'))+calcTools()+
 (recent.length?sel('เลือกเซตจาก 12 ครั้งฝึกล่าสุด',rmSource,[['','กรอกเอง'],...recent],'rmRead(this.value)','rmSource'):'')+
 `<div class="rmFields"><label>น้ำหนัก (กก.)<input id="rmKg" type="number" inputmode="decimal" min="0.01" step="0.001" max="1500" placeholder="เช่น 60" value="${esc(rmKg)}" oninput="rmRead()"></label>
 <label>จำนวนครั้ง<input id="rmReps" type="number" inputmode="numeric" min="1" max="10" step="1" placeholder="1–10" value="${esc(rmReps)}" oninput="rmRead()"></label></div>
 ${sel('RIR ที่คาดว่ายังทำได้',rmRir,[[0,'ไม่ปรับ (ค่าเดียวกับสถิติ)'],1,2,3],'rmRir=+this.value;this.closest(`article`).querySelector(`#rmResult`).innerHTML=rmOutput()','rmRir')}
 <p class="hint">การบวก RIR เป็นการจำลองที่มีความไม่แน่นอน ไม่เปลี่ยนสถิติเดิม · ใช้เฉพาะแรงต้านโดยตรง</p>
 <div id="rmResult" aria-live="polite" aria-atomic="true">${rmOutput()}</div>`+end+
 card('วิธีอ่านผล')+ '<p><a href="https://d-scholarship.pitt.edu/downloads/1783459d-701d-4643-abd9-7993c744c13c?locale=en#page=25" target="_blank" rel="noreferrer">ตารางสูตร Epley</a> · แอปใช้ 1/30 แทนค่าปัดเศษ 0.0333</p><p>1RM คือ น้ำหนักมากที่สุดที่ยกได้ 1 ครั้งในท่านั้น</p><p>สำหรับ 2–10 ครั้ง ใช้สูตร Epley เช่น 60 กก. × 5 ครั้ง ได้ประมาณ 70 กก.</p><p class="hint">ใช้กับท่าที่ทราบน้ำหนักที่ยกโดยตรง หากยังเหลือแรงหลายครั้ง ค่าประมาณอาจต่ำกว่าจริง ตารางเปอร์เซ็นต์ใช้เทียบตัวเลขเท่านั้น ไม่จำเป็นต้องลองยกสูงสุด</p>'+small('คำนวณจากค่าก่อนปัดเศษ · ไม่เปลี่ยนแผนหรือประวัติ')+go(5,'ดูสถิติ',5)+end+'</div>'
}

function progress(){
 const start=weekStart()+weekOffset*604800000,d=start+604800000
 const nextCoverage=coverage(planned(upcoming(S.plan,S.idx)),S.p)
 let logs=S.logs.filter(l=>l.time>=start&&l.time<+d),rows=recorded(logs),r=rows.filter(s=>s.rpe!==''),report=weekData(start),days=report.days,goal=weekOffset&&logs.length?logs.at(-1).c.days:S.plan.c.days
 return '<div class="stack progressStack">'+card('สัปดาห์ที่เลือก',go(10,'1RM',23,'link'))+small('เริ่ม '+date(start))+actions(btn('ก่อนหน้า','weekOffset--;render()')+btn('สัปดาห์นี้','weekOffset=0;render()')+(weekOffset?btn('ถัดไป','weekOffset++;render()'):''))+
 stats([['วันฝึก',days+' / '+goal],['มาฝึกตามวัน',percent(days,goal)],['เซตฝึก',rows.length],['โหลดภายนอก (กก. × ครั้ง)',fmt(externalVolume(attempts(logs)))],['เฉลี่ย RPE',r.length?fmt(sum(r.map(s=>s.rpe))/r.length):'—'],['นาที',report.minutes]])+small(S.p.scope==='all'?'วันและนาทีรวมเวทและคาร์ดิโอ · เซตและ RPE เฉพาะเวท':'นับเฉพาะเวท')+disclose('แนวโน้ม 4 สัปดาห์',fourWeeks(start))+
 adherenceView(logs)+disclose('วิธีนับสถิติ',small('สัปดาห์เริ่มวันจันทร์ นับวันฝึกเทียบเป้าปัจจุบันหรือแผนล่าสุดในสัปดาห์เก่า · ปริมาณยก = ผลรวม กก. × ครั้ง ของเซตฝึกที่ยืนยัน · ท่าน้ำหนักตัวนับเฉพาะน้ำหนักถ่วง ไม่รวมแรงช่วยหรือมวลร่างกาย · ดัมเบลเดิมคิดตามตัวเลขที่บันทึก ตรวจหน่วยก่อนเปรียบเทียบ'))+end+
 card('เซตตามกลุ่มกล้ามเนื้อ')+priorityPanel(S.plan,S.idx,false)+table(['กล้ามเนื้อ','ตรงจริง','ตรงตามแผน'],coverage(rows,S.p).slice(0,13).map((m,i)=>[m.name,m.d,nextCoverage[i].d]),'compactCoverage')+disclose('สถิติละเอียด · เซตรอง / ความหนัก',check('แสดงเซตถ่วงน้ำหนักโดยประมาณ',S.p.fractional,"pref('fractional',this.checked);render()")+table(['กล้ามเนื้อ','ตรง','รอง',...(S.p.fractional?['ถ่วงน้ำหนัก']:[]),'หนัก','ครั้งฝึกตรง','แผนตรง '+S.plan.c.days+' วันถัดไป'],coverage(rows,S.p).map((m,i)=>[m.name,m.d,m.ind,...(S.p.fractional?[m.weighted]:[]),m.hard,m.freq,nextCoverage[i].d]))+small('ทะเบียน v2 คำนวณใหม่จากบันทึกเดิม • เซตถ่วงน้ำหนัก = เซตตรง + '+S.p.factor+' × เซตรอง เป็นค่าประมาณ ผลกระตุ้นจริงแตกต่างตามท่าและบุคคล นับกลุ่มก้นและหลังขาเป็นกลุ่มหลักร่วมใน RDL และ Stiff-Leg Deadlift ห้ามรวมทุกแถวแทนจำนวนเซตจริง')+
 small('เซตตามเกณฑ์ความหนักของแอป (ไม่ใช่จุดตัดทางสรีรวิทยา) นับเฉพาะเซตตรงที่มี RPE ≥ '+S.p.hard+' · ไม่ทราบ RPE '+rows.filter(s=>!effortKnown(s)).length+' เซต (ไม่นับเป็นเซตเบา) · เซตรองแสดงต่างหาก ไม่นำมารวมกับเซตตรง · แผนเป็นการคาดการณ์จากลำดับที่จะฝึกต่อ'))+end+
 card('แนวโน้มความแข็งแรง')+small('ค่าประมาณจากท่าเดียวกันและจำนวนครั้งที่บันทึก ไม่ปรับ RIR หรือรับรองแรงสูงสุดจริง; เปรียบเทียบเมื่อเทคนิค โหลดและความหนักใกล้เคียง')+sel('ท่าฝึก · 12 ครั้งล่าสุดทุกสัปดาห์',selected,keys.map(k=>[k,db[k].name]),'selected=this.value;render()')+trend(selected)+small('Epley ≈ น้ำหนัก × (1 + ครั้ง/30) ใช้ค่าสูงสุดต่อครั้งฝึกที่ 2–10 ครั้ง แยกการยกครั้งเดียวออกจากแนวโน้ม อาจคลาดเคลื่อนเมื่อยังเหลือแรงมากหรือเปลี่ยนเทคนิค')+end+
 card('การปรับที่ยืนยันแล้ว')+(S.trail.slice().reverse().map(a=>'<p>'+date(a.time)+' · '+db[a.id].name+' · '+esc(a.reason)+'</p>').join('')||small('ยังไม่มีการยืนยันคำแนะนำรายท่า'))+end+'</div>'
}
function recoverPage(){
 return '<div class="stack">'+recoveryCard()+card('เช็กความพร้อมล่าสุด',go(2,'หน้าฝึก',-1,'link'))+
 (S.p.checks.length?table(['วัน','ล้า','เจ็บ','พร้อม','นอน','เครียด'],S.p.checks.slice(-8).reverse().map(r=>[date(r.time),r.fatigue??'—',r.pain??'—',r.ready??'—',r.sleep??'—',r.stress??'—']),'readinessTable')+small('ข้อมูลพร้อมฝึกใช้เมื่อกรอกครบและล่าสุดไม่เกิน 24 ชม.') :small('ยังไม่มีข้อมูลเช็กความพร้อม'))+
 disclose('ประเมินก่อนและหลังฝึก',(S.logs.length?table(['วันที่',...fields],S.logs.slice(-10).reverse().map(l=>[date(l.time),...fields.map((_,i)=>(l.pre[i]||'–')+' / '+(l.post[i]||'–'))])):small('ยังไม่มีบันทึกก่อนหรือหลังฝึก'))+
 small('ปวดข้อใช้คะแนนสูงสุดก่อนหรือหลังฝึก เก็บคำเตือนรุนแรงจนกว่าจะได้รับการประเมิน · ด้านอื่นใช้ค่าหลังฝึกก่อน ถ้าว่างใช้ค่าก่อนฝึก · 1 ต่ำ ถึง 5 สูง ยกเว้น Session RPE 1–10'))+
 disclose('เกณฑ์และข้อจำกัด',small('ดู 3 วันที่รายงานใน 14 วัน • ล้า/ปวดกล้าม ≥7 หรือ เครียด ≥7/นอนหรือพร้อม ≤2 เป็นสัญญาณให้ทบทวน ไม่ใช้วินิจฉัย')+'<p>ความล้าหลังฝึกครั้งเดียวอาจเป็นภาวะชั่วคราว หากฟื้นไม่ทันหลายครั้งและแรงตกต่อเนื่องควรทบทวน การวินิจฉัย Overtraining Syndrome ต้องประเมินระยะเวลาและหาสาเหตุอื่นร่วมด้วย</p>'+go(9,'ปรับเกณฑ์',9,'link'))+
 actions(go(1,'ปรับแผนลดโหลดหรือกลับมาฝึก',1,'link'))+end+'</div>'
}

const historySize=8
let historyIndex=0
function historyGo(i){historyIndex=i;render();window.scrollTo(0,0)}
function historyPage(){
 const results=matchingLogs(),pages=Math.ceil(results.length/historySize)
 historyIndex=Math.max(0,Math.min(historyIndex,pages-1))
 const until=results.length-historyIndex*historySize,from=Math.max(0,until-historySize)
 const pager=pages<2?'':actions((historyIndex?btn('ใหม่กว่า','historyGo('+(historyIndex-1)+')'):'')+
  small('หน้า '+(historyIndex+1)+' / '+pages)+(historyIndex+1<pages?btn('เก่ากว่า','historyGo('+(historyIndex+1)+')'):''))

 return '<div class="stack">'+(act()?card('มีการฝึกค้าง',go(2,'ฝึกต่อ'))+esc(act().name)+end:'')+logFilters(results.length)+pager+(results.length?results.slice(from,until).map(({l,index})=>card(esc(l.name),pill(date(l.time)))+small(kind(l.c)+' · '+l.min+' นาที · '+recorded([l]).length+' เซตฝึก')+adherenceView([l])+ (l.review?small('ประเมินข้อซ้ำ '+date(l.review.time)+(l.review.score===1?' · รายงานว่าพร้อมกลับมาฝึก':' · ยังไม่พร้อม')):'')+
 l.xs.map(x=>`<details><summary>${db[x.id].name} · ${working(x).length} เซต ${x.skip?'(ข้ามส่วนที่เหลือ)':''}</summary>${table(['เซต',loadLabel(x.id),'ครั้ง','RPE / RIR','เป้า RPE','พัก (วิ.)'],x.sets.filter(s=>s.done).map(s=>[(s.warm?'วอร์ม':'ฝึก')+' '+setTag(s),s.kg,s.reps,effortText(s),s.warm?'–':s.aim.rpe,restText(s)]))}${small(esc(x.note))}</details>`).join('')+
 actions(btn('แก้ไขบันทึก','editLog('+index+')','link',3)+btn('ลบรายการ','removeLog('+index+')','danger ghost',19))+end).reverse().join('')+pager:card(S.logs.length?'ไม่พบประวัติที่ตรงกัน':'ยังไม่มีประวัติ')+small(S.logs.length?'ลองเปลี่ยนคำค้นหรือวันที่':'การฝึกที่จบและบันทึกแล้วจะแสดงที่นี่')+go(2,'ฝึกวันนี้')+end)+'</div>'
}
function removeLog(i){removeEntry('logs',i)}
let draft
function editLog(i){
 draft=clone(S.logs[i])
 modal('แก้ไขประวัติ',inp('นาที',draft.min,'draft.min=+this.value',1,1440)+draft.xs.map((x,k)=>'<h3>'+db[x.id].name+'</h3>'+x.sets.map((s,j)=>{if(!s.done)return '';if(s.left!=null||s.outcome==='skipped')return small(setTag(s));let p='draft.xs['+k+'].sets['+j+']';return small(s.warm?'วอร์ม':'เซตฝึก')+'<div class="form compact">'+inp(loadLabel(x.id),s.kg,p+'.kg=+this.value',0,1500,.001)+inp('ครั้ง',s.reps,p+'.reps=+this.value',s.outcome==='failed'?0:1,500)+inp(s.effortSource==='rir'?'RIR เซต (รายงาน)':'RPE เซต (รายงาน/เดิม)',s.effortSource==='rir'?s.rir:s.rpe,`Object.assign(${p},effortFields('${s.effortSource==='rir'?'rir':'rpe'}',this.value===''?'':+this.value))`,s.effortSource==='rir'?0:1,s.effortSource==='rir'?9:10,.5,true)+inp('พัก (วิ.)',s.restMode==='unknown'?'':s.rest,'changeRest('+p+',+this.value)',0,86400,1,true)+'</div>'}).join('')+txt('หมายเหตุ',x.note,'draft.xs['+k+'].note=this.value')+line).join('')+btn('บันทึกการแก้ไข',`commitLog(${i})`,'primary'))
}
function evidence(){
 return '<div class="stack help">'+card('หลักฐานสนับสนุน')+small('ทบทวน 18 ธันวาคม 2569 จากบรรณานุกรม บทคัดย่อ และข้อความที่เข้าถึงได้บางส่วน รวมตารางสมการ 1RM จากงาน LeSuer • เกณฑ์เฉพาะของแอปเป็นกฎเชิงปฏิบัติ ยังไม่ได้ตรวจสอบทางคลินิก')+
 [[41843416,'ACSM (2026) · แนวทางหลักฉบับปัจจุบัน','ปริมาณฝึกที่สูงกว่าอาจให้ผลขนาดกล้ามเนื้อดีกว่าโดยเฉลี่ยในผู้ใหญ่สุขภาพดี แต่ 2 วัน / 4 เซตตรงของ Liftday เป็นเพียงเป้าจัดสรร ไม่ใช่ขั้นต่ำทางสรีรวิทยา'],
 [32077380,'Nunes และคณะ • ลำดับท่าฝึก','การพัฒนาแรงมักเด่นในท่าที่ทำก่อน แอปจึงจัดท่าหลักก่อนท่าเสริม ลำดับนี้เป็นทางเลือกในการออกแบบ'],
 [33520457,'Larsen และคณะ • การปรับโหลดตามความพร้อม','RPE และ RIR ช่วยกำกับความหนักได้ ระดับเตือนความล้าและเพดานเพิ่มน้ำหนักในแอปเป็นเกณฑ์ใช้งาน ยังไม่ได้ผ่านการตรวจสอบทางคลินิก'],
 [34542869,'Halperin และคณะ • การประเมินครั้งที่เหลือ','RIR เป็นการประเมินของผู้ฝึก ความแม่นยำแตกต่างกัน ค่าที่แปลงจาก RPE เป็นเพียงค่าประมาณ'],
 [39205815,'Singer และคณะ • เวลาพัก','งานสังเคราะห์เปรียบเทียบช่วงพักกับการเพิ่มขนาดกล้ามเนื้อ ตัวจับเวลาให้ผู้ฝึกเพิ่มพักได้'],
 [34757594,'Schumann และคณะ • การฝึกร่วม','พิจารณาความล้าจากคาร์ดิโอร่วมกับเวท ระยะห่างที่เหมาะสมขึ้นกับเป้าหมาย'],
 [31797219,'Androulakis-Korakakis และคณะ • ปริมาณซ้อมต่ำ','ศึกษาแรงสูงสุดในชายที่ฝึกเวทมาก่อน ไม่ระบุปริมาณเหมาะสมรายบุคคล'],
 [34125411,'Iversen และคณะ • บททบทวนเชิงบรรยาย','แนวทางฝึกเมื่อเวลาจำกัด ไม่รับรองว่าแผนสั้นจะได้ผลเท่าแผนยาว'],
 [41343037,'Pelland และคณะ (2026) · การวิเคราะห์อภิมานถดถอย','การนับเซตรองครึ่งเซตให้แบบจำลองที่เหมาะสมในการเปรียบเทียบนี้ เป็นวิธีติดตามโดยประมาณและไม่ได้รับรองการจัดกล้ามเนื้อรายท่าของแอป'],
 [38970765,'Robinson และคณะ (2024) · การวิเคราะห์อภิมานถดถอย','การฝึกใกล้หมดแรงสัมพันธ์กับผลเพิ่มขนาดกล้ามเนื้อ ความสัมพันธ์กับแรงไม่ชัดเท่ากัน ใช้ RIR ที่ประมาณจากโปรแกรม จึงระบุจุดเหมาะสมเฉพาะคนไม่ได้'],
 [11828249,'ACSM (2002) · แนวทางเดิมเรื่องการเพิ่มภาระ','แนวทางเดิมเสนอเพิ่ม 2–10% เมื่อทำเกินจำนวนเป้าหมายได้ 1–2 ครั้ง เพดานแยกท่า ขั้นน้ำหนัก เกณฑ์ฟื้นตัว และช่วงแรงคงที่ในแอปเป็นกฎใช้งานที่ปรับได้'],
 [37414459,'Currier และคณะ (2023) · การทบทวนอย่างเป็นระบบและวิเคราะห์อภิมานเครือข่าย','หลายรูปแบบช่วยเพิ่มแรงและขนาดกล้ามในผู้ใหญ่สุขภาพดี โหลดสูงมีข้อได้เปรียบด้านแรง ผลเฉลี่ยไม่ได้ระบุจำนวนเซตขั้นต่ำรายบุคคล'],
 [36199287,'Plotkin และคณะ (2022) · การทดลองเปรียบเทียบ','การเพิ่มครั้งหรือเพิ่มน้ำหนักเป็นทางเลือกในการเพิ่มภาระ การทดลองระยะสั้นในท่าช่วงล่างไม่ยืนยันกฎปรับน้ำหนักทุกท่า'],
 [16937972,'Reynolds และคณะ (2006) · ศึกษาสมการทำนาย','การทำนายจากจำนวนครั้งขึ้นกับท่าและช่วงครั้ง ศึกษา Bench Press และ Leg Press สมการในงานนี้ต่างจาก Epley ในแอป'],
 [39593452,'Deltoid EMG systematic review','ท่ากางไหล่กระตุ้นไหล่ข้างได้ แต่ EMG ไม่พิสูจน์การโตหรือความเทียบเท่าท่า'],
 [31230110,'Kubo และคณะ · ความลึก Squat','ความลึกอาจเปลี่ยนผลต่อกล้ามก้น จึงไม่ถือการนับเซตเป็นค่าตายตัว'],
 [26049792,'Zourdos และคณะ · RIR-specific RPE','RPE เซตเฉพาะการฝึกเวทต่างจาก Session RPE; ค่าที่แปลงเมื่อใกล้หมดแรงเป็นค่าประมาณ'],
 [23247672,'Meeusen และคณะ (2013) · ฉันทามติร่วม ECSS และ ACSM','การแยกภาวะฝึกหนักเกินกำลังต้องดูการฟื้นตัวและปัจจัยร่วม ยังใช้คะแนนเดียววินิจฉัยไม่ได้']].map(([id,t,b])=>`<p><a href="https://pubmed.ncbi.nlm.nih.gov/${id}/" target="_blank" rel="noreferrer">${t}</a></p><p>${b}</p>`).join(line)+end+
 card('อ่านข้อมูลใน Liftday')+'<p><b>บันทึกจริง</b> น้ำหนัก ครั้ง RPE เวลา และความรู้สึกที่กรอกเอง</p><p><b>ค่าประมาณ</b> แรงสูงสุด การฟื้นตัว ความใกล้เคียงของท่าและเวลาที่ใช้เป็นกฎช่วยวางแผน เวลาเผื่อวอร์มทั่วไป '+S.p.base+' นาที เตรียมและเปลี่ยนท่าละ '+S.p.setup+' วินาที วอร์มเซตละ '+S.p.warmTime+' วินาทีรวมพัก เซตฝึกอย่างน้อย '+S.p.setTime+' วินาทีหรือ '+S.p.repTime+' วินาทีต่อครั้ง รวมพักระหว่างเซต</p><p><b>ยังต้องประเมิน</b> ปริมาณฝึกที่เหมาะสม ผลของแต่ละท่าและความสามารถในการฟื้นตัวของคุณ</p><p>เกณฑ์เชิงตัวเลขและการจัดท่าทดแทนเป็นแนวทางใช้งาน ไม่ใช่ผลประเมินทางคลินิก เปลี่ยนในตั้งค่าและตัวแก้ไขแผนได้</p>'+end+'</div>'
}
function pref(k,v){
 S.p[k]=v
 if(k==='focus'){S.p.focus=focusIndex(S.p);S.p.focusId=muscleIds[S.p.focus]??'none';delete S.p.focusMigration}
 if(S.p.streak>S.p.window||S.p.accum<S.p.mild){S.p.streak=Math.min(S.p.window,S.p.streak);S.p.accum=Math.max(S.p.mild,S.p.accum);render();toast('ปรับจำนวนครั้งและเกณฑ์ให้สอดคล้องกันแล้ว')}
 save()
}
async function notify(on){
 if(on){
  try{on='Notification'in window&&await Notification.requestPermission()==='granted'}catch{on=false}
  if(!on)toast('อุปกรณ์ไม่รองรับหรือยังไม่ได้รับสิทธิ์')
 }
 pref('notify',on);render()
}
function settings(){
 const p=S.p,choose=(t,k,list,num=false)=>sel(t,p[k],list,`pref('${k}',${num?'+':''}this.value)`),num=(t,k,min,max,step=1)=>inp(t,p[k],`pref('${k}',+this.value)`,min,max,step)
 return '<div class="stack settingsStack">'+card('เป้าหมายและรูปแบบการฝึก')+
 '<div class="form">'+choose('เป้าหมาย','goal',['เพิ่มกล้ามเนื้อ','พัฒนาแรง','รักษาระดับ'])+choose('ประสบการณ์','level',['เริ่มต้น','ปานกลาง','มีประสบการณ์'])+choose('กล้ามเนื้อเน้น','focus',[...muscles.slice(0,13).map((m,i)=>[i,m]),[13,'ไม่เน้น']],true)+choose('โครงสร้างเซต','style',['Straight Sets','Top Set + Back-off'])+'</div>'+small('ค่ากล้ามเนื้อเน้นจะใช้เมื่อสร้างและยืนยันแผนใหม่')+(p.focusMigration?warn(esc(p.focusMigration)):'')+'<details><summary>น้ำหนัก ความหนัก และเวลาพัก</summary><div class="form">'+num('ขั้นท่าหลายข้อ (กก.)','step',.001,100,.001)+num('ขั้นท่าแยกกล้าม (กก.)','smallStep',.001,100,.001)+num('เพดานหลายข้อ (แนะนำเพิ่มสูงสุด 5%)','limitPct',1,10,.5)+num('เพดานแยกกล้าม (แนะนำเพิ่มสูงสุด 5%)','isoLimit',1,10,.5)+num('ช่วงแรงคงที่ (%)','band',.5,5,.5)+num('เป้าหมาย RPE','rpe',5,10,.5)+num('พักทั่วไป (วิ.)','rest',45,300)+num('พักท่าหนัก (วิ.)','heavy',120,360)+num('ลดโหลด Back-off (%)','drop',1,40)+'</div>'+
 small('ตั้งขั้นเฉพาะท่าได้ในคลังท่าหรือหน้าแก้โปรแกรม กรอกตามน้ำหนักอุปกรณ์ที่มีจริง ใช้หน่วยเดียวกันทุกครั้ง เช่น ต่อดัมเบลหนึ่งข้าง · เปอร์เซ็นต์เป็นกฎของแอปที่ปรับได้')+'</details>'+end+card('อุปกรณ์ที่มี')+equipmentChecks()+small('ข้อจำกัดอุปกรณ์มีผลทันที')+end+card('ข้อจำกัดและท่าที่งด')+txt('ข้อจำกัดการเคลื่อนไหว',p.limit,"pref('limit',this.value)")+txt('ประวัติการบาดเจ็บที่ต้องการบันทึก',p.injury,"pref('injury',this.value)")+
 small('ข้อความใช้เตือนตอนฝึก เลือกบริเวณด้านล่างเพื่อกรองท่าโดยตรง')+
 '<h3>งดท่าที่เกี่ยวข้องกับ</h3><div class="row">'+['ไหล่','ศอก','หลัง','เข่า','สะโพก','ข้อเท้า'].map(t=>check(t,p.avoid.includes(t),`toggle('avoid','${t}',this.checked)`)).join('')+'</div>'+actions(go(4,'เลือกท่าโปรดและท่าที่งด')+go(1,'จัดแผนใหม่'))+end+
 card('เกณฑ์ใช้งานโดยประมาณ')+'<div class="form">'+num('RPE เซตหนักขั้นต่ำ','hard',5,10,.5)+num('หยุดกี่วันให้เตือน','daysOff',3,90)+num('ดูภาระเก่า (ชม.)','recent',12,168)+num('ค่าน้ำหนักเซตรองในสถิติ','factor',0,1,.1)+'</div>'+small('ค่าน้ำหนักเซตรองใช้คำนวณสถิติเท่านั้น')+'<details><summary>ขั้นสูง • วิธีประเมินเวลาฝึก</summary><div class="form">'+num('เวลาเผื่อ (นาที)','buffer',3,10)+num('วอร์มทั่วไป (นาที)','base',1,15)+num('เตรียมท่า (วิ.)','setup',15,240)+num('วอร์มรวมพัก/เซต (วิ.)','warmTime',30,240)+num('เซตฝึกขั้นต่ำ (วิ.)','setTime',15,120)+num('ต่อครั้ง (วิ.)','repTime',1,10)+'</div></details>'+end+
 card('หน้าจอและเวลาพัก')+check('ธีมมืด',p.dark,'toggleDark()')+check('เสียงเตือน',p.sound,"pref('sound',this.checked);primeAudio()")+check('สั่นเมื่อรองรับ',p.vibrate,"pref('vibrate',this.checked)")+check('แจ้งเตือนผ่านเบราว์เซอร์',p.notify,'notify(this.checked)')+small('หยุดนับและเริ่มใหม่มีผลต่อเวลาที่เหลือเท่านั้น เวลาพักจริงนับถึงตอนกดจบพัก · อาจแจ้งช้าเมื่อแท็บพักหรือปิดหน้าจอ เวลาอิงนาฬิกาเครื่อง หากเลยกำหนดเกิน 1 นาทีจะแสดงเฉพาะสถานะบนจอ · ไม่รับประกันการแจ้งเมื่อปิดเว็บ')+end+
 card('สำรองและกู้คืนข้อมูล')+'<p>ข้อมูลเก็บในเบราว์เซอร์นี้ ไม่ซิงก์ข้ามเครื่อง หากล้างข้อมูลเว็บไซต์หรือปิดโหมดส่วนตัวอาจสูญหาย ส่งออก JSON เป็นระยะและเก็บในที่ปลอดภัย</p>'+actions(btn('สำรอง JSON',"downloadFile(false)",'primary')+btn('ส่งออก CSV','downloadFile(true)'))+
 '<p>ไฟล์ JSON ไม่เข้ารหัส เก็บในที่ปลอดภัย • JSON เก็บทั้งแผน ประวัติ และการฝึกค้าง ส่วน CSV สำหรับอ่านรายเซตที่จบแล้ว</p><label>กู้คืนจากไฟล์ JSON<input type="file" accept=".json,application/json" onchange="restore(this.files[0]);this.value=\'\'"></label>'+end+(window.LiftPwa?.tile('settings')||'')+disclose('วิธีใช้และเวอร์ชัน',small('Liftday 3.5.1 Preview • เลือกโปรแกรมและยืนยันแผน กรอกน้ำหนักและครั้ง บันทึกแต่ละเซต แล้วจบการฝึก หากหยุดกลางคัน กลับมาฝึกต่อจากหน้าเดิม')+small('การตั้งค่าบันทึกอัตโนมัติ ค่าเริ่มต้นใหม่มีผลเมื่อสร้างหรือคืนแผน ระดับเริ่มต้นจำกัดเป้า RPE ที่ 8 เป้ารักษาระดับไม่เกิน 3 ท่าต่อวัน')+go(8,'หลักฐานวิชาการ',8,'link'))+'</div>'
}

function csvData(){
 const rows=[['เวลาเริ่ม ISO','โปรแกรม','ชุดฝึก','นาที','ท่า','เซต','ประเภท','กก.','ครั้ง','RPE','RIR','ความหนักที่กรอก (RPE/RIR)','ค่าดิบที่กรอก','RPE เป้า','RIR เป้า','พัก (วินาที)','ที่มาเวลาพัก','หมายเหตุ','ความหมายของน้ำหนัก','ผล','วิธีนับ','ซ้าย','ขวา','กก. × ครั้ง']]
 for(let l of S.logs)for(let x of l.xs)x.sets.forEach((s,i)=>{if(s.done)rows.push([new Date(l.time).toISOString(),kind(l.c),l.name,l.min,db[x.id].name,i+1,s.warm?'วอร์ม':'ฝึก',s.kg,s.reps,s.rpe,s.rir,s.effortSource??'legacy',s.effortRaw??'',s.warm?'':s.aim.rpe,s.warm?'':10-s.aim.rpe,s.warm||s.restMode==='unknown'?'':s.rest,s.warm?'':s.restMode||'legacy',x.note,db[x.id].eq===1?'ดัมเบลตามที่กรอก':loadLabel(x.id),s.outcome||'completed',s.convention||'legacy',s.left??'',s.right??'',volume({...s,id:x.id})])})
 return '\ufeff'+rows.map(row=>row.map(v=>'"'+(/^\s*[=+@\-\t\r]/.test(String(v))?"'":"")+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')
}
function downloadFile(csv){
 let a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([csv?csvData():packet()],{type:csv?'text/csv;charset=utf-8':'application/json'}))
 a.download='Liftday-'+Date.now()+(csv?'.csv':'.json');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function upgrade(z){
 if(!z.p||typeof z.p!=='object')throw Error('missing profile')
 if(Array.isArray(z.p)||!Object.hasOwn(z.p,'step'))throw Error('incomplete profile')
 const raw=z.p,stable=raw.focusId
 let i=stable==='none'?13:stable===undefined?focusIndex(raw):muscleIds.indexOf(stable)
 const bad=i<0||stable===undefined&&(!Number.isInteger(raw.focus)||raw.focus<0||raw.focus>13)
 if(i<0)i=13
 z.p={...clone(defaults),...raw,focus:i,focusId:muscleIds[i]??'none'}
 if(bad||stable===undefined&&raw.focus===13)z.p.focusMigration='ค่าเน้นเดิมไม่รู้จัก/ไม่ระบุ • เปลี่ยนเป็นไม่เน้น'

}
function validate(z){
 function ok(v){if(!v)throw Error('ข้อมูลไม่ถูกต้อง')}
 function num(v,min=0,max=1e14,int=true){ok(Number.isFinite(v)&&v>=min&&v<=max&&(!int||Number.isInteger(v)))}
 function arr(v,n=50000){ok(Array.isArray(v)&&v.length<=n)}
 function str(v){ok(typeof v==='string'&&v.length<=500)}
 function configOk(c){if(c.extraRest!==undefined)ok(typeof c.extraRest==='boolean');ok(['H','P'].includes(c.mode)&&[15,20,30,45,60].includes(c.cap)&&['ปกติ','ยืดหยุ่น','ประคอง'].includes(c.kind)&&['ปกติ','ลดโหลด','กลับมาฝึก'].includes(c.ease));num(c.days,1,5)}
 function targetOk(x){num(x.lo,1,62);num(x.hi,x.lo,62);num(x.rpe,1,10,false)}
 function day(d,logged=false){
  str(d.name);arr(d.xs,keys.length)
  if(d.miss){arr(d.miss);d.miss.forEach(str)}
  for(let x of d.xs){
   ok(keys.includes(x.id)&&(!db[x.id].custom||Object.hasOwn(z.custom,x.id))&&typeof x.top==='boolean');targetOk(x);num(x.n,1,15);num(x.w,0,8);num(x.rest,15,600);if(x.kg!=='')num(x.kg,0,1500,false)
   if(logged){
    if(x.goalSets!==undefined)num(x.goalSets,0,15);str(x.note);arr(x.sets,23);ok(x.sets.filter(s=>s.warm).length===x.w);ok(x.n+x.w===x.sets.length&&typeof x.skip==='boolean')
    for(let s of x.sets){
     ok(typeof s.warm==='boolean'&&typeof s.done==='boolean');targetOk(s.aim);num(s.rest)
     if(s.done||s.kg!=='')num(s.kg,0,1500,false)
     if(s.done||s.reps!=='')num(s.reps,['failed','skipped'].includes(s.outcome)?0:1,500)
     if(s.rpe!=='')num(s.rpe,1,10,false)
     if(s.rir!=='')num(s.rir,0,9,false)
     if(s.effortRaw!==undefined){ok(['rpe','rir'].includes(s.effortSource));if(s.effortRaw!==null){num(s.effortRaw,s.effortSource==='rpe'?1:0,s.effortSource==='rpe'?10:9,false);ok(Number.isInteger(s.effortRaw*2))}const e=effortFields(s.effortSource,s.effortRaw);ok(s.rpe===e.rpe&&s.rir===e.rir)}
     else ok((s.rpe===''&&s.rir==='')||(s.rpe!==''&&s.rir!==''&&s.rpe+s.rir===10&&Number.isInteger(s.rpe*2)))
     if(s.restMode!==undefined)ok(['manual','unknown','pending','measured'].includes(s.restMode))
    }
   }
  }
 }
 function plan(v){configOk(v.c);str(v.name);arr(v.days,5);ok(v.days.length);v.days.forEach(d=>day(d));if(v.focusSpec){ok([...muscleIds,'none'].includes(v.focusSpec.id)&&v.focusSpec.rule===2&&typeof v.focusSpec.limited==='boolean');num(v.focusSpec.baseline,0,10000)}}
 ok(z.v===2);plan(z.plan);num(z.idx,0,z.plan.days.length-1);num(z.until);if(z.round!==undefined)num(z.round)
 if(z.painEvent){num(z.painEvent.time);num(z.painEvent.peakPain,1,5);arr(z.painEvent.pre,0);arr(z.painEvent.post,0);ok(!z.painEvent.review)}
 if(z.next)plan(z.next)
 for(const k of ['saved','undo','redo','logs','trail','workouts'])arr(z[k])
 for(const v of [...z.saved,...z.undo,...z.redo])plan(v)
 z.workouts.forEach(d=>day(d))
 for(let a of z.trail){num(a.time);str(a.reason);ok(keys.includes(a.id))}
 for(let [k,v] of Object.entries(defaults)){
  let u=z.p[k];ok(typeof u===typeof v)
  if(k==='checks'||k==='changes')continue
  if(k==='steps'){ok(u&&typeof u==='object'&&!Array.isArray(u));for(let [id,val] of Object.entries(u)){ok(keys.includes(id));num(val,.001,100,false)}}
  else if(Array.isArray(v)){arr(u);u.forEach(i=>k==='eq'?num(i,0,5):str(i))}
  else if(typeof v==='string')str(u);else if(typeof v==='number')num(u,0,600,false)
 }
 for(let [k,a,b] of [['step',.001,100],['window',2,10],['low',1,2],['high',3,5],['daysOff',3,90],['heavy',120,360],['rest',45,300],['hard',5,10],['rpe',5,10],['drop',1,40],['focus',0,13],['recent',12,168],['minimum',3,8],['mild',2,6],['accum',2,8],['streak',2,10],['base',1,15],['setup',15,240],['warmTime',30,240],['setTime',15,120],['repTime',1,10]])num(z.p[k],a,b,!['step','hard','rpe'].includes(k))
 num(z.p.smallStep,.001,100,false);num(z.p.limitPct,1,10,false);num(z.p.isoLimit,1,10,false);num(z.p.band,.5,5,false)
 ok(z.p.streak<=z.p.window&&z.p.accum>=z.p.mild)
 if(z.p.medicalReview!==null){const g=z.p.medicalReview;ok(g&&['urgent','injury'].includes(g.kind));num(g.at);if(g.clearedAt!==null){num(g.clearedAt,g.at);ok(g.reportedProfessionalAssessment===true)}}
 for(let l of z.logs.concat(z.active?[z.active]:[])){
  configOk(l.c);num(l.time);day(l,true)
  if(l.peakPain!==undefined)num(l.peakPain,1,5)
  if(l.review){num(l.review.time);num(l.review.score,1,2);num(l.review.peak,1,5)}
  if(l!==z.active)ok(attempts([l]).length)
  if(l!==z.active)num(l.min,1,1440);else num(l.already,0,1440)
  for(let a of [l.pre,l.post]){arr(a,9);a.forEach((v,i)=>{if(v!=null)num(v,0,i===8?10:5)})}
 }
 if(z.timer){let t=z.timer;if(t.expired!==undefined)ok(typeof t.expired==='boolean');num(t.start);num(t.end);num(t.sec,15,600);num(t.i);num(t.j);if(t.paused!==null)num(t.paused);ok(z.active.xs[t.i].sets[t.j].done)}
}
// The phone layout shares the same session, set validation and clock as desktop.
function phone(){return !!window.matchMedia?.('(max-width: 750px)').matches}
const handset={session:null,move:0,set:0,editor:-1,settings:0,history:0,extra:false}
function identifyMove(){
 const l=act()
 if(handset.session!==l){
  handset.session=l
  handset.move=Math.max(0,l.xs.findIndex(x=>!x.skip&&working(x).length<x.n))
  handset.set=-1
 }
 const x=l.xs[handset.move]||l.xs[handset.move=0]
 if(!x.sets[handset.set])handset.set=x.sets.findIndex(s=>!s.done&&(s.kg!==''||s.reps!==''||s.rpe!==''))
 if(!x.sets[handset.set])handset.set=x.sets.findIndex(s=>!s.done)
 if(handset.set<0)handset.set=x.sets.length-1
 return x
}
function goMove(i,j=-1){
 handset.move=i;handset.set=j;dlg.close();render()
 window.scrollTo(0,0)
}
function moveSheet(){
 const l=act()
 modal('เลือกท่าฝึก',l.xs.map((x,i)=>btn(exercise(x.id,(x.skip?'ข้ามแล้ว · ':'')+working(x).length+' / '+x.n+' เซต')+(handset.move===i?icon(15):''),'goMove('+i+')','moveChoice '+(i===handset.move?'selected':''))).join('')+actions(btn('เพิ่มท่า','pick(-1,true)','',16)))
}
function assessSheet(k){
 const post=k==='post',l=act()
 modal(post?'จบการฝึก':'เช็กความพร้อม', (post?'<b>'+esc(l.name)+'</b>'+adherenceView([l],true):'')+'<div class="rating">'+checklist(k)+'</div>'+actions(post?btn('จบและบันทึก','finish()','primary',15)+btn('ยกเลิกการฝึกครั้งนี้','discard()','danger'):btn('กลับไปฝึก','dlg.close();render()','primary',15)))
}
function canRepeat(a){return !!a&&a.left==null&&a.implements!==2&&a.reps>0&&(!a.outcome||a.outcome==='completed')}
function fillPrior(i,j){
 const x=act().xs[i],s=x.sets[j]
 const a=x.sets.slice(0,j).findLast(y=>y.done&&y.warm===s.warm)
 if(!canRepeat(a)||s.done)return
 if((s.kg!==''||s.reps!=='')&&!confirm('ใช้กิโลกรัมและจำนวนครั้งของเซตก่อนแทนค่าที่กรอก?'))return
 s.kg=a.kg;s.reps=a.reps;saveLive()
 $('#s'+i+'-'+j+'-kg').value=a.kg;$('#s'+i+'-'+j+'-reps').value=a.reps
 toast('คัดลอกน้ำหนักและครั้งแล้ว ประเมิน RPE ของเซตนี้เอง')
}
function finishSet(i,j){
 const x=act().xs[i],s=x.sets[j],done=s.done
 if(!done&&(s.kg===''||s.reps==='')){
  $('#s'+i+'-'+j+'-'+(s.kg===''?'kg':'reps')).focus()
  return toast('กรอกน้ำหนักและจำนวนครั้ง ใช้ 0 สำหรับน้ำหนักตัว')
 }
 mark(i,j,false)
 if(x!==act()?.xs[i]||done===s.done)return
 if(done)return render()
 const next=x.sets.findIndex((y,k)=>k>j&&!y.done)
 if(next>=0)handset.set=next
 render()
 if(working(x).length===x.n)toast('ครบ '+x.n+' เซตแล้ว')
}
function setSheet(i,j){
 const x=act().xs[i],s=x.sets[j]
 modal('จัดการเซต',exercise(x.id)+actions(btn('เพิ่มเซตฝึก','appendMobile('+i+',false)','',16)+btn('เพิ่มเซตวอร์ม','appendMobile('+i+',true)','',16))+
 (x.sets.some(t=>t.done)?'':actions(btn('เปลี่ยนท่า','pick('+i+',true)','',13)))+
 actions(btn(x.skip?'กลับมาฝึก':'ข้ามท่านี้','dlg.close();skipMove('+i+')')+btn('เพิ่มท่า','pick(-1,true)','',16))+
 line+small(s.warm?'เซตวอร์ม '+(j+1):'เซตฝึก '+(j+1-x.w))+
 actions(btn('ลบเซตนี้',`dlg.close();deleteSet(${i},${j})`,'danger',19)))
}
function appendMobile(i,w){
 dlg.close()
 const before=act().xs[i].sets.length
 addSet(i,w,false)
 if(act().xs[i].sets.length>before){handset.set=w?0:before;render()}
}
function compactSession(){
 const l=act(),x=identifyMove(),i=handset.move,j=handset.set,s=x.sets[j],d=db[x.id]
 const plannedSets=adherence([l]).sets,done=recorded([l]).length,[status,reason]=statusNow()
 const prev=prior(S.logs,x.id,1).at(-1),same=canRepeat(x.sets.slice(0,j).findLast(y=>y.done&&y.warm===s.warm))&&!(x.top&&j===x.w+1)
 const next=l.xs.findIndex((y,k)=>k>i&&!y.skip&&working(y).length<y.n)
 const other=next>=0?next:l.xs.findIndex((y,k)=>k!==i&&!y.skip&&working(y).length<y.n)
 function field(label,key,min,max,step=1){
  const name='s'+i+'-'+j+'-'+key
  return `<label>${label}<input type="number" id="${name}" value="${s[key]}" step="${step}" min="${min}" max="${max}" autocomplete="off" inputmode="${step===1?'numeric':'decimal'}" enterkeyhint="${key==='rir'?'done':'next'}" onkeydown="moveInput(event,this)" oninput="logInput(this,${i},${j},'${key}')" onchange="if(!this.checkValidity()){this.value='';logInput(this,${i},${j},'${key}')}"></label>`
 }
 const sets=x.sets.map((t,k)=>btn((t.done?icon(15):'')+(t.warm?'วอร์ม '+(k+1):(t.done?'':'เซต ')+(k+1-x.w)),`handset.set=${k};render()`,(j===k?'primary':t.done?'positive':''),-1,(t.warm?'วอร์ม '+(k+1):'เซตฝึก '+(k+1-x.w))+(t.done?' ทำแล้ว':''))).join('')
 const complete=working(x).length>=x.n
 const previous=prev?working(prev).at(-1):null
 return `<div class="stack gym">
 ${card('', '', 'liveHead')}<div class="between"><strong>${esc(l.name)}</strong><b>${done} / ${plannedSets} เซต</b></div>
 <div class="bar"><i style="width:${percent(done,plannedSets)}"></i></div><div class="between"><small id="elapsed"></small>${btn('เช็กความพร้อม',"assessSheet('pre')",'link',6)}</div>
 <div id="liveAdvice">${status>=2?warn(reason):''}</div><div class="timeNote">${checkTime()}</div>
 ${S.p.injury||S.p.limit?warn(esc(S.p.injury+' '+S.p.limit)):''}${end}
 ${card('','','liftForm')}
 <div class="between">${btn('ท่า '+(i+1)+' / '+l.xs.length+' · เลือกท่า','moveSheet()','link',23)}${btn('จัดการ',`setSheet(${i},${j})`,'ghost',17)}</div>
 ${exercise(x.id,'เป้า '+x.n+' × '+range(x)+' · พัก '+duration(x.rest))}
 ${x.skip?actions(btn('กลับมาฝึกท่านี้','skipMove('+i+')')):`
 <div class="setTabs" aria-label="เลือกเซต">${sets}</div>
 <div class="between"><strong>${s.warm?'วอร์ม '+(j+1):'เซต '+(j+1-x.w)}</strong>${small(s.warm?'ไม่นับในเซตฝึก':range(s.aim)+' ครั้ง · RPE '+s.aim.rpe+' / RIR ≈ '+targetRirText(s.aim.rpe))}</div>
 ${x.kg!==''?small('น้ำหนักเริ่มต้น '+x.kg+' กก.') :''}
 ${x.top&&directLoad(x.id)?small('เซตแรกตามแผน จากนั้นลด '+S.p.drop+'%'+backText(x)):''}
 ${prev?disclose('ครั้งก่อน'+(previous?' · '+previous.kg+' กก. × '+previous.reps+' ครั้ง':''),small(historyText(prev)),'previousSets'):''}
 ${d.eq===1?small('ดัมเบล: กก. รวมที่ยกต่อครั้ง'):(x.id==='ap'?small('แรงช่วยมากขึ้น = เบาลง'):d.eq===4?small('ไม่ถ่วงน้ำหนัก กรอก 0 กก.'):'')}<div class="recordGrid ${s.done?'logged':''}">${field(loadLabel(x.id),'kg',0,1500,.001)+field('จำนวนครั้ง','reps',1,500)+field('RPE เซต','rpe',1,10,.5)+field('RIR','rir',0,9,.5)}</div>
 <div class="effortRow"><small id="effortStatus">${effortText(s)==='ไม่ระบุ'?'กรอก RPE หรือ RIR (ไม่บังคับ)':effortText(s)}</small>${s.done?small(setTag(s)):btn('ผลเซต / แยกข้าง',`adjustSet(${i},${j})`,'link')}</div>
 ${s.done?small((s.warm?'วอร์มแล้ว':'<span id="rest'+i+'-'+j+'">'+restText(s)+'</span>')+' · แก้ตัวเลขได้ บันทึกอัตโนมัติ'):''}
 ${s.done?btn('ยกเลิกเครื่องหมายเสร็จ',`finishSet(${i},${j})`,'ghost undoSet'):`<div class="recordButtons">${same?btn('ใช้ค่าเดิม',`fillPrior(${i},${j})`,'',-1,'คัดลอกน้ำหนักและครั้งจากเซตก่อน'):''}${btn(s.warm?'บันทึกวอร์ม':'บันทึกเซต',`finishSet(${i},${j})`,'primary',15)}</div>`}
 <details class="moveNote"><summary>คำแนะนำ / หน่วยน้ำหนัก / หมายเหตุ</summary>${loadHint(x.id)}${small('RPE เซต หรือ RIR เป็นค่ารายงาน • RIR ≥4 ไม่แปลงเป็น RPE ที่แม่นยำ')}${small('วอร์มทั่วไป '+S.p.base+' นาที · ว คือเซตวอร์ม · สำหรับน้ำหนักตัวกรอก 0 กก. กดจบพักก่อนเริ่มเซตต่อไป') }<small class="liveRule" data-move="${i}">${status===1?recommend(x,l.c)[0]:reason}</small>${txt('หมายเหตุท่าฝึก',x.note,`act().xs[${i}].note=this.value;saveLive()`)}</details>`}
 <div class="recordButtons">${other>=0?btn('ท่าถัดไป','goMove('+other+')',complete||x.skip?'primary':''):''}${btn('สรุปและจบฝึก',"assessSheet('post')",other<0?'primary':'')}</div>
 ${disclose('เครื่องมือฝึก',controls(),'utilityDisclosure')}${end}</div>`
}
function moveInput(event,input){
 if(event.key!=='Enter')return
 event.preventDefault()
 const items=[...input.closest('.recordGrid').querySelectorAll('input')]
 const next=items[items.indexOf(input)+1]
 if(next)next.focus();else input.blur()
}
function mobileMenu(){
 modal('เมนูเพิ่มเติม',(window.LiftPwa?.tile('menu')||'')+'<div class="sheetMenu">'+[10,3,4,6,7,8,9].map(i=>go(i,labels[i],i===10?23:i,i===page?'selected':'')).join('')+'</div>')
}
function mobileTimer(){
 const t=S.timer
 if(!t)return
 const tools=t.expired?[[15,'+15'],["'reset'",'ล้างเวลา']]:[[-15,'−15'],[15,'+15'],["'pause'",t.paused===null?'หยุดนับ':'นับต่อ'],["'reset'",'ล้างเวลา']]
 $('#timer').innerHTML='<div class="restMain"><b id="counter"></b>'+btn('','handset.extra=!handset.extra;showTimer()','ghost',24,'ปรับเวลาพัก')+btn('จบพัก',"timerAction('end')",'primary',15)+'</div>'+(handset.extra?'<div class="restTools">'+tools.map(([op,n])=>btn(n,'timerAction('+op+')')).join('')+'</div>':'')
 tick()
}
function phoneLayout(){
 if(!phone())return
 const nav=$('nav')
 view.querySelectorAll('.setTabs button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===handset.set)))
 view.querySelectorAll('.adherence+small').forEach(note=>{
  const fold=document.createElement('details')
  fold.className='explain';fold.innerHTML='<summary>วิธีนับเซตและท่า</summary>'
  note.before(fold);fold.append(note)
 })
 nav.lastElementChild.onclick=mobileMenu
 nav.querySelector('.selected')?.setAttribute('aria-current','page')
 if(page===9||page===8||page===7){
  const nodes=[...view.querySelectorAll('.stack > .card')]
  nodes.forEach((node,k)=>{
   const heading=node.querySelector(':scope > .between h2')
   if(!heading||node.querySelector(':scope > .between button'))return
   const wrap=document.createElement('details'),summary=document.createElement('summary')
   wrap.className='sectionFold'
   const head=heading.parentNode
   summary.append(...head.childNodes);head.remove()
   if(page===7&&node.firstElementChild?.tagName==='SMALL')summary.append(node.firstElementChild)
   wrap.append(summary,...node.childNodes)
   wrap.open=page===9?handset.settings===k:k===0
   if(page===9)wrap.ontoggle=()=>{if(wrap.open)handset.settings=k}
   node.append(wrap);node.classList.add('foldCard')
  })
 }
 if(page===3){
  const card=view.querySelector('article')
  const bars=card.querySelectorAll(':scope > .actions')
  const opts=document.createElement('details')
  opts.innerHTML='<summary>จัดการโปรแกรมและสำเนา</summary>'
  bars[0].before(opts);opts.append(bars[0],bars[2])
  card.querySelectorAll('.entry[draggable]').forEach((node,i)=>{
   node.draggable=false
   const wrap=document.createElement('details'),summary=document.createElement('summary')
   const head=node.firstElementChild,x=editing().xs[i]
   summary.append(head.firstElementChild);summary.append(document.createTextNode(x.n+' × '+range(x)))
   wrap.className='editorFold';wrap.open=handset.editor===i
   wrap.append(summary,...node.childNodes)
   wrap.addEventListener('toggle',()=>{if(wrap.open&&wrap.isConnected)handset.editor=i})
   node.append(wrap)
  })
 }

}
function setupPhone(){
 const media=window.matchMedia?.('(max-width: 750px)')
 if(!media)return
 media.addEventListener('change',()=>{if(!dlg.open)render()})
 const vv=window.visualViewport
 const sync=()=>{
  const input=document.activeElement
  const typing=media.matches&&input?.matches('input:not([type=checkbox]),textarea')&&vv&&window.innerHeight-vv.height>110
  document.documentElement.classList.toggle('typing',!!typing)
  if(typing&&(input.getBoundingClientRect().bottom>vv.height+vv.offsetTop-20||input.getBoundingClientRect().top<vv.offsetTop+55))input.scrollIntoView({block:'center'})
 }
 vv?.addEventListener('resize',sync)
 document.addEventListener('focusout',()=>requestAnimationFrame(sync))
 document.addEventListener('focusin',sync)
 dlg.addEventListener('close',()=>{if(!!view.querySelector('.gym')!==!!(page===2&&act()&&phone())||renderedPhone!==phone())render()})
}


function rmLink(){
 if(window.location?.hash==='#1rm'){
  window.history.replaceState(null,'',window.location.pathname+window.location.search)
  openPage(10)
  return true
 }
}
window.addEventListener('hashchange',rmLink)
function boot(){
 try{
  localStorage.setItem('liftday.probe','1');localStorage.removeItem('liftday.probe')
  loadState();window.storageOK=true
 }catch(e){readOnly=true;err('อ่านข้อมูลไม่ได้ หยุดเขียนเพื่อป้องกันการสูญหาย โปรดตรวจพื้นที่และไฟล์สำรอง')}
 setupPhone();if(!rmLink())render()
}
if(navigator.locks)navigator.locks.request(storeKey,{ifAvailable:true},lock=>{
 if(!lock){readOnly=true;view.textContent='เปิด Liftday อยู่ในอีกแท็บ กรุณาปิดแท็บเดิมแล้วโหลดใหม่';return}
 boot()
 return new Promise(resolve=>window.addEventListener('pagehide',()=>{readOnly=true;resolve()},{once:true}))
})
else {boot();toast('เปิดใช้งานครั้งละแท็บเพื่อป้องกันข้อมูลซ้อน')}
document.addEventListener('visibilitychange',tick)
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
