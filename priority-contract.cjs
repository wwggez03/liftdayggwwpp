const fs=require('fs'),vm=require('vm');
const {api,src}=Function('require',fs.readFileSync('tests/integration.cjs','utf8').split('const test=')[0]+'return {api,src}')(require);
vm.runInNewContext(src+`
const p={...defaults,level:'ปานกลาง',goal:'เพิ่มกล้ามเนื้อ',style:'Straight Sets',checks:[],hold:''};
const c0={...config,cap:60,mode:'P',days:3,kind:'ปกติ',ease:'ปกติ'};
// Independent counting: use raw prescription and registry, not coverage(), planned(), directFor() or upcoming().
function oracle(v,f,start,n,pr=p){
 let d=0,ind=0,freq=0,total=0;
 for(let j=0;j<n;j++){
  const day=v.days[(start+j)%v.days.length];let has=false;
  for(const x of day.xs){
   const e=db[x.id]; total+=x.n;
   if(e.main===f||(f===9&&['rdl','drl','stiff'].includes(x.id))){d+=x.n;has=true}
   else if(e.other.includes(f))ind+=x.n;
  }
  freq+=Number(has);
 }
 return {d,ind,freq,total,weighted:d+pr.factor*ind};
}
let multi=0,single=0,volumeMet=0,volumePartial=0,volumeUnmet=0,windows=0,baseCount=0;
for(const mode of ['H','P'])for(const days of [1,2,3,4,5])for(const cap of [45,60]){
 const c={...c0,mode,days,cap},neutral=generate(c,{...p,focus:13});
 assert(validPlan(neutral,p));assert.equal(neutral.focusSpec.id,'none');baseCount++;
 for(let f=0;f<13;f++){
  const pp={...p,focus:f},v=generate(c,pp);
  assert(validPlan(v,pp));assert.equal(v.focusSpec.id,muscleIds[f]);
  assert.deepEqual(v,generate(c,pp));
  assert.equal(count(neutral.days.flatMap(d=>d.xs)),v.focusSpec.baseline);
  assert(count(v.days.flatMap(d=>d.xs))<=v.focusSpec.baseline);
  // Each pre-repair exercise remains on the same day (exposure and sole primary coverage).
  neutral.days.forEach((d,i)=>d.xs.forEach(x=>assert(v.days[i].xs.some(y=>y.id===x.id))));
  let minD=Infinity;
  for(let start=0;start<v.days.length;start++){
   const o=oracle(v,f,start,days,pp),r=priorityReport(v,pp,start,days);windows++;
   for(const k of ['d','ind','freq','weighted'])assert.equal(r[k],o[k]);
   assert.equal(r.ft,Math.min(2,days));assert.equal(r.dt,days===1?1:4);
   assert.equal(r.frequencyStatus,'MET');assert(o.freq>=r.ft);
   assert.equal(r.hardValidity,'VALID');
   assert.equal(r.volumeStatus,o.d>=r.dt?'MET':o.d?'PARTIAL':'UNMET');
   minD=Math.min(minD,o.d);
  }
  if(days===1)single++;else multi++;
  if(minD>=(days===1?1:4))volumeMet++;else if(minD)volumePartial++;else volumeUnmet++;
 }
}
console.log('MP-02/06 independent oracle:',{baseCount,multi,single,windows,volumeMet,volumePartial,volumeUnmet});
assert.equal(multi,208);assert.equal(single,52);
const v=generate(c0,{...p,focus:3}),base=generate(c0,{...p,focus:13});
assert.deepEqual([oracle(base,3,0,3).freq,oracle(base,3,0,3).d,oracle(base,3,0,3).ind,oracle(base,3,0,3).total],[1,2,2,34]);
assert.deepEqual([oracle(v,3,0,3).freq,oracle(v,3,0,3).d,oracle(v,3,0,3).ind,oracle(v,3,0,3).total],[2,4,2,34]);
for(const id of ['sq','bench','dl'])assert.equal(JSON.stringify(v.days.map(d=>d.xs.filter(x=>x.id===id).map(x=>x.n))),JSON.stringify(base.days.map(d=>d.xs.filter(x=>x.id===id).map(x=>x.n))));
const simple=(ids)=>({...v,days:ids.map(ar=>({xs:ar.map(([id,n])=>({...prescribe(id,c0,p),n})),name:'fixture'}))});
const partial=simple([[['side',1]],[['side',1]],[['ohp',2]]]);const r=priorityReport(partial,p,0,3);
assert.equal(r.frequencyStatus,'MET');assert.equal(r.volumeStatus,'PARTIAL');assert.equal(r.d,2);assert.equal(r.ind,2);
assert.equal(priorityReport(v,p,0,0).frequencyStatus,'NOT_APPLICABLE');
assert.equal(priorityReport(v,p,0,0).d,0);
assert.equal(coverage([{id:'ohp',time:0},{id:'ohp',time:0}],p)[3].d,0);
assert.equal(coverage([{id:'ohp',time:0},{id:'ohp',time:0}],p)[3].ind,2);
assert.equal(coverage([{id:'rdl',time:0}],p)[9].d,1);
const now=Date.now();assert.equal(coverage([{id:'side',time:now},{id:'cs',time:now}],p)[3].freq,1);
let flex=0,constrained=0,invalid=0,partialCount=0;
for(const mode of ['H','P'])for(const days of [1,2,3,4,5])for(const f of [0,3,4,9,12]){
 const cc={...c0,mode,days,kind:'ยืดหยุ่น',extraRest:true},vv=generate(cc,{...p,focus:f});
 for(let start=0;start<vv.days.length;start++){
  const q=priorityReport(vv,p,start,days),o=oracle(vv,f,start,days);
  assert.equal(q.freq,o.freq);assert.equal(q.d,o.d);assert(q.freq<=days);assert(validPlan(vv,p));flex++;
 }
}
for(let mask=0;mask<64;mask++)for(let f=0;f<13;f++)for(const cap of [45,60]){
 const eq=equipment.map((_,i)=>i).filter(i=>mask&(1<<i)),pp={...p,eq,focus:f},vv=generate({...c0,cap},pp);
 for(const day of vv.days){assert(minutes(day.xs,pp)<=cap);assert(day.xs.every(x=>allowed(x.id,pp)))}
 const q=priorityReport(vv,pp,0,3),o=oracle(vv,f,0,3);
 assert.equal(q.d,o.d);assert.equal(q.freq,o.freq);assert.equal(q.ft,2);
 if(q.hardValidity==='INVALID')invalid++;
 if(q.frequencyStatus!=='MET')partialCount++;
 constrained++;
}
console.log('MP-03/06 constrained:',{flex,constrained,invalid,partialCount});
for(const patch of [{kind:'ประคอง',cap:30},{ease:'ลดโหลด'},{ease:'กลับมาฝึก'}]){
 const a=generate({...c0,...patch},{...p,focus:3}),b=generate({...c0,...patch},{...p,focus:13});
 assert.equal(JSON.stringify(a.days),JSON.stringify(b.days));assert(a.focusSpec.limited)
}
for(const hold of ['pain','stop','rest','reduce']){
 const a=generate(c0,{...p,focus:3,hold}),b=generate(c0,{...p,focus:13,hold});
 assert.equal(JSON.stringify(a.days),JSON.stringify(b.days));assert(a.focusSpec.limited)
}
const absent=generate(c0,{...p,focus:3,excluded:['side','cs','ms']});
assert.equal(priorityReport(absent,p).reason,'bounded_search_or_manual_edit'); // current p differs
assert.equal(priorityReport(absent,{...p,excluded:['side','cs','ms']}).reason,'no_eligible_direct');
S.plan=clone(v);pref('focus',6);assert.equal(S.plan.focusSpec.id,'side-delt');assert.equal(S.p.focusId,'triceps');
assert(priorityPanel(S.plan).includes('ไหล่ข้าง'));assert(priorityPanel(S.plan).includes('หลังแขน'));
const pack=JSON.parse(packet());const migrated=migrate(pack);assert.equal(migrated.p.focusId,'triceps');assert.equal(migrated.plan.focusSpec.id,'side-delt');
const legacy=JSON.parse(packet());delete legacy.plan.focusSpec;delete legacy.p.focusId;legacy.p.focus=12;
assert.equal(migrate(legacy).p.focusId,'lats');assert(!legacy.plan.focusSpec);
const corrupt=JSON.parse(packet());corrupt.p.focusId='future-id';assert.equal(migrate(corrupt).p.focusId,'none');
assert(validCardioStep({label:'A',run:30,walk:90,rounds:5,min:10}));
assert(!validCardioStep({label:'A',run:30,walk:90,rounds:6,min:10}));
console.log('PASS MP-01–09 contracts, snapshot/migration, recovery, cardio custom-step validation');
`,api)
