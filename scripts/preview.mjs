import {gzipSync} from 'node:zlib'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {resolve, sep, extname} from 'node:path'

const host = process.env.PREVIEW_HOST || '127.0.0.1'
const port = Number(process.env.PREVIEW_PORT || 4173)
const root = resolve('out')
const types = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.pdf':'application/pdf','.woff2':'font/woff2','.png':'image/png','.webp':'image/webp','.ico':'image/x-icon','.txt':'text/plain'}
createServer(async (req,res) => {
  try {
    const path = decodeURIComponent(new URL(req.url,'http://localhost').pathname)
    if (!path.startsWith('/Portfolio/')) throw Error()
    const file = resolve(root,path.slice(11) || 'index.html')
    if (!file.startsWith(root+sep) || file.includes(':',2)) throw Error()
    const data = await readFile(file)
    const type = types[extname(file)] || 'application/octet-stream'
    const gzip = /\bgzip\b/.test(req.headers['accept-encoding'] || '') && /^(text|image\/svg)/.test(type)
    res.writeHead(200,{'Content-Type':type, Vary:'Accept-Encoding', ...(gzip ? {'Content-Encoding':'gzip'} : {})})
    res.end(gzip ? gzipSync(data) : data)
  } catch {
    res.writeHead(404).end()
  }
}).listen(port,host,()=>console.log('http://'+host+':'+port+'/Portfolio/'))
