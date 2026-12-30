import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {resolve, sep, extname} from 'node:path'

const root = resolve('out')
const types = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.pdf':'application/pdf','.woff2':'font/woff2','.png':'image/png','.webp':'image/webp','.ico':'image/x-icon','.txt':'text/plain'}
createServer(async (req,res) => {
  try {
    const path = decodeURIComponent(new URL(req.url,'http://localhost').pathname)
    if (!path.startsWith('/Portfolio/')) throw Error()
    const file = resolve(root,path.slice(11) || 'index.html')
    if (!file.startsWith(root+sep) || file.includes(':',2)) throw Error()
    const data = await readFile(file)
    res.writeHead(200,{'Content-Type':types[extname(file)] || 'application/octet-stream'})
    res.end(data)
  } catch {
    res.writeHead(404).end()
  }
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173/Portfolio/'))
