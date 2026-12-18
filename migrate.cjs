const fs=require('fs'),vm=require('vm')
const harness=fs.readFileSync('tests/integration.cjs','utf8').split('const src=')[0]
const env=Function('require',harness+'return api')(require)
function run(dir,files,suffix){return vm.runInNewContext(files.map(f=>fs.readFileSync(dir+'/'+f+'.js','utf8')).join('\n')+'\n'+suffix,{...env})}
const raw=run('tests/legacy',['engine','app'],`
start()
let s=act().xs[0].sets[act().xs[0].w]
s.kg=20;s.reps=6;mark(0,act().xs[0].w);finish()
S.logs[0].time-=86400000;save()
start()
s=act().xs[0].sets[act().xs[0].w];s.kg=10;s.reps=8;mark(0,act().xs[0].w)
timerAction('pause')
localStorage.getItem(storeKey)`)
const saved=run('www',['engine','domain','features','app'],`
assert(!readOnly);assert.equal(S.logs.length,1)
assert.equal(recorded(S.logs)[0].kg,20);assert.equal(recorded([act()])[0].kg,10)
assert(S.timer.paused>0);assert.equal(S.v,2)
localStorage.getItem('liftday.th.1')`)
require('assert').equal(saved,raw)
console.log('PASS real 2.6 code fixture: finished log, active session, paused timer and untouched v1 base')
