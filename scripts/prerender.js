// Writes the finished page into dist/index.html, so search engines and slow phones get the text without JavaScript.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { render } from '../dist-server/entry-server.js'

const file = new URL('../dist/index.html', import.meta.url)
const html = readFileSync(file, 'utf8')
if (!html.includes('<!--app-->')) throw new Error('dist/index.html has no <!--app--> to fill')
writeFileSync(file, html.replace('<!--app-->', () => render()))
rmSync(new URL('../dist-server', import.meta.url), { recursive: true })
