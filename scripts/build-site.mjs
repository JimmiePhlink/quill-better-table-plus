// Builds the GitHub Pages demo into _site/ from the current source, so the
// demo never depends on the committed dist/ files. Run: npm run build:site
import fs from 'node:fs'
import path from 'node:path'
import { build } from 'vite'
import { libConfig, root, NAME } from './vite-lib.mjs'

const out = path.join(root, '_site')

fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })

await build(libConfig({ format: 'umd', fileName: `${NAME}.js`, css: true, outDir: out }))

const quillDist = path.join(root, 'node_modules', 'quill', 'dist')
for (const file of ['quill.js', 'quill.snow.css']) {
  fs.copyFileSync(path.join(quillDist, file), path.join(out, file))
}

for (const file of fs.readdirSync(path.join(root, 'site'))) {
  fs.copyFileSync(path.join(root, 'site', file), path.join(out, file))
}
fs.writeFileSync(path.join(out, '.nojekyll'), '')

console.log('Demo site built in _site/')
