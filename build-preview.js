'use strict'
const fs = require('node:fs')
const path = require('node:path')
const read = name => fs.readFileSync(path.join(__dirname, 'dist', name), 'utf8')
const html = read('index.html')
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + read('style.css') + '</style>')
  .replace(/<script src="([^"]+)"><\/script>/g, (_, file) => '<script>' + read(file) + '</script>')
if (/<script[^>]* src=|<link rel="stylesheet"/.test(html) || !html.includes('<style>')) {
  throw new Error('Check the scripts and stylesheet in dist/index.html before publishing.')
}
fs.mkdirSync(path.join(__dirname, 'docs'), { recursive: true })
fs.writeFileSync(path.join(__dirname, 'docs', 'index.html'), html)
console.log('Built docs/index.html')
