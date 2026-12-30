import {execFileSync} from 'node:child_process'
import {readFileSync, readdirSync} from 'node:fs'

const tracked = new Set(execFileSync('git',['ls-files','public'],{encoding:'utf8'}).trim().split(/\r?\n/))
const prefix = '/Portfolio/'
const exported = new Set(readdirSync('out',{recursive:true}).map(f=>f.replaceAll('\\','/')))
const bad = new Set()
for (const file of readdirSync('out',{recursive:true})) {
  if (!/\.(html|css)$/.test(file)) continue
  const source = readFileSync('out/'+file,'utf8')
  for (const [,value] of source.matchAll(/(?:\b(?:src|href|poster)="|url\(["']?)([^"')\s]+)/g)) {
    if (/^(?:#|https?:|mailto:|data:)/.test(value)) continue
    const base = 'http://localhost'+prefix+file.replaceAll('\\','/')
    const path = decodeURIComponent(new URL(value,base).pathname)
    if (!path.startsWith(prefix)) { bad.add(value); continue }
    const name = path.slice(prefix.length)
    if (!name) continue
    if (!exported.has(name)) bad.add(value)
    if (name.startsWith('_next/') || name === 'favicon.ico') continue
    if (!value.startsWith(prefix) || !tracked.has('public/'+name)) bad.add(value)
  }
}
if (bad.size) throw Error('Invalid asset URLs '+[...bad].join(', '))
console.log('Export asset paths match tracked files')
