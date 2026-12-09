# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.3.0] - 2026-12-09

Build and distribution release. The library code is unchanged from 0.2.0, apart from how its icons are imported.

### Build
- The build now uses Vite instead of webpack 4. `npm run build:dist` (formerly `npm run build`) takes under a second and also builds `dist/quill-better-table-plus.css`, which the webpack build skipped. Building needs Node.js 20.19+ or 22.12+, and no longer needs `NODE_OPTIONS=--openssl-legacy-provider`.
- `dist/quill-better-table-plus.esm.js` is now a real ES module bundle. Before, it was a small wrapper that imported the UMD file.
- `require('@jimmiephlink/quill-better-table-plus')` now returns the module class, as the README always said. `require(...).default` still works.
- The script-tag build still defines the global `quillBetterTablePlus`. The bundles are smaller (UMD 109 KB instead of 170 KB, minified 65 KB instead of 73 KB), mostly because webpack's runtime and hot-reload code are gone.
- Installing from GitHub no longer runs a nested `npm install` of the dev dependencies. npm did that because the package had a `build` script, and it failed with `EALLOWSCRIPTS` under npm's `allowScripts` policy. The build script is now `build:dist`.
- Releases are published to GitHub Packages (`npm.pkg.github.com`) by `.github/workflows/publish.yml` when a GitHub release is published. The workflow checks that the tag matches `package.json` and that the committed `dist/` is up to date.
- `quill` ^2.0.0 is now a peer dependency, so npm 7+ installs it alongside the module.
- The README explains installing from GitHub Packages or from a release archive, and pins the jsDelivr links to the `v0.3.0` tag instead of `master`.
- Removed the leftover `dist/demo/` folder and the extensionless `dist/quill-better-table-plus` file from the published package.

## [0.2.0] - 2026-12-09

First release of the fork as **`@jimmiephlink/quill-better-table-plus`**. It brings a round of performance work, fixes for most of the open issues on the original quill-better-table-plus repo, and several new features.

Try it in the live demo: https://jimmiephlink.github.io/quill-better-table-plus/

### Package rename
- The package is now `@jimmiephlink/quill-better-table-plus`. Install with `npm install @jimmiephlink/quill-better-table-plus`. The UMD global is still `quillBetterTablePlus`.
- README and LICENSE credit the original authors: soccerloway (quill-better-table) and seehar (quill-better-table-plus).

### Performance
- **Drag selection**: cell rects are measured once per drag, and updates are coalesced to one per animation frame. A 200-step drag on a 20×8 table went from about 119,000 `getBoundingClientRect` calls to 161.
- **Table operations**: inserting and deleting rows and columns, merging and unmerging now read layout before they write to the DOM. On an 80×10 table, insert column went from 24 layout passes to 4, and delete column from 23 to 4. This also fixes column widths drifting until the grid broke after a series of operations.
- **Column widths**: `updateTableWidth` batches its reads and writes and coalesces calls in the same tick. The column tool walks the colgroup once instead of O(C²).
- **Paste**: table paste matchers use `rowIndex` and `cellIndex` instead of searching the DOM.
- **Scroll**: the table wrapper no longer has a non-passive scroll listener on every table. Only the table whose tools are shown is listened to, passively.
- **Hot paths**: fewer allocations in cell, row and header format checks, and the Backspace guard does less work on each keypress.
- **Leaks**: drag listeners no longer pile up when a drag ends outside the editor. Table tools are removed when their table leaves the editor by undo, `deleteText` or `setContents`, including silent changes.

### New features
- **`fullWidth`** option (default `true`). Set it to `false` to keep columns at pixel widths, so the table is exactly as wide as its columns.
- **`defaultColumnWidth`** option (default `100`): the width in pixels of new columns.
- **`toolbarPicker`** option: turns a `better-table-plus` toolbar button into a grid picker for the table size (`true` for 8×8, or `{ maxRows, maxColumns }`).
- **Lists in cells**: bullet and numbered lists work inside table cells. Checklists become bullets.
- **Table width handle**: with `fullWidth: false`, dragging the right edge of the last column changes the width of the whole table.
- **`mergeCells()` and `unmergeCells()`** join the other table operations in the API. All operations now work on the cell the cursor is in, or on the cells selected by dragging.
- **`destroy()`** removes the module's listeners and table tools, for apps that remove editors.
- Pasted tables from Word and Outlook keep their column widths.

