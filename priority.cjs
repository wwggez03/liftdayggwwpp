const fs=require('fs'),vm=require('vm');
const {api,src}=Function('require',fs.readFileSync('tests/integration.cjs','utf8').split('const test=')[0]+'return {api,src}')(require);
vm.runInNewContext(src+`
const base={...config,mode:'P',days:3,cap:60,kind:'ปกติ',ease:'ปกติ'};
const p={...defaults,goal:'เพิ่มกล้ามเนื้อ',level:'ปานกลาง',focus:3,style:'Straight Sets'};
const stat=(v,p)=>{const o=coverage(planned(v.days),p)[p.focus];return [o.freq,o.d,o.ind]};
const show=(c,p)=>{const v=generate(c,p);console.log(c.mode,c.days,c.cap,c.kind,c.ease, 'focus',muscles[p.focus], 'directDays/sets/indirect',stat(v,p), 'valid',validPlan(v,p), 'days',v.days.map(d=>[d.name,minutes(d.xs,p),d.xs.map(x=>x.id+':'+x.n).join(' ')]));return v;};
const before=show(base,p);
assert.deepEqual(stat(before,p),[2,4,2]);assert.equal(planned(before.days).length,34);
console.log('All profiles focus: 3-day,60 minute normal');
for(const mode of ['H','P']){const result=[];for(let focus=0;focus<13;focus++){const pp={...p,focus};const v=generate({...base,mode},pp);result.push(muscles[focus]+'='+stat(v,pp).join('/'));}console.log(mode,result.join(' | '))}
console.log('Lateral raise days/sets/indirect across normal schedule with 45/60 min');
for(const mode of ['H','P'])for(let days=1;days<=5;days++)for(let cap of [45,60]){const cc={...base,mode,days,cap};const v=generate(cc,p);console.log(mode,days,cap,stat(v,p).join('/'),v.days.map(d=>d.xs.filter(x=>db[x.id].main===3).map(x=>x.id+'x'+x.n).join(',')||'-').join('|'))}
let total=0,zero=0,one=0,pass=0,invalid=0,eligible=0;
for(const mode of ['H','P'])for(let days=2;days<=5;days++)for(let cap of [45,60])for(let focus=0;focus<13;focus++){
 const pp={...p,focus};const v=generate({...base,mode,days,cap},pp);const [freq]=stat(v,pp);total++;if(!validPlan(v,pp))invalid++;if(freq===0)zero++;else if(freq===1)one++;else pass++;
 assert(validPlan(v,pp));if(focus===3)assert(freq>=2);S.p=pp;if(freq<2){assert(planFacts(v).includes("ยังไม่ถึงเป้า"));console.log("gap",mode,days,cap,muscles[focus])}
}
console.log('normal configs (2-5 days,45/60 mins,13 muscles excluding unspecified)',{total,zero,one,pass,invalid});
show({...base,cap:30,kind:'ประคอง'},p);
show(base,{...p,eq:[0,2,3,4],excluded:['ms']});
assert.equal(stat(generate(base,{...p,excluded:["side","cs","ms"]}),p)[0],0);S.p=p;
show(base,{...p,excluded:['side','cs','ms']});
show(base,{...p,avoid:['ไหล่']});
show({...base,ease:'ลดโหลด'},p);
pref('focus',3);assert.equal(S.p.focus,3);assert.equal(JSON.parse(localStorage.getItem(storeKey)).p.focus,3);
pref('focus',6);assert.equal(S.p.focus,6);assert.equal(JSON.parse(localStorage.getItem(storeKey)).p.focus,6);
console.log('PERSISTENCE: pass changing focus and saved value');
// check selection through actual preview handler
$('#mode').value='P';$('#days').value='3';$('#cap').value='60';$('#kind').value='ปกติ';$('#ease').value='ปกติ';$('#extraRest').checked=false;
pref('focus',3);preview();assert.deepEqual(pending.days.map(d=>d.xs.map(x=>x.id)),before.days.map(d=>d.xs.map(x=>x.id)));console.log('PREVIEW UI handler reproduced selection:',stat(pending,S.p));
`,api)
