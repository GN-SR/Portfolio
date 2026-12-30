import {execFileSync} from 'node:child_process'
import {readFileSync, readdirSync} from 'node:fs'

const tracked = new Set(execFileSync('git',['ls-files','public'],{encoding:'utf8'}).trim().split(/\r?\n/))
const prefix = '/Portfolio/'
const bad = new Set()
for (const file of readdirSync('out',{recursive:true})) {
  if (!/\.(html|css)$/.test(file)) continue
  const source = readFileSync('out/'+file,'utf8')
  for (const [,value] of source.matchAll(/(?:\b(?:src|href|poster)="|url\(["']?)([^"')\s]+)/g)) {
    if (/^(?:#|https?:|mailto:|data:)/.test(value)) continue
    const path = decodeURIComponent(value.split(/[?#]/)[0])
    if (!path.startsWith(prefix)) { bad.add(value); continue }
    const name = path.slice(prefix.length)
    if (!name || name.startsWith('_next/') || name === 'favicon.ico') continue
    if (!tracked.has('public/'+name)) bad.add(value)
  }
}
if (bad.size) throw Error('Invalid asset URLs '+[...bad].join(', '))
console.log('Export asset paths match tracked files')
