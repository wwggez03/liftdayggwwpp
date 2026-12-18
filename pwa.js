'use strict'
/* Install controls never request notification permission or change workout state. */
;(()=>{
 const version=liftCache.version,sw=navigator.serviceWorker
 const standalone=()=>window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true
 const phoneIcon='<svg aria-hidden="true" viewBox="0 0 24 24" class="icon"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M12 6v8m-3-3 3 3 3-3m-5 7h4"/></svg>'
 const arrow='<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>'
 let promptEvent,installed=false,installing=false,accepted=false,sequence=0
 let checkLimit,status='checking',count=0,total=0
 const labels={reopen:'เปิดแอปใหม่อีกครั้ง',checking:'กำลังตรวจไฟล์',ready:'พร้อมออฟไลน์',incomplete:'ไฟล์ยังไม่ครบ',failed:'ยังไม่พร้อมออฟไลน์',unavailable:'ต้องเปิดผ่าน HTTPS'}
 const asApp=()=>installed||standalone()
 const title=()=>asApp()?'โหมดออฟไลน์':'ติดตั้ง Liftday'
 function tile(place){
  if(place==='home'&&(asApp()||act()))return ''
  return `<button type="button" class="pwa-entry pwa-${place}" onclick="LiftPwa.open()"><span class="pwa-glyph">${phoneIcon}</span><span data-pwa-title>${title()}</span><span class="pwa-state" data-pwa="${status}">${labels[status]}</span>${arrow}</button>`
 }
 function paint(){
  document.querySelectorAll('[data-pwa-title]').forEach(n=>n.textContent=title())
  document.querySelectorAll('.pwa-home').forEach(n=>n.hidden=!!asApp())
  document.querySelectorAll('[data-pwa]').forEach(n=>{n.dataset.pwa=status;n.textContent=labels[status]})
  const panel=document.getElementById('pwaPanel')
  if(!panel)return
  const ready=status==='ready',checking=status==='checking'
  const msg=panel.querySelector('#pwaNote')
  msg.textContent=ready?'เก็บไฟล์ครบ '+count+' รายการแล้ว เปิดจากไอคอนได้แม้ไม่มีเน็ต':
    checking?(total?'เตรียมแล้ว '+count+' จาก '+total+' รายการ':'รอสักครู่ระหว่างตรวจไฟล์ที่เก็บไว้ในเครื่อง'):
    status==='reopen'?'บันทึกงานแล้วปิดทุกแท็บ Liftday จากนั้นเปิดใหม่เพื่อตรวจความพร้อม':status==='unavailable'?'เปิดลิงก์เว็บใน Chrome แบบปกติผ่าน HTTPS เพื่อเตรียมใช้งานออฟไลน์':
    status==='incomplete'?'เก็บแล้ว '+count+' จาก '+total+' รายการ เชื่อมต่ออินเทอร์เน็ตแล้วลองดาวน์โหลดอีกครั้ง':
    'ตรวจการเชื่อมต่อและพื้นที่ว่าง แล้วลองอีกครั้งใน Chrome แบบปกติ'
  const repair=panel.querySelector('#pwaRepair')
  repair.hidden=checking||status==='unavailable'
  repair.textContent=ready?'ตรวจไฟล์อีกครั้ง':status==='incomplete'?'ดาวน์โหลดไฟล์ที่ขาด':'ลองอีกครั้ง'
  const button=panel.querySelector('#pwaInstall')
  button.hidden=asApp()||!promptEvent||!ready||installing||accepted
  panel.querySelector('#pwaManual').hidden=asApp()||accepted
  panel.querySelector('#pwaResult').textContent=asApp()?'เปิดใช้งานแบบแอปแล้ว':installing?'ยืนยันการติดตั้งใน Chrome':accepted?'Chrome รับคำขอติดตั้งแล้ว รอไอคอน Liftday บนหน้าจอหลัก':''
  panel.querySelector('#pwaNetwork').textContent=navigator.onLine===false?'ออฟไลน์อยู่':''
 }
 function open(){
  modal('ติดตั้งและใช้ออฟไลน์',`<div id="pwaPanel">
   <div class="pwa-app"><img src="icon192.png?v=340" width="54" height="54" alt=""><div><strong>Liftday</strong><small>เวอร์ชัน 3.4.0 preview</small></div><span id="pwaNetwork"></span></div>
   <section class="pwa-box" role="status"><strong data-pwa="checking">กำลังตรวจไฟล์</strong><p id="pwaNote"></p><button id="pwaRepair" type="button" onclick="LiftPwa.retry()" hidden></button></section>
   <p role="status" id="pwaResult"></p>
   <button id="pwaInstall" type="button" class="primary" onclick="LiftPwa.install()" hidden>${phoneIcon} ติดตั้งแอป</button>
   <div id="pwaManual"><h3>ติดตั้งบน Android ผ่าน Chrome</h3>
    <ol><li>เชื่อมต่ออินเทอร์เน็ตแล้วรอให้ขึ้น <b>พร้อมออฟไลน์</b></li>
    <li>กดปุ่มติดตั้งแอปเมื่อปรากฏ หรือแตะ <b>⋮</b> ใน Chrome แล้วเลือก <b>ติดตั้งและสร้างทางลัด → ติดตั้ง</b> บางรุ่นใช้คำว่า <b>เพิ่มลงในหน้าจอหลัก</b></li>
    <li>เปิดจากไอคอน Liftday อีกครั้ง แล้วลองเปิดในโหมดเครื่องบิน</li></ol></div>
   <small>ใช้บนเครื่องส่วนตัวเท่านั้น ประวัติอยู่ในเบราว์เซอร์นี้ สำรอง JSON ก่อนล้างข้อมูลหรือเปลี่ยนเครื่อง</small>
   </div>`)
  paint()
  if(status==='ready'||status==='incomplete')audit()
 }
 function change(value){
  clearTimeout(checkLimit)
  status=value
  if(status==='checking')checkLimit=setTimeout(()=>change('failed'),32000)
  paint()
 }
 function ask(worker,repair){
  return new Promise((resolve,reject)=>{
   const c=new MessageChannel()
   const done=result=>{clearTimeout(limit);c.port1.close();result?resolve(result):reject(Error('Worker unavailable'))}
   const limit=setTimeout(()=>done(null),repair?30000:4000)
   c.port1.onmessage=e=>done(e.data)
   try{worker.postMessage({type:repair?'liftday-repair':'liftday-status'},[c.port2])}catch{done(null)}
  })
 }
 async function audit(repair=false){
  const current=++sequence
  if(!sw||!window.isSecureContext){change('unavailable');return}
  if(repair)change('checking')
  try{
   const controller=sw.controller
   if(!controller)throw Error('Waiting for activation')
   const reply=await ask(controller,repair)
   if(sequence!==current)return
   if(reply.version!==version||reply.failed||!reply.total)throw Error('Version not ready')
   count=reply.count;total=reply.total
   change(window.storageOK&&reply.ready&&count===total?'ready':'incomplete')
  }catch{if(sequence===current)change('failed')}
 }
 function progress(saved,all){
  count=saved;total=all
  if(status==='checking')paint()
 }
 async function connect(repair=false){
  if(!sw||!window.isSecureContext){change('unavailable');return}
  change('checking')
  const current=++sequence
  try{
   await liftCache.installShell(repair,progress)
   if(current!==sequence)return
   if(sw.controller)audit()
   const reg=await sw.register('./sw.js?v=340',{scope:'./',updateViaCache:'none'})
   if(reg.installing)reg.installing.addEventListener('statechange',e=>{
    if(['activated','installed'].includes(e.target.state)&&!sw.controller)change('reopen')
    if(e.target.state==='redundant'&&status!=='ready')change('failed')
   })
   if(current===sequence&&reg.active&&sw.controller)audit()
   else if(current===sequence&&!reg.installing&&!sw.controller)change('reopen')
  }catch{
   if(current===sequence)change(count&&count<total?'incomplete':'failed')
  }
 }
 async function retry(){
  if(status==='ready')return audit()
  return connect(true)
 }
 async function install(){
  if(!promptEvent||installing||status!=='ready'||asApp())return
  const event=promptEvent
  promptEvent=null;installing=true;paint()
  try{
   await event.prompt()
   accepted=(await event.userChoice).outcome==='accepted'
  }catch{accepted=false}
  finally{installing=false;paint()}
 }
 window.LiftPwa={tile,open,paint,install,retry}
 window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();promptEvent=event;accepted=false;paint()
 })
 window.addEventListener('appinstalled',()=>{installed=true;promptEvent=null;paint()})
 sw?.addEventListener('controllerchange',()=>audit())
 window.addEventListener('online',()=>{if(status==='failed'||status==='incomplete')retry();else paint()})
 window.addEventListener('offline',paint)
 window.addEventListener('pageshow',e=>{if(e.persisted)audit()})
 window.addEventListener('load',()=>{
  connect()
  if(location.hash==='#install')open()
 },{once:true})
 window.addEventListener('hashchange',()=>{if(location.hash==='#install')open()})
})()
