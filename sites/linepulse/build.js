import fs from 'node:fs'
fs.writeFileSync('dist/server/index.js','const page='+JSON.stringify(fs.readFileSync('index.html','utf8'))+';\n'+fs.readFileSync('worker.js','utf8'))
