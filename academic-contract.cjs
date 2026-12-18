const fs=require('fs'),vm=require('vm')
const {api,src}=Function('require',fs.readFileSync('tests/integration.cjs','utf8').split('const test=')[0]+'return {api,src}')(require)
vm.runInNewContext(src+`
{
 const now=Date.now(),day=86400000,ready=t=>({time:t,id:uid(),fatigue:1,doms:1,stress:1,pain:0,sleep:4,ready:4,recovered:4})
 for(const k of readinessFields){const x=ready(now);x[k]=null;assert.equal(assess([x],null,now)[0],0,k)}
 const p=clone(defaults)
 registerReadiness(p,{...ready(now-3*day),emergency:true})
 assert(medicalGate(p));assert.equal(p.hold,'stop')
 registerReadiness(p,ready(now-2*day));registerReadiness(p,ready(now-day));registerReadiness(p,ready(now))
 assert(!canReleaseHold(p));assert.equal(recovery([],p)[0],4)
 const prev=clone(p);prev.checks.at(-1).sleep=null;assert(!recordMedicalReview(prev,now))
 assert(recordMedicalReview(p,now));assert(!medicalGate(p));assert.equal(p.hold,'reduce')
 const legacy=JSON.parse(packet());legacy.p.checks=[{...ready(now-2*day),emergency:true},ready(now-day),ready(now)]
 const migrated=migrate(legacy);assert(medicalGate(migrated.p))
 const clean=JSON.parse(packet());const merged=mergeData(clean,migrated);assert(medicalGate(merged.p))
 carryMedicalGate(clean,migrated);assert(medicalGate(clean.p))
 const prior=clone(S);S=migrated;assert(save());loadState();assert(medicalGate(S.p));start();assert(!act());assert(dlg.innerHTML.includes('บุคลากรทางการแพทย์'));S=prior;assert(save())
 const legacyStop=JSON.parse(packet());legacyStop.p.hold='stop';legacyStop.p.since=now-day;assert(medicalGate(migrate(legacyStop).p))
 const bad=JSON.parse(packet());bad.p.medicalReview={kind:'fake',at:now,clearedAt:null};assert.throws(()=>migrate(bad))
 console.log('PASS SCI-01/02: all 7 readiness domains, red flag latch, medical self-report, legacy/import/reload/start blocked')
}
{
 const low=effortFields('rpe',5),high=effortFields('rpe',8),rir=effortFields('rir',5),zero=effortFields('rir',0)
 assert.equal(low.effortRaw,5);assert.equal(low.rir,'');assert.equal(high.rir,2);assert.equal(rir.rpe,'');assert.equal(rir.effortRaw,5);assert.equal(zero.rpe,10)
 assert(!effortKnown(rir));assert(!effortForComparison(low));assert(effortText(low).includes('4+'))
 const x={id:'bench',context:'H|0|bench',n:2,lo:6,hi:8,sets:[0,1].map(()=>({done:true,kg:60,reps:8,...high,rest:120}))}
 assert.equal(comparePerformance(x,clone(x)),0)
 const up=clone(x);up.sets[0].reps=9;assert.equal(comparePerformance(x,up),1)
 Object.assign(up.sets[0],effortFields('rpe',9));assert.equal(comparePerformance(x,up),null)
 const down=clone(x);down.sets[0].reps=7;assert.equal(comparePerformance(x,down),-1)
 Object.assign(down.sets[0],effortFields('rpe',7));assert.equal(comparePerformance(x,down),null)
 const missing=clone(x);Object.assign(missing.sets[0],effortFields('rpe',null));assert.equal(comparePerformance(x,missing),null)
 assert.equal(comparePerformance(x,{...x,context:'different'}),null)
 assert(directFor('rdl',8)&&directFor('rdl',9));assert(db.lat.other.includes(4));assert(db.cg.other.includes(8))
 assert.equal(db.rdl.taxonomyVersion,2);assert(coverageGaps(S.plan).cov.length===13)
 console.log('PASS SCI-03/04/05/06/08: coverage, primary/secondary, raw effort, unknown, four distinct comparison outcomes')
}
{
 const now=Date.now(),day=86400000
 const r={id:'c25k-test',version:2,label:'week 1',run:30,walk:90,rounds:5,min:10,sessions:2,gapHours:24,maxRpe:7,pace:''}
 const row=(t,patch={})=>({id:uid(),time:t,min:10,stepId:r.id,stepVersion:r.version,stepLabel:r.label,run:30,walk:90,rounds:5,complete:true,intensityFollowed:true,rpe:6,symptoms:'none',afterSymptoms:'none',recoveredNext:true,afterAt:t+day,...patch})
 const a=row(now-4*day),b=row(now-2*day)
 assert(validCardioStep(r))
 assert(cardioStepProgress(r,[a,b],now).ready)
 for(const patch of [{stepId:'c25k-other'},{stepId:undefined},{stepVersion:1},{intensityFollowed:false},{rpe:null},{rpe:8},{symptoms:'unknown'},{symptoms:'yes'},{afterSymptoms:'yes'},{recoveredNext:false},{afterAt:undefined},{afterUrgent:true},{urgent:true},{complete:false},{min:9}]){
  assert(!cardioStepProgress(r,[a,{...b,...patch}],now).ready,JSON.stringify(patch))
 }
 assert(!cardioStepProgress(r,[a,{...a,id:uid(),time:a.time+1000}],now).ready)
 const p=clone(defaults);p.checks=[{time:now,id:uid(),fatigue:1,doms:1,stress:1,pain:0,sleep:5,ready:5,recovered:5}]
 const next={...r,walk:75,version:3}
 assert(cardioIncrease(r,next));assert(!cardioAdvanceReason(r,next,[a,b],p,now))
 assert(cardioAdvanceReason(r,next,[a,b],{...p,checks:[]},now))
 assert(cardioAdvanceReason(r,{...next},[a,row(now-1000,{afterAt:now-1})],p,now))
 latchMedical(p,'urgent',now);assert(cardioAdvanceReason(r,next,[a,b],p,now))
 const old={label:'old',run:30,walk:90,rounds:5,min:10};upgradeCardioStep(old);assert(validCardioStep(old));assert.equal(old.id,'c25k-legacy')
 console.log('PASS SCI-07: stable ID/version, prerequisites, duplicate day, symptom/RPE/follow-up, spacing, readiness and emergency gate')
}
`,api)
