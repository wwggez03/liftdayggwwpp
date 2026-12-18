{
assert(!readOnly)
for(let i=0;i<11;i++){openPage(i);assert(view.innerHTML.length>60)}
openPage(0)
console.log('PASS 11 view templates')
const full={...defaults,gear:[...Object.keys(gear),...keys],eq:[0,1,2,3,4,5]}
let total=0
for(const p of [defaults,full])for(const mode of ['H','P'])for(let days=1;days<=5;days++)for(const cap of [45,60,30,20,15])for(const ease of ['ปกติ','กลับมาฝึก','ลดโหลด']){
 const v=generate({mode,days,cap,ease,kind:cap<45?'ประคอง':'ปกติ'},p)
 assert(validPlan(v,p),JSON.stringify(v.c))
 if(days===2&&p===full&&cap>=45){
 assert(v.days[0].xs.some(x=>x.id==='cr'))
 assert(v.days[1].xs.some(x=>x.id==='lat'))
 }
 assert(v.days.every(d=>d.xs.every(x=>p.eq.includes(db[x.id].eq))))
 total++
}
assert.equal(seconds([{id:'bi',n:3,w:0,hi:10,rest:120}],{...defaults,setTime:30,repTime:3,setup:60}),870)
for(const [a,b] of [['bench','row'],['bench','side'],['lat','bench'],['cr','lat'],['ext','curl'],['rdl','ext'],['rdl','lp'],['side','dp'],['rear','ohp'],['bi','tri']])assert(!tier(a,b,config))
assert(tier('bench','dbp',config));assert(!choices('bench',config,{...defaults,eq:[]}).length)
console.log('PASS',total,'configs, equipment, variations, time')
const oracles={"2": [106.67, 102.86, 107.18, 111.44, 105.0, 105.15, 104.21], "5": [116.67, 112.5, 117.46, 119.01, 112.5, 116.58, 113.71], "10": [133.33, 133.33, 125.89, 130.93, 125.0, 134.75, 134.07]}
for(const [i,f] of Object.keys(formulas).entries()){
 for(const r of [2,5,10])assert.equal(+estimate(f,100,r).toFixed(2),oracles[r][i])
 for(const r of [2,5,10])assert.equal(estimate(f,200,r),estimate(f,100,r)*2)
 for(const r of [0,1,2.5,11,37])assert.equal(estimate(f,100,r),null)
 for(const w of [0,-1,NaN,Infinity,Number.MAX_VALUE])assert.equal(estimate(f,w,5),null)
}
assert.equal(estimate('Epley',100,5,2).toFixed(2),'123.33')
assert.equal(feasible(estimate('Epley',100,5)*.8,20,2.5),92.5)
for(const [row,n] of [[{kg:60,reps:10},600],[{kg:20,reps:10,implements:2},400],[{kg:20,left:10,right:10},400],[{kg:20,left:10,right:8},360],[{kg:60,reps:4,outcome:'failed'},240]])assert.equal(volume(row),n)
console.log('PASS 7 formula displays, domain, scaling, VL')
const now=Date.now(),ready={time:now,id:uid(),pain:0,fatigue:2,ready:4,recovered:null,stress:null,sleep:null,doms:null}
const bad={...ready,fatigue:8,stress:7}
assert.equal(assess([])[0],0);assert.equal(assess([ready])[0],1)
assert.equal(assess([{...ready,fatigue:8}])[0],2)
assert.equal(assess([{...bad,time:now-86400000},bad])[0],3)
assert.equal(assess([{...bad,time:now-86400000,decline:true},{...bad,decline:true}])[0],4)
assert.equal(assess([{time:now,emergency:true}])[0],4)
const x={...prescribe('bench',config,defaults),n:3,lo:6,hi:8,w:0}
const match={...live(x),context:'H|0|bench',sets:Array.from({length:3},()=>({done:true,kg:60,reps:8,rpe:8,rir:2,rest:120}))}
const log={time:now,c:config,status:'completed',xs:[match]}
const rec=(checks=[ready])=>advice(x,[log],{...defaults,checks},config)[1]
assert.equal(rec(),62.5);assert(!rec([]));assert(!rec([bad]))
match.sets[2].reps=6;assert(!rec());match.sets[2].reps=8;match.sets[0].rpe='';assert(!rec())
assert.equal(budget([{time:now,min:4},{time:now,min:8}],config).minutes,12)
assert.equal(budget([{time:now,min:4},{time:now,min:8}],config).days,1)
assert.equal(new Date(weekStart(Date.parse('2026-12-13T17:00Z'))).toISOString(),'2026-12-13T17:00:00.000Z')
console.log('PASS recovery, progression, calendar')
S.p.checks.push(ready)
start();assert(act());const movement=act().xs[0],j=movement.w,s=movement.sets[j]
Object.assign(s,{kg:60,reps:4,rpe:8,rir:2})
mark(0,j);assert(S.timer);assert(s.done)
timerAction('pause');assert(S.timer.paused>0);timerAction('pause');assert.equal(S.timer.paused,null)
const backup=packet()
migrate(JSON.parse(backup));loadState();assert(act().xs[0].sets[j].done)
finish();assert.equal(S.logs.length,1);assert.equal(S.active,null)
const data=JSON.parse(packet());assert.equal(JSON.stringify(migrate(clone(data)).logs),JSON.stringify(data.logs))
assert.equal(mergeData(data,clone(data)).logs.length,1)
assert.throws(()=>migrate({...data,v:99}))
assert.throws(()=>migrate(JSON.parse('{"__proto__":{}}')))
const orphan=clone(data);orphan.logs[0].xs[0].sets[0].session='bad';assert.throws(()=>migrate(orphan))
const old=clone(data);old.v=1;assert.equal(migrate(old).logs[0].xs[0].sets[j].kg,60)
S.logs[0].xs[0].note=' =cmd';assert(csvData().includes("' =cmd"))
openPage(3);property(0,'n',1);assert.notEqual(S.editor,S.plan);undo(true)
openPage(5);openPage(7)
console.log('PASS start, timer, commit, restore, duplicate, v1, orphan, CSV, editor')
const priorData=localStorage.getItem(storeKey),write=localStorage.setItem
localStorage.setItem=()=>{throw Error('quota')};assert(!save());assert.equal(localStorage.getItem(storeKey),priorData);localStorage.setItem=write;assert(save(true))
console.log('PASS quota, retry')
}
{
 const monday=Date.parse('2026-12-14T03:00Z'),logs=[0,1,2].map(d=>({time:monday+d*86400000,min:20}))
 const b=budget(logs,{days:2},monday+3*86400000)
 assert.equal(b.left,0);assert.equal(b.days,3)
 assert.equal(adherence([]).sets,0)
 const row=coverage(['bench','bench','im','im','im','im'].map((id,time)=>({id,time})),defaults)
 assert.equal(row[6].weighted,3)
 const mock=coverage(['tri','tri','im','im','im','im'].map((id,time)=>({id,time})),defaults)
 assert.equal(mock[6].weighted,4)
 const p=clone(defaults);p.gear.push('wide');p.excluded.push('lat','np','pull','ap')
 assert(!choices('lat',config,p).length)
 const data=JSON.parse(packet())
 data.logs[0].xs[0].note='<script>unsafe</script>'
 let before=S;S=migrate(data);assert(!historyPage().includes('<script>unsafe'));S=before
 const duplicate=clone(data);duplicate.logs.push(clone(duplicate.logs[0]));assert.throws(()=>migrate(duplicate))
 const exp=clone(data);exp.p.scope='invalid';assert.throws(()=>migrate(exp))
 console.log('PASS 5 to 2 budget, fractional counting, filtering, HTML escaping, duplicates, invalid scope')
}
{
 const c={...config,days:2}
 const plan=generate(c,defaults)
 const a=plan.days[0],b=plan.days[1]
 assert(!routine(a).includes('ตัดท่าตามข้อจำกัด'))
 assert(!lineup(a).includes('ตัดท่าตามข้อจำกัด'))
 assert(restrictions('bench',{...defaults,excluded:['bench'],avoid:['ไหล่']}).join(' ').includes('ไหล่'))
 assert(!planNotes({xs:[],miss:['<img>']}).includes('<img>'))
 assert(generate({...c,cap:15,kind:'ประคอง'},defaults).days.some(d=>d.miss.some(m=>m.includes('15 นาที'))))
 assert.equal(equipment.join(','),'บาร์เบล,ดัมเบล,เครื่องฝึก,เคเบิล,น้ำหนักตัว,บาร์พิเศษ')
 assert.equal(equipmentChecks().match(/type="checkbox"/g).length,6)
 for(let mask=1;mask<64;mask++){
  const eq=equipment.map((_,i)=>i).filter(i=>mask&(1<<i))
  const p={...defaults,eq,gear:[]}
  for(const id of keys){
   assert.equal(allowed(id,p),eq.includes(db[id].eq),id)
   assert(!allowed(id,{...p,excluded:[id]}))
  }
  assert(generate(c,p).days.every(d=>d.xs.every(x=>eq.includes(db[x.id].eq))))
 }
 console.log('PASS six controls, 63 combinations,',keys.length,'exercises, exclusions and plans')
}

