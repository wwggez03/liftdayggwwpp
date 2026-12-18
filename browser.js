// Run only in isolated test copy, with unique data namespace.
(async()=>{
 const out=document.createElement('pre')
 out.style='white-space:pre-wrap;position:fixed;inset:0;background:white;color:black;z-index:99999;overflow:auto'
 document.body.append(out)
 const print=t=>{out.textContent+=t+'\n'}
 const test=(x,t)=>{if(!x)throw Error(t);print('PASS '+t)}
 try{
  await navigator.locks.query()
  window.confirm=()=>true;window.prompt=()=>'12';window.alert=s=>{throw Error(s)}
  test(window.storageOK&&S.logs.length===0,'isolated')
  for(const dark of [false,true]){
   S.p.dark=dark
   for(let i=0;i<11;i++){
    openPage(i)
    if(document.documentElement.scrollWidth>innerWidth)print('overflow '+i+' '+document.documentElement.scrollWidth)
   }
  }
  print('rendered 22 views at '+innerWidth)
  openPage(9);test(view.querySelectorAll('.equipmentChecks input').length===6,'six')
  openPage(1);quickPlan(1,30,'ประคอง');test(pending.c.cap===30&&$('#kind').disabled,'short')
  quickPlan(2,45,'ปกติ');test(!$('#kind').disabled&&pending.c.days===2,'normal')
  S.saved.push(clone(S.plan));compareSaved(0);dlg.close();test(pending.c.days===2,'compare')
  openPage(0);start()
  const x=act().xs[0],j=x.w,s=x.sets[j]
  if(phone())goMove(0,j)
  for(const [k,v] of [['kg',60],['reps',8],['rpe',8]]){
   const input=document.getElementById('s0-'+j+'-'+k)
   input.value=v;input.dispatchEvent(new Event('input',{bubbles:true}))
  }
  mark(0,j);mark(0,j)
  test(s.done&&s.rir===2&&S.timer,'set commit and double-tap')
  timerAction('pause');loadState()
  test(S.timer.paused>0&&act().xs[0].sets[j].kg===60,'restored')
  finish();test(S.logs.length===1&&!act(),'finish')
  $('#logQuery').value='zzzz';filterLogs();test(view.innerText.includes('ไม่พบประวัติ'),'filter')
  filterLogs(true);test(matchingLogs().length===1,'reset')
  openPage(5);test(view.querySelectorAll('.weeks button').length===4,'chart')
  cardioForm();test($('#intervals').hidden,'hide');$('#activity').selectedIndex=2;toggleIntervals();test(!$('#intervals').hidden,'intervals');document.querySelector('#mins').value=10;saveCardio()
  test(S.cardio.length===1,'cardio')
  openPage(3);property(0,'n',1);undo(true);openPage(5)
  test(migrate(JSON.parse(packet())).logs.length===1,'backup')
  openPage(10);for(const [id,v] of [['rmKg',100],['rmReps',5]]){const el=document.getElementById(id);el.value=v;el.dispatchEvent(new Event('input'))}
  test(view.innerText.includes('116.67'),'calculator')
  print('DONE')
 }catch(e){print('FAIL '+e.stack)}
})()
