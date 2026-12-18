const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
async function check(root,broken){
 const events={},store=new Map(),legacy='liftday-scope-'+encodeURIComponent(root)+'-v260'
 const cache={keys:async()=>[...store.keys()].map(url=>({url})),put:async(u,r)=>store.set(u,r)}
 let offline=false,removed=[]
 const context={self:{location:{href:root+'sw.js?v=351'},addEventListener:(n,f)=>events[n]=f},URL,Response,AbortSignal,encodeURIComponent,caches:{open:async()=>cache,keys:async()=>[legacy,'foreign'],delete:async k=>removed.push(k),match:async u=>store.get(u)},fetch:async url=>{
 if(offline)throw Error('offline')
 const file=new URL(url.url||url).pathname.slice(new URL(root).pathname.length)||'index.html'
 if(broken&&file==='engine.js')throw Error('interrupted')
 return new Response(fs.readFileSync('www/'+file),{headers:{'Content-Type':file==='index.html'?'text/html':'application/octet-stream'}})
 }}
 vm.runInNewContext(fs.readFileSync('www/sw.js','utf8'),context)
 let promise
 const dispatch=(name,extra={})=>{events[name]({waitUntil:x=>promise=x,respondWith:x=>promise=x,...extra});return promise}
 if(broken){await assert.rejects(dispatch('install'));assert.equal(removed.length,0);return}
 await dispatch('install');assert.equal(store.size,15)
 await dispatch('activate');assert.deepEqual(removed,[legacy])
 offline=true
 for(const url of store.keys())assert((await dispatch('fetch',{request:{url,mode:'navigate',method:'GET'}})).ok)
 let answer;await dispatch('message',{ports:[{postMessage:r=>answer=r}],data:{type:'liftday-status'}})
 assert(answer.ready)
}
;(async()=>{for(const failure of [true,false])await check('https://example.test/app/',failure);console.log('PASS SW simulated install, interruption, scoped cleanup, offline shell and 14 assets')})()
