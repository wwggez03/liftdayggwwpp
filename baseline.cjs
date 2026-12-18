// Offline deterministic regression checks. No real user data or browser required.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const cache=new Map()
const api={assert,console,structuredClone,window:{addEventListener(){}},document:{documentElement:{classList:{toggle(){}}},querySelector(){return {classList:{toggle(){}},close(){},showModal(){}}},addEventListener(){}},localStorage:{getItem(k){return cache.get(k)??null},setItem(k,s){cache.set(k,s)},removeItem(k){cache.delete(k)}},navigator:{},setInterval(){},clearTimeout(){},setTimeout(){},alert(s){throw Error(s)},confirm(){return true},prompt(){return '12'}}
api.window.scrollTo=()=>{}
const src=['engine','app'].map(k=>fs.readFileSync('www/'+k+'.js','utf8')).join('\n')
vm.runInNewContext(src+'\n'+String.raw`
let configs=0
for(const mode of ['H','P'])for(let days=1;days<=5;days++)for(let cap of [45,60])for(let kind of ['ปกติ','ยืดหยุ่น','ประคอง'])for(let ease of ['ปกติ','ลดโหลด','กลับมาฝึก'])for(let style of ['Straight Sets','Top Set + Back-off']){
 let c={mode,days,cap,kind,ease},plan=generate(c,{...defaults,style})
 assert.equal(plan.days.length,kind==='ปกติ'?days:Math.min(3,days))
 for(const d of plan.days){assert(d.xs.length>=3);assert(minutes(d.xs)<=cap);assert.equal(count(d.xs),planned([d]).length)}
 if(cap===60){
  let longer=generate({...c,extraRest:true},{...defaults,style})
  assert.equal(planned(longer.days).length,planned(plan.days).length)
  assert(longer.days.every((d,i)=>minutes(d.xs)<=60&&minutes(d.xs)>=minutes(plan.days[i].xs)))
 }
 validate({...S,plan});configs++
}
for(let a of keys)for(let b of choices(a,config,defaults))if(tier(a,b,config)===1)assert(db[a].pattern===db[b].pattern&&db[a].main===db[b].main)
assert.equal(choices('bench',config,{...defaults,eq:[1],excluded:['dbp']}).includes('dbp'),false)
assert(!choices('bench',config,defaults).includes('row'))
assert.equal(recovery([],defaults)[0],0)
let rec=pre=>Array.from({length:3},()=>({pre,post:[]}))
assert.equal(recovery(rec([1,1,1,4,4,1,4,4]),defaults)[0],1)
assert.equal(recovery(rec([4,4,1,4,4,1,4,4]),defaults)[0],2)
assert.equal(recovery(rec([4,4,1,1,4,1,4,4]),defaults)[0],3)
assert.equal(recovery(rec([4,4,1,1,4,5,4,4]),defaults)[0],4)
assert.equal(recovery(rec([1,5,1,4,4,1,4,4]),defaults)[0],1)
validate(S);start()
let x=act().xs[0]
x.sets.forEach((s,i)=>{Object.assign(s,{kg:40,reps:8,rpe:7,rir:3});mark(0,i)})
assert.equal(recorded([act()]).length,2)
assert.equal(S.timer.sec,180);timerAction('pause');assert(S.timer.paused>0)
timerAction(15);assert(S.timer.paused>180000)
timerAction('pause');timerAction('reset');assert.equal(S.timer.paused,null)
validate(JSON.parse(JSON.stringify(S)));finish();assert.equal(S.logs.length,1)
assert.equal(advice(x,S.logs,S.p,config)[1],undefined)
assert.equal(coverage(recorded(S.logs),S.p)[7].hard,2)
assert.equal(coverage(recorded(S.logs),S.p)[9].ind,2)
assert(csvData().includes('Back Squat'))
install(generate({...config,mode:'P'},defaults));assert.equal(S.logs.length,1);resetPlan();assert.equal(S.logs.length,1)
validate(JSON.parse(JSON.stringify(S)))
let z=clone(S);z.logs[0].xs[0].sets[0].kg=-1;assert.throws(()=>validate(z))
z=clone(S);z.plan.days[0].xs[0].id='bogus';assert.throws(()=>validate(z))
z=clone(S);z.plan.days[0].xs[0].kg='<img>';assert.throws(()=>validate(z))
// Reproduce the failure cases found during the V1 audit.
let good=[1,1,1,5,5,1,5,5],hurt=[1,1,5,5,5,1,5,5],tired=[5,5,1,1,1,5,1,1]
function sample(id,kg,reps,before=good,after=good,offset=1){
 let x=live(prescribe(id,config,defaults))
 for(let s of x.sets)if(!s.warm)Object.assign(s,{kg,reps,rpe:8,rir:2,done:true})
 return {xs:[x],pre:before,post:after,time:Date.now()-offset*86400000,c:config,name:'test',min:38}
}
let side=prescribe('side',config,defaults)
let safe=[3,2,1].map(i=>sample('sq',40,8,good,good,i))
let risk=[...safe.slice(0,2),sample('sq',40,8,hurt,good)]
assert.equal(recovery(risk,defaults)[0],4)
assert.equal(recovery(risk.concat(safe),defaults)[0],4)
assert(!advice(x,risk,defaults,config)[1])
assert.equal(advice(x,safe,defaults,config)[1],42.5)
assert(!advice(x,safe,defaults,{...config,ease:'ลดโหลด'})[1])
let incomplete=[sample('sq',40,8,tired,tired,3),sample('sq',40,8,tired,tired,2),sample('sq',40,8,[],[])]
assert.equal(recovery(incomplete,defaults)[0],3)
assert(!advice(x,incomplete,defaults,config)[1])
let light=[3,2,1].map(i=>sample('side',2.5,15,good,good,i))
assert(!advice(side,light,defaults,config)[1])
assert(!advice(side,light,{...defaults,steps:{side:2.5}},config)[1])
assert.equal(advice(side,light,{...defaults,steps:{side:.125}},config)[1],2.625)
assert.equal(advice(x,[sample('sq',40,7),sample('sq',39.8,7),sample('sq',40,7)],defaults,config)[2],1)
assert.equal(patternTrend(x,[sample('sq',40,7),sample('sq',38,7),sample('sq',37,7)].map(l=>l.xs[0]),defaults),'down')
assert.equal(tier('sq','air',config),3)
assert.equal(tier('sq','fs',config),2)
assert.equal(tier('sq','high',config),1)
assert.equal(coverage([{id:'rdl'},{id:'sq'}],defaults)[9].weighted,1.5)
let flex=generate({...config,mode:'P',kind:'ยืดหยุ่น',days:5},defaults)
assert.equal(planned(upcoming(flex)).length,53)
let single=generate({...config,days:1},defaults).days[0].xs.map(live)
single[0].sets.at(-1).done=true
let a=adherence([{xs:single}]);assert.equal(percent(a.done,a.sets),'10%');assert.equal(a.full,0)
single[0].sets.pop();assert.equal(adherence([{xs:single}]).sets,10)
let inconsistent=clone(S)
inconsistent.logs[0].xs[0].sets[0].rir=8
assert.throws(()=>validate(inconsistent))
let old=clone(S);for(let k of ['fractional','steps','smallStep','isoLimit','limitPct','band'])delete old.p[k]
for(let k of ['recent','minimum','mild','accum','streak','base','setup','warmTime','setTime','repTime'])delete old.p[k]
for(let l of old.logs)for(let y of l.xs)delete y.goalSets
upgrade(old);validate(old);assert.equal(old.logs.length,S.logs.length)
let stored=clone(S)
S.active=sample('sq',40,8);S.active.already=0;let tracked=S.active.xs[0].sets[2]
startTimer(0,2,180);S.timer.start-=240000;S.timer.end-=240000;tick()
assert(S.timer.expired);validate(JSON.parse(JSON.stringify(S)))
timerAction('end');assert.equal(tracked.restMode,'measured');assert(Math.abs(tracked.rest-240)<=1)
startTimer(0,2,180);stopTimer();assert.equal(tracked.restMode,'unknown')
for(let html of [session(),adherenceView(safe),stepField('sq')])for(const match of html.matchAll(/on[a-z]+="([^"]+)"/g))new Function(match[1])
S=stored;save()
console.log('V2: severe pain, incomplete recovery, microloading, plateau, rolling, adherence, fractional, timer, backup migration, invalid RPE/RIR passed')


for(const fn of [home,plans,prep,editor,library,progress,recoverPage,historyPage,evidence,settings]){
 let html=fn();assert(!html.includes('NaN')&&!html.includes('undefined'));for(const match of html.matchAll(/on[a-z]+="([^"]+)"/g))new Function(match[1])
}
console.log(configs,'plan variants,',keys.length,'exercises, recovery, timer, logs, recommendations, switching, restore, invalid data and views OK')
`,api)
vm.runInNewContext(src+'\nassert(!readOnly);assert.equal(S.logs.length,1);console.log("reload OK")',{...api})

