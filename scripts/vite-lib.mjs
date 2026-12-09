// Shared Vite settings for the library builds (npm run build, npm run build:site).
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'
import path from 'node:path'

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
export const NAME = 'quill-better-table-plus'
// The global the script-tag (UMD) build defines. Do not rename: CDN users rely on it.
export const GLOBAL = 'quillBetterTablePlus'

const main = path.join(root, 'src/quill-better-table-plus.js')
const esmEntry = path.join(root, 'src/index.esm.js')
const styles = path.join(root, 'src/assets/quill-better-table-plus.less')

// The JS never imports the stylesheet, so add it to the build as a side import of
// the entry. Vite extracts it to <NAME>.css; it is not injected into the JS.
function withStyles () {
  return {
    name: 'qbtp-styles',
    transform (code, id) {
      if (id === main || id === esmEntry) return `import ${JSON.stringify(styles)};\n${code}`
    },
    // Vite 8 leaves its internal /*$vite$:1*/ marker in library-mode CSS.
    writeBundle (options, bundle) {
      for (const fileName of Object.keys(bundle)) {
        if (!fileName.endsWith('.css')) continue
        const file = path.join(options.dir, fileName)
        fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace(/\/\*\$vite\$:\d+\*\//g, ''))
      }
    },
  }
}

/**
 * One Vite library build.
 * format: 'es' | 'cjs' | 'umd'; minify: boolean; css: also write <NAME>.css
 */
export function libConfig ({ format, outDir, fileName, minify = false, css = false }) {
  return {
    configFile: false,
    root,
    logLevel: 'warn',
    resolve: {
      alias: { src: path.join(root, 'src') },
    },
    plugins: css ? [withStyles()] : [],
    build: {
      outDir,
      emptyOutDir: false, // dist/ also holds the hand-written .d.ts
      copyPublicDir: false,
      minify,
      cssMinify: true,
      sourcemap: false,
      lib: {
        // The ES build also has the named export QuillBetterTablePlus. CJS and UMD
        // export only the class, so require() and the global are the class itself.
        entry: format === 'es' ? esmEntry : main,
        name: GLOBAL,
        formats: [format],
        fileName: () => fileName,
        cssFileName: NAME,
      },
      rollupOptions: {
        external: ['quill'],
        output: {
          exports: format === 'es' ? 'named' : 'default',
          globals: { quill: 'Quill' },
          // Builds before 0.3.0 (webpack) returned { default } from require(); keep
          // require(...).default working as well as require(...).
          ...(format === 'cjs' ? { footer: 'module.exports.default = module.exports;' } : {}),
        },
      },
    },
  }
}
