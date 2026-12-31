import {build} from 'esbuild'
import {unlinkSync,cpSync,readFileSync,writeFileSync} from 'node:fs'
import {createElement} from 'react'
import {renderToString} from 'react-dom/server'
for(const file of ['favicon.svg','demo.mp3','screen0.jpg','screen1.jpg','screen2.jpg'])cpSync('public/'+file,'dist/'+file)
writeFileSync('dist/site.css',readFileSync('globals.css','utf8')+readFileSync('fx.css','utf8'))
const opts={bundle:true,jsx:'automatic',minify:true}
await build({...opts,entryPoints:['client.tsx'],outfile:'dist/site.js'})
await build({...opts,entryPoints:['page.tsx'],platform:'node',packages:'external',format:'esm',outfile:'dist/view.mjs'})
const {default:Home}=await import('./dist/view.mjs')
writeFileSync('dist/index.html',`<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SoyleKit — Контроль звонков для бизнеса в Казахстане</title><meta name="description" content="Анализ смешанной казахско-русской речи, причины отказов, контроль перезвонов и оценка команды. От 78 000 ₸ за 500 звонков в месяц."><link rel="icon" href="/favicon.svg"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600;700;800&display=swap"><link rel="stylesheet" href="/site.css"><script defer src="/site.js"></script></head><body><div id="root">${renderToString(createElement(Home))}</div></body></html>`)
unlinkSync('dist/view.mjs')
