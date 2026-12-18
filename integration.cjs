const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const cache=new Map(),nodes={}
const node=s=>nodes[s]??={value:({'#cap':'45','#days':'3','#kind':'ปกติ','#mode':'H','#ease':'ปกติ'})[s]??'',classList:{toggle(){}},close(){},showModal(){},setAttribute(){},insertAdjacentHTML(){},addEventListener(){},querySelector(){return null}}
const api={assert,crypto:require('crypto').webcrypto,console,structuredClone,performance,window:{addEventListener(){},scrollTo(){}},document:{documentElement:node('html'),querySelector:node,querySelectorAll(){return []},addEventListener(){}},localStorage:{getItem(k){return cache.get(k)??null},setItem(k,s){cache.set(k,s)},removeItem(k){cache.delete(k)}},navigator:{},setInterval(){},clearTimeout(){},setTimeout(){},alert(s){throw Error(s)},confirm(){return true},prompt(){return '12'}}
const src=['engine','domain','features','app'].map(k=>fs.readFileSync('www/'+k+'.js','utf8')).join('\n')
const test=fs.readFileSync('tests/spec.js','utf8')
vm.runInNewContext(src+'\n'+test,api)
vm.runInNewContext(src+'\nassert.equal(S.logs.length,1);assert(!readOnly);console.log("PASS reload")',{...api})