{
 openPage(9)
 assert(view.innerHTML.includes('อุปกรณ์ที่มี'))
 assert(!view.innerHTML.includes('openKit'))
 const original=S.p.eq.slice()
 const i=5
 changeEquipment(i,{checked:!original.includes(i)})
 assert.equal(S.p.eq.includes(i),!original.includes(i))
 assert.equal(JSON.parse(packet()).p.eq.includes(i),!original.includes(i))
 changeEquipment(i,{checked:original.includes(i)})
 assert.deepEqual(S.p.eq,original)
 console.log('PASS direct toggle and restore')
}
{
 openPage(1)
 quickPlan(1,30,'ประคอง')
 assert.equal(pending.c.kind,'ประคอง')
 quickPlan(2,45,'ปกติ')
 const previewed=pending
 S.saved.push(clone(S.plan));compareSaved(0)
 assert.equal(pending,previewed)
 S.saved.pop()
 assert(!canRepeat({reps:0,outcome:'failed'}))
 assert(canRepeat({reps:8,outcome:'completed'}))
 const old=S,first=weekStart(),time=first+3600000
 S={...S,logs:[{...S.logs[0],time,min:35}],cardio:[{time,min:8},{time:time+86400000,min:10}],p:{...S.p,scope:'all'}}
 assert.equal(weekData(first).days,2)
 assert.equal(weekData(first).minutes,53)
 S.p.scope='weights';assert.equal(weekData(first).days,1);assert.equal(weekData(first).minutes,35)
 logDate=dayKey(time);logQuery='=cmd';assert.equal(matchingLogs().length,1)
 logQuery='<img>';assert(!historyPage().includes('<img>'))
 logQuery=logDate=''
 S=old
 const write=localStorage.setItem
 localStorage.setItem=()=>{throw Error('quota')}
 removeLog(0);assert.equal(S.logs.length,1)
 localStorage.setItem=write;assert(save(true))
 console.log('PASS preview isolation, repeats, weekly totals, history filter, rollback')
}
{
 const p={...defaults,eq:[4],excluded:['invRow','pull','slide']}
 for(const mode of ['H','P']){
  const plan=generate({...config,days:2,mode},p)
  assert(validPlan(plan,p))
  assert(plan.days.every(d=>d.xs.every(x=>!p.excluded.includes(x.id))))
  const short=generate({...config,days:2,mode,kind:'ประคอง',cap:15},defaults)
  assert(short.days.every(d=>d.miss.some(m=>m.includes('ยังขาด'))))
  const blocked={...defaults,excluded:keys.slice()}
  assert(!validPlan(generate({...config,mode},blocked),blocked))
 }
 const x={...prescribe('sq',config,defaults),n:1},y={...prescribe('cr',config,defaults),n:1}
 assert.equal(seconds([x,y],defaults)-seconds([x,{...y}],defaults),0)
 assert.equal(seconds([x,y],defaults)-seconds([{...x,rest:90},y],defaults),90)
 console.log('PASS unavailable bars, explicit exclusions, 15-minute warning, transitions')
}
