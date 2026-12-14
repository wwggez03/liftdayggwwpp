'use strict'
// Only cache the static app. Workout data and login redirects never enter this cache.
// This file also runs as a deferred page script. The window downloads the
// bundle before worker registration, so the two paths share one file list.
const liftCache=(()=>{
const version='260'
const root=new URL('./',self.location.href).href
const prefix=new URL(root).pathname==='/'?'liftday-app-v':'liftday-scope-'+encodeURIComponent(root)+'-v'
const name=prefix+version
const assets=new Set(['app.js','engine.js','pwa.js','sw.js','ui.css','phone.css','icon.svg',
 'icon192.png','icon512.png','maskable512.png','lift.webp','manifest.webmanifest']
 .map(path=>root+path+'?v='+version))
const shell=[root,...assets]
async function missing(){
 const cache=await caches.open(name)
 const keys=new Set((await cache.keys()).map(r=>r.url))
 return shell.filter(u=>!keys.has(u))
}
async function installShell(repair=false,progress=()=>{}){
 const cache=await caches.open(name)
 const targets=await missing()
 let count=shell.length-targets.length
 progress(count,shell.length)
 // Reject incomplete installs and HTML login pages returned as assets.
 await Promise.all(targets.map(async url=>{
  const r=await fetch(url,{cache:repair?'reload':url===root?'no-cache':'force-cache',credentials:'same-origin',signal:typeof AbortSignal==='undefined'?undefined:AbortSignal.timeout?.(20000)})
  const html=r.headers.get('Content-Type')?.includes('text/html')
  if(!r.ok||r.redirected||url===root&&!html||url!==root&&html)throw Error('Invalid shell response')
  if(url===root&&!(await r.clone().text()).includes('name="liftday-release" content="'+version+'"'))throw Error('Shell version mismatch')
  if(url.endsWith('manifest.webmanifest?v='+version))await r.clone().json()
  await cache.put(url,r)
  progress(++count,shell.length)
 }))
 if((await missing()).length)throw Error('Incomplete installation')
}
const api={version,assets,name,installShell}
if(typeof document!=='undefined')return api
self.addEventListener('install',e=>e.waitUntil(installShell().then(()=>self.skipWaiting())))
async function activate(){
 await self.clients.claim()
 const keys=await caches.keys()
 await Promise.all(keys.filter(k=>k.startsWith(prefix)&&/^\d+$/.test(k.slice(prefix.length))&&k!==name).map(k=>caches.delete(k)))
}
self.addEventListener('activate',e=>e.waitUntil(activate()))
let repairing
async function inspect(e){
 const port=e.ports[0]
 try{
  if(e.data.type==='liftday-repair'){
   repairing??=installShell(true).finally(()=>{repairing=null})
   await repairing
  }
  const absent=await missing()
  port.postMessage({version,total:shell.length,count:shell.length-absent.length,ready:!absent.length})
 }catch{port.postMessage({version,ready:false,failed:true})}
}
self.addEventListener('message',e=>{
 if(e.ports?.[0]&&['liftday-status','liftday-repair'].includes(e.data?.type))e.waitUntil(inspect(e))
})
async function serve(req,home){
 const cached=()=>caches.match(home?root:req.url,{cacheName:name}).catch(()=>null)
 // The online response always wins on navigation, including 401 and 403.
 // A genuine network failure can reopen the saved, versioned shell.
 if(home){
  if(self.navigator?.onLine===false){
   const hit=await cached()
   if(hit)return hit
  }
  try{return await fetch(req)}catch(error){
   const hit=await cached()
   if(!hit)throw error
   return hit
  }
 }
 return (await cached())||fetch(req)
}
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET')return
 const path=req.url.split('?')[0]
 const home=req.url===root||req.mode==='navigate'&&(path===root||path===root+'index.html')
 if(home||assets.has(req.url))e.respondWith(serve(req,home))
})
return api
})()
