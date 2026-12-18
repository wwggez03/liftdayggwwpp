const fs=require('fs'),assert=require('assert'),exec=require('child_process').execFileSync
const files=fs.readdirSync('www')
for(const f of files.filter(k=>k.endsWith('.js')))exec(process.execPath,['--check','www/'+f])
const manifest=JSON.parse(fs.readFileSync('www/manifest.webmanifest'))
for(const i of manifest.icons)assert(files.includes(i.src.split('?')[0]))
const html=fs.readFileSync('www/index.html','utf8')
for(const [,name] of html.matchAll(/(?:href|src)="([^"?]+)/g))assert(files.includes(name))
console.log('PASS static build',files.length,'files')
