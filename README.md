# quill-better-table-plus

> Note: This is a maintained fork of [`quill-better-table-plus`](https://github.com/seehar/quill-better-table-plus)
> by seehar, which is itself an enhanced version of [`quill-better-table`](https://github.com/soccerloway/quill-better-table)
> by soccerloway. This fork adds performance fixes and fixes for open upstream issues. Its package name is
> `@jimmiephlink/quill-better-table-plus`.

# Summary

`quill-better-table-plus` is an enhanced version of the `Quill` rich text editor plugin that provides more powerful and
flexible table editing features.It enables users to easily create, edit and format tables, as well as perform more
complex table operations.

This package is an enhancement based on the latest available version of the original `quill-better-table` package,
adding a number of new features and fixing a number of known issues to ensure that it is suitable for current
environments and needs.

## requirement

[Quill](https://github.com/quilljs/quill) 2.x (tested with 2.0.3). Quill 1.x is not supported.

### React

`react-quill` 2.x bundles Quill **1.3.7**, so this module does not work with it: creating the editor fails with
`TypeError: Cannot read properties of undefined (reading 'pop')`, because Quill 1 keys its keyboard bindings by key
code. Use [`react-quill-new`](https://www.npmjs.com/package/react-quill-new), a maintained fork of `react-quill`
built on Quill 2, and register the module on the `Quill` it exports:

```javascript
import ReactQuill, { Quill } from 'react-quill-new'
import QuillBetterTablePlus from '@jimmiephlink/quill-better-table-plus'

Quill.register({ 'modules/better-table-plus': QuillBetterTablePlus }, true)
```

## Online Demo

[Live demo on GitHub Pages](https://jimmiephlink.github.io/quill-better-table-plus/): built from the latest `master`, with lists in cells, the toolbar picker and the `fullWidth` / `defaultColumnWidth` options. The page lives in `site/`; build it locally with `npm run build:site` (output in `_site/`).

# Install

The package is not on the public npm registry. Install it from GitHub Packages (needs a GitHub token), or straight
from a GitHub release (no token). Quill 2 is a peer dependency, so npm 7+ installs it too.

## From GitHub Packages

GitHub Packages asks every installer to sign in, even for public packages. Create a
[personal access token (classic)](https://github.com/settings/tokens) with the `read:packages` scope, then add a
`.npmrc` next to your project's `package.json`:

```ini
@jimmiephlink:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Keep the token out of the file: set it in your shell (`export GITHUB_TOKEN=ghp_...`) or in your CI secrets. Then:

```shell
npm install @jimmiephlink/quill-better-table-plus
```

Upgrades work as usual (`npm update`, `npm install @jimmiephlink/quill-better-table-plus@latest`). In GitHub Actions,
the built-in `GITHUB_TOKEN` can read the package once the consuming repository is given access in the package's
settings.

## Straight from a GitHub release (no token)

Install the source archive of a release tag:

```shell
npm install https://github.com/JimmiePhlink/quill-better-table-plus/archive/refs/tags/v0.2.0.tar.gz
```

The built files in `dist/` are committed, so nothing is built on install. Change the tag in the URL to upgrade. From
the next release on, the shorter `npm install github:JimmiePhlink/quill-better-table-plus#vX.Y.Z` works too, and
`#master` gives the latest unreleased code. (For `v0.2.0` itself the `github:` form fails with
`EALLOWSCRIPTS: git dep preparation failed`; use the archive URL.)

npm 12 refuses URL and git dependencies by default (`EALLOWREMOTE` / `EALLOWGIT`). Allow the ones in your own
`package.json` with these lines in your project's `.npmrc`:

```ini
allow-remote=root
allow-git=root
```

## Module Format Support

This package supports multiple module formats for maximum compatibility:

- **ESM (ECMAScript Modules)**: `import QuillBetterTablePlus from '@jimmiephlink/quill-better-table-plus'`
- **CommonJS**: `const QuillBetterTablePlus = require('@jimmiephlink/quill-better-table-plus')`
- **UMD**: Can be used directly in browsers via `<script>` tags

### ESM Support (v0.1.7+)

Starting from version 0.1.7, this package provides proper ESM support that resolves the "Module is not ESM" warning in modern bundlers like Vite, Webpack 5, and others.

```javascript
// Modern ESM import (recommended)
import QuillBetterTablePlus from '@jimmiephlink/quill-better-table-plus';

// Named import also available
import { QuillBetterTablePlus } from '@jimmiephlink/quill-better-table-plus';
```

## Node.js Compatibility

- **Node.js**: 14.0.0 or higher
# Use

Import `Quill` and style dependencies

```html

<script src="https://cdn.jsdelivr.net/npm/quill@2.0.3/dist/quill.js" type="text/javascript"></script>
```

```html

<link href="https://cdn.jsdelivr.net/npm/quill@2.0.3/dist/quill.snow.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/gh/JimmiePhlink/quill-better-table-plus@v0.2.0/dist/quill-better-table-plus.css" rel="stylesheet">
```

## Plain JavaScript (script tag)

No bundler is needed. The CDN links load the files committed in `dist/` at the `v0.2.0` tag through jsDelivr; use
`@master` instead for the latest unreleased build. The UMD build defines the global `quillBetterTablePlus` (lowercase `q`); the
`QuillBetterTablePlus` name in the other examples is only the name chosen in the `import`.

```html
<div id="editor-wrapper"></div>
<button id="insert-table">Insert table</button>

<script src="https://cdn.jsdelivr.net/npm/quill@2.0.3/dist/quill.js"></script>
<script src="https://cdn.jsdelivr.net/gh/JimmiePhlink/quill-better-table-plus@v0.2.0/dist/quill-better-table-plus.js"></script>
<script>
  Quill.register({ 'modules/better-table-plus': quillBetterTablePlus }, true)

  const quill = new Quill('#editor-wrapper', {
    theme: 'snow',
    modules: {
      table: false,
      'better-table-plus': { operationMenu: {} },
      keyboard: { bindings: quillBetterTablePlus.keyboardBindings }
    }
  })

  document.querySelector('#insert-table').onclick = () => {
    quill.getModule('better-table-plus').insertTable(3, 3)
  }
</script>
```

## ES6

```javascript
import QuillBetterTablePlus from '@jimmiephlink/quill-better-table-plus'

Quill.register({
  'modules/better-table-plus': QuillBetterTablePlus
}, true)

window.onload = () => {
  const quill = new Quill('#editor-wrapper', {
    theme: 'snow',
    modules: {
      table: false,  // disable table module
      'better-table-plus': {
        operationMenu: {
          items: {
            unmergeCells: {
              text: 'Another unmerge cells name'
            }
          }
        }
      },
      keyboard: {
        bindings: QuillBetterTablePlus.keyboardBindings
      }
    }
  })

  document.body.querySelector('#insert-table')
    .onclick = () => {
    let tableModule = quill.getModule('better-table-plus')
    tableModule.insertTable(3, 3)
  }
}
```

## Options

All options go in the `'better-table-plus'` module config.

| Option | Default | Description |
|---|---|---|
| `operationMenu` | `{}` | Right-click menu. Pass at least `{}`; `items` renames or hides entries, `color` adds a cell background picker. |
| `defaultColumnWidth` | `100` | Width in pixels of new columns: tables from `insertTable`, inserted columns, and pasted tables whose cells carry no width. |
| `fullWidth` | `true` | `true`: column widths are stored as percentages and every table spans the editor. `false`: columns keep their pixel widths and the table is exactly as wide as its columns (it scrolls sideways when wider than the editor). |
| `toolbarPicker` | off | `true` or `{ maxRows, maxColumns }` (default 8 × 8): turns the toolbar's `better-table-plus` button into a grid picker for the table size. See [Toolbar table picker](#toolbar-table-picker). |

```javascript
'better-table-plus': {
  operationMenu: {},
  defaultColumnWidth: 160,  // new columns start 160px wide
  fullWidth: false          // keep pixel widths instead of stretching tables to the editor
}
```

With the default `fullWidth: true`, `defaultColumnWidth` only sets how wide a new column is relative to the others,
because the table is then scaled to the editor's width.

With `fullWidth: false`, the handle on the right edge of the last column changes the width of the whole table. With
`fullWidth: true` that handle is hidden, because the table always spans the editor; drag the borders between columns instead.

## Toolbar table picker

Set `toolbarPicker` and add a `better-table-plus` button to the toolbar. Clicking it opens a grid: hover (or use the
arrow keys) to choose rows and columns, then click (or press Enter) to insert the table at the cursor. Escape or a click
elsewhere closes it.

```javascript
const quill = new Quill('#editor-wrapper', {
  theme: 'snow',
  modules: {
    toolbar: [['bold', 'italic'], ['better-table-plus']],
    table: false,
    'better-table-plus': {
      operationMenu: {},
      toolbarPicker: { maxRows: 6, maxColumns: 8 }  // or true for 8 x 8
    },
    keyboard: { bindings: QuillBetterTablePlus.keyboardBindings }
  }
})
```

An empty button gets a table icon. The picker's styles are in `quill-better-table-plus.css`. Quill logs
`ignoring attaching to nonexistent format better-table-plus` when it builds the toolbar, because the module attaches
the button after that; the warning is harmless.

## Pasting tables

Tables pasted from Word, Outlook, Excel or web pages keep their column widths. Widths are read from `<col>` tags, or,
when those are missing (Word and Outlook), from the `width` style or attribute of the cells (`pt`, `px`, `cm`, `mm`,
`in` and `%` are understood). Columns with no width use `defaultColumnWidth`.

## Lists in table cells

Bullet and numbered lists work inside cells: the toolbar list buttons, `quill.format('list', 'bullet' | 'ordered')`,
typing `- ` or `1. `, Tab / Shift+Tab to nest, and pasting lists. Quill's own list item needs an `<ol>` around it,
which a table cell can't hold, so a list line in a cell stays a cell line and keeps its list type in the
`table-cell-line` value:

```javascript
{ insert: 'Item\n', attributes: { 'table-cell-line': { row: 'row-1', cell: 'cell-1', rowspan: '1', colspan: '1', list: 'bullet' } } }
```

`quill.getFormat()` still reports `list` for these lines. In HTML they are `<p class="qlbt-cell-line" data-list="bullet">`,
and the bullets and numbers are drawn by `quill-better-table-plus.css`, so load that stylesheet wherever the HTML is
shown. Checklists are not supported in cells and become bullets.

## Table operations from code

The module has the same operations as the right-click menu:
`insertColumnLeft()`, `insertColumnRight()`, `insertRowAbove()`, `insertRowBelow()`,
`deleteColumn()`, `deleteRow()`, `mergeCells()`, `unmergeCells()` and `deleteTable()`.

```javascript
const tableModule = quill.getModule('better-table-plus')
tableModule.insertColumnRight()
```

They work on the cell the cursor is in. If several cells are selected by
dragging, they work on that selection instead (`mergeCells()` needs at least
two cells). With the cursor outside a table they do nothing and log a warning.

## Getting HTML

Tables are stored in the Delta as line formats (`table-col`, `table-cell-line`), which generic Delta renderers such
as `quill-delta-to-html` do not know about and render as plain paragraphs. Use Quill's own HTML instead:

```javascript
const html = quill.getSemanticHTML()  // Quill 2: includes <table>, <colgroup> and <col width>
```

To load it back, pass the HTML to `quill.clipboard.dangerouslyPasteHTML(html)` or save and restore the Delta from
`quill.getContents()`.

## Removing an editor

Quill has no teardown hook for modules. If you remove an editor from the page (for example when a component
unmounts), call the module's `destroy()` first so its listeners and table tools are released:

```javascript
quill.getModule('better-table-plus').destroy()
```

# Future Functions

We plan to further enhance `quill-better-table-plus` by adding the following features in a future release:

- [ ] **Adapts to multiple `table` formats**: Supports a wide range of directly copied and pasted `table` data with
  styles and better parsing and rendering.
- [ ] **Expose more `api`**: Provide more `api` for developers to use in order to quickly apply different features,
  looks and styles.
- [ ] **`Typescript` support**

We are working hard on these features and will gradually roll them out in future releases. Stay tuned!

If you have any other feature suggestions or ideas, feel free to raise them in the issue, we'd love to hear your
feedback and contributions.

# Community

Feel free to contribute code and submit issues. If you find any bugs, or have suggestions for improvements, please
create an issue or submit a pull request.

## Building from source

The build uses [Vite](https://vite.dev/) and needs **Node.js 20.19+ or 22.12+** (the published package itself still
works in any environment that runs Quill 2). Install the dev dependencies first: a fresh clone has no `node_modules`,
and every script below fails without them.

```shell
git clone https://github.com/JimmiePhlink/quill-better-table-plus.git
cd quill-better-table-plus
npm install
```

| Command | What it does |
| --- | --- |
| `npm run build:dist` | Builds everything in `dist/`: `quill-better-table-plus.esm.js` (ES module), `.cjs` (CommonJS), `.js` (script tag, defines the global `quillBetterTablePlus`), `.min.js` and `quill-better-table-plus.css`. `dist/quill-better-table-plus.d.ts` is hand-written and left as it is. |
| `npm test` | Checks the built files in `dist/`, so run `npm run build:dist` first after changing `src/`. |
| `npm run dev` | Starts a dev server with `demo/demo.html` running against `src/`, reloading on changes. |
| `npm run build:site` | Builds the GitHub Pages demo from `src/` into `_site/`. |

There is deliberately no script named `build` (or `prepare`, `install`, `postinstall`, `prepack`). npm treats any of
them as a sign that a GitHub dependency must be built on install, and then runs a full `npm install` of this repo's
dev dependencies inside the user's install. That is slow and fails under npm's `allowScripts` policy
(`EALLOWSCRIPTS: git dep preparation failed`). Keep the build in `build:dist`, and commit `dist/` instead.

If a script says `vite: not found` or `Cannot find package 'vite'`, run `npm install`.

# License

[MIT](LICENSE). Based on [quill-better-table-plus](https://github.com/seehar/quill-better-table-plus)
by seehar and [quill-better-table](https://github.com/soccerloway/quill-better-table) by soccerloway, both released
under the MIT License.
