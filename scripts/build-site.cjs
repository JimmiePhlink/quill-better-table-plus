// Builds the GitHub Pages demo into _site/ from the current source, so the
// demo never depends on the committed dist/ files. Run: npm run build:site
const { execFileSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const out = path.join(root, '_site')
const bin = name => path.join(root, 'node_modules', '.bin', name)
const run = (cmd, args) => execFileSync(cmd, args, {
  cwd: root,
  stdio: 'inherit',
  // webpack 4 needs the legacy OpenSSL provider on Node 17+
  env: { ...process.env, NODE_OPTIONS: [process.env.NODE_OPTIONS, '--openssl-legacy-provider'].filter(Boolean).join(' ') },
})

fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })

run(bin('webpack'), ['--config', 'webpack.config.js', '--mode=production', '--env.format=umd', '--output-path', out])
// The webpack config also emits the dev demo page; the site has its own.
fs.rmSync(path.join(out, 'demo'), { recursive: true, force: true })

run(bin('lessc'), ['src/assets/quill-better-table-plus.less', path.join(out, 'quill-better-table-plus.css')])

const quillDist = path.join(root, 'node_modules', 'quill', 'dist')
for (const file of ['quill.js', 'quill.snow.css']) {
  fs.copyFileSync(path.join(quillDist, file), path.join(out, file))
}

for (const file of fs.readdirSync(path.join(root, 'site'))) {
  fs.copyFileSync(path.join(root, 'site', file), path.join(out, file))
}
fs.writeFileSync(path.join(out, '.nojekyll'), '')

console.log('Demo site built in _site/')