### Fixes for issues from the original repo
- Row header cells dropped when pasting a table (issue 7).
- Backspace after a table deleting its last cell (issue 14).
- Right-click outside a table throwing an error (issue 15).
- Resizing the last column crashing and leaving the resize line stuck (issue 17); with `fullWidth: false` it now resizes the table (issue 3).
- Error on "Insert column right" (issue 9).
- Column tool and selection lines not following when the editor scrolls (issue 10).
- Lists inside a cell breaking the table (issue 13); lists are now supported in cells.
- Pasted Outlook and Word tables losing their column widths (issue 2).
- No way to set the default column width or keep tables at pixel width (issue 12).
- Toolbar grid picker for inserting tables (issue 8).
- Docs: Quill 2 requirement and `react-quill-new` (issue 1), the UMD global name (issue 5), getting HTML with `quill.getSemanticHTML()` (issue 11).

Issue numbers above are on the original seehar/quill-better-table-plus repository.

### Upgrading
- Change the package name in your imports from `quill-better-table-plus` to `@jimmiephlink/quill-better-table-plus`.
- Default behaviour is unchanged: tables still span the editor unless you set `fullWidth: false`.
- Load the updated `quill-better-table-plus.css`. It now draws list bullets and numbers in cells and styles the toolbar picker.

**Full changes**: pull requests #1 to #15 in this repository.

## [0.1.8] - 2025-02-06

### Fixed
- **Package.json Exports Order**: Fixed the order of conditions in the `exports` field to prevent bundler warnings
  - Moved `"types"` condition before `"import"` and `"require"` to follow Node.js resolution order
  - Resolves warning: `The condition "types" here will never be used as it comes after both "import" and "require"`

### Technical Details
- Updated exports field order: `types` → `import` → `require`
- Enhanced bundler compatibility tests to verify correct condition order
- No breaking changes - all existing functionality preserved

## [0.1.7] - 2025-02-06

### Added
- **ESM Support**: Added proper ECMAScript Module (ESM) support to resolve "Module is not ESM" warnings in modern bundlers
- **Multiple Module Formats**: Now builds and distributes multiple formats:
  - ESM: `dist/quill-better-table-plus.esm.js`
  - CommonJS: `dist/quill-better-table-plus.cjs`
  - UMD: `dist/quill-better-table-plus.js`
  - Minified: `dist/quill-better-table-plus.min.js`
- **TypeScript Declarations**: Added TypeScript declaration file (`dist/quill-better-table-plus.d.ts`)
- **Package Exports**: Added proper `exports` field in package.json for conditional module loading
- **Build System**: Enhanced build system with post-build processing for ESM generation
- **Test Suite**: Added automated tests for module structure validation
- **Usage Examples**: Added comprehensive usage examples for different module systems

### Changed
- **Node.js Compatibility**: Updated Node.js requirement from `>=12.0.0 <13.0.0` to `>=14.0.0`
- **Package Structure**: Updated package.json with proper module fields:
  - `main`: Points to CommonJS build
  - `module`: Points to ESM build
  - `types`: Points to TypeScript declarations
  - `exports`: Conditional exports for different environments
- **Build Process**: Enhanced build process to generate multiple module formats
- **Documentation**: Updated README with ESM support information and compatibility notes

### Fixed
- **ESM Warning**: Resolved "Module 'quill-better-table-plus' used by ... is not ESM" warning in modern bundlers
- **Node.js Version Warning**: Fixed npm warning about incompatible Node.js versions
- **Module Resolution**: Improved module resolution for different bundlers and environments

### Technical Details
- Created pure ESM wrapper that imports and re-exports UMD build
- Added automated post-build script to generate proper ESM syntax
- Maintained backward compatibility with existing CommonJS and UMD usage
- Added comprehensive test suite to validate module structure

## [0.1.6] - Previous Release

### Note
Version 0.1.6 was an intermediate release during development. Please use 0.1.7 or later for the latest features and fixes.

## [0.1.5] - Previous Release

### Note
Last version with Node.js 12.x support. If you need to use Node.js 12.x, please use this version:
```bash
npm install quill-better-table-plus@0.1.5
```

---

## Migration Guide

### From 0.1.5 to 0.1.7

1. **Update Node.js**: Ensure you're using Node.js 14.0.0 or higher
2. **Update Package**: Run `npm install quill-better-table-plus@latest`
3. **No Code Changes Required**: Your existing code will continue to work
4. **Optional**: Consider switching to ESM imports for better bundler compatibility

### ESM Migration (Optional)

If you want to use the new ESM format:

```javascript
// Before (still works)
const QuillBetterTablePlus = require('quill-better-table-plus');

// After (recommended for modern bundlers)
import QuillBetterTablePlus from 'quill-better-table-plus';
```

### Bundler Compatibility

- **Vite**: Now works without warnings
- **Webpack 5**: Improved compatibility
- **Rollup**: Better tree-shaking support
- **Parcel**: Enhanced module resolution
- **esbuild**: Improved ESM handling
