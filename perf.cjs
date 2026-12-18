const fs=require('fs'),vm=require('vm'),assert=require('assert'),zlib=require('zlib')
for(const dir of [...process.argv.slice(2),'www']){
 if(!fs.existsSync(dir))continue
 const current=fs.existsSync(dir+'/domain.js')
 const files=current?['engine','domain','features','app']:['engine','app']
 const code=files.map(f=>fs.readFileSync(dir+'/'+f+'.js','utf8')).join('\n')
 const gzip=fs.readdirSync(dir).filter(f=>f.endsWith('.js')).reduce((n,f)=>n+zlib.gzipSync(fs.readFileSync(dir+'/'+f)).length,0)
 const env=fs.readFileSync('tests/integration.cjs','utf8').split('const src=')[0]
 const api=Function('require',env+'return api')(require)
 vm.runInNewContext(code+`
 {
 const p=prescribe('bi',config,defaults);p.n=${process.env.LIFTDAY_BENCH_SESSIONS==='10000'?1:10};p.w=0
 const sample=live(p)
 sample.sets.forEach(s=>Object.assign(s,{done:true,kg:10,reps:10,rpe:8,rir:2}))
 S.logs=Array.from({length:${process.env.LIFTDAY_BENCH_SESSIONS==='10000'?10000:1000}},(_,i)=>{
 const l={time:Date.now()-(${process.env.LIFTDAY_BENCH_SESSIONS==='10000'?10001:1001}-i)*86400000,xs:[clone(sample)],min:30,pre:[],post:[],name:'test',c:config,id:crypto.randomUUID()}
 if(typeof setIdentifiers==='function')setIdentifiers(l)
 return l})
 assert.equal(recorded(S.logs).length,10000)
 const bytes=JSON.stringify(S).length
 const times=[]
 for(let i=0;i<20;i++){
  let t=performance.now()
  openPage(5);openPage(7);openPage(0)
  times.push(performance.now()-t)
 }
 S.active={time:Date.now(),id:crypto.randomUUID(),xs:[clone(sample)],c:config,name:'test',already:0,pre:[],post:[]}
 assert(save());const writes=[]
 for(let i=0;i<100;i++){
 const t=performance.now();startTimer(0,0,120);assert(saveLive());stopTimer();writes.push(performance.now()-t)
 }
 console.log('${dir}',{gzipJS:${gzip},jsonChars:bytes,navMedianMs:times.sort((a,b)=>a-b)[9].toFixed(2),journalP95ms:writes.sort((a,b)=>a-b)[94].toFixed(3)})
 }`,api)
}
