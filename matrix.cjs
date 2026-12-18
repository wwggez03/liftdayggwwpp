const fs=require('fs'),vm=require('vm')
const {api,src}=Function('require',fs.readFileSync('tests/integration.cjs','utf8').split('const test=')[0]+'return {api,src}')(require)
vm.runInNewContext(src+`
let total=0,empty=0,over=0,wrong=0,pairs=0,possible=0
for(let m=1;m<64;m++)for(let mode of ['H','P'])for(let days=1;days<=5;days++)for(let cap of [15,20,30,45,60]){
 const p={...defaults,eq:[0,1,2,3,4,5].filter(i=>m&(1<<i))},v=generate({...config,days,mode,cap,kind:cap<45?'ประคอง':'ปกติ'},p)
 total++
 if(v.days.some(d=>!d.xs.length)){empty++;if(empty<5)console.log('empty',m,mode,days,cap)}
 if(v.days.some(d=>d.xs.length&&minutes(d.xs,p)>cap))over++
 if(v.days.some(d=>d.xs.some(x=>!p.eq.includes(db[x.id].eq))))wrong++
 for(const d of v.days)assert.equal(new Set(d.xs.map(x=>x.id)).size,d.xs.length)
 if(days===2&&p.eq.includes(3)&&cap>=20){possible++;if(v.days[0].xs.some(x=>db[x.id].pattern==='ดึงแนวนอน')&&v.days[1].xs.some(x=>['lat','np'].includes(x.id)))pairs++;else console.log("miss",m,mode,cap,v.days.map(d=>d.xs.map(x=>x.id).join()))}
 if([16,31].includes(m)&&days===2)console.log(m,mode,cap,v.days.map(d=>d.xs.map(x=>x.id).join()))
}
console.log({total,empty,over,wrong,pairs,possible})
assert.equal(empty+over+wrong,0);assert.equal(pairs,possible)
`,api)
