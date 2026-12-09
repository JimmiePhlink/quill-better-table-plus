// Grid picker for the toolbar: hover or arrow keys pick rows x columns,
// click or Enter inserts the table. Opt-in through the `toolbarPicker` option.

export const TOOLBAR_FORMAT = 'better-table-plus'

const DEFAULTS = { maxRows: 8, maxColumns: 8 }

const ICON =
  '<svg viewBox="0 0 18 18"><rect class="ql-stroke" height="12" width="12" x="3" y="3"></rect>' +
  '<rect class="ql-fill" height="2" width="3" x="5" y="5"></rect>' +
  '<rect class="ql-fill" height="2" width="4" x="9" y="5"></rect>' +
  '<g class="ql-fill ql-transparent"><rect height="2" width="3" x="5" y="8"></rect>' +
  '<rect height="2" width="4" x="9" y="8"></rect><rect height="2" width="3" x="5" y="11"></rect>' +
  '<rect height="2" width="4" x="9" y="11"></rect></g></svg>'

function clampSize(value, fallback) {
  const n = Math.floor(Number(value))
  return n >= 1 && n <= 50 ? n : fallback
}

export default class TableToolbarPicker {
  constructor(quill, tableModule, options) {
    this.quill = quill
    this.tableModule = tableModule
    const opts = options === true ? {} : options
    this.maxRows = clampSize(opts.maxRows, DEFAULTS.maxRows)
    this.maxColumns = clampSize(opts.maxColumns, DEFAULTS.maxColumns)
    this.rows = 0
    this.columns = 0
    this.picker = null
    this.button = null

    const toolbar = quill.getModule('toolbar')
    if (!toolbar || !toolbar.container) return
    this.toolbar = toolbar

    const button = toolbar.container.querySelector(`button.ql-${TOOLBAR_FORMAT}`)
    if (!button) {
      // eslint-disable-next-line no-console
      console.warn(`toolbarPicker: no "${TOOLBAR_FORMAT}" button in the toolbar.`)
      return
    }
    this.button = button
    if (!button.innerHTML.trim()) button.innerHTML = ICON
    button.setAttribute('aria-haspopup', 'true')
    button.setAttribute('aria-expanded', 'false')
    if (!button.hasAttribute('aria-label')) button.setAttribute('aria-label', 'Insert table')

    this.toggle = this.toggle.bind(this)
    this.handleDocumentMouseDown = this.handleDocumentMouseDown.bind(this)
    this.handleKeyDown = this.handleKeyDown.bind(this)

    // The toolbar is built before this module, so it skipped the button as an
    // unknown format. Register the handler, then attach the button once.
    toolbar.addHandler(TOOLBAR_FORMAT, this.toggle)
    const attached = toolbar.controls.some(([, input]) => input === button)
    if (!attached) toolbar.attach(button)
  }

  toggle() {
    if (this.picker) this.close()
    else this.open()
  }

  open() {
    const host = this.button.parentNode
    host.classList.add('qlbt-toolbar-picker-host')

    const picker = document.createElement('div')
    picker.className = 'qlbt-toolbar-picker'
    picker.setAttribute('role', 'grid')
    picker.setAttribute('aria-label', 'Table size')

    const grid = document.createElement('div')
    grid.className = 'qlbt-toolbar-picker-grid'
    grid.style.gridTemplateColumns = `repeat(${this.maxColumns}, 1fr)`
    const fragment = document.createDocumentFragment()
    for (let r = 1; r <= this.maxRows; r++) {
      for (let c = 1; c <= this.maxColumns; c++) {
        const cell = document.createElement('span')
        cell.className = 'qlbt-toolbar-picker-cell'
        cell.dataset.row = r
        cell.dataset.column = c
        fragment.appendChild(cell)
      }
    }
    grid.appendChild(fragment)

    const label = document.createElement('div')
    label.className = 'qlbt-toolbar-picker-label'

    picker.appendChild(grid)
    picker.appendChild(label)
    picker.style.left = `${this.button.offsetLeft}px`
    host.appendChild(picker)

    this.picker = picker
    this.grid = grid
    this.cells = Array.from(grid.children)
    this.label = label
    this.rows = this.columns = 0
    this.select(1, 1)

    // Keep editor focus (and so its selection) while using the picker.
    picker.addEventListener('mousedown', evt => evt.preventDefault())
    grid.addEventListener('mouseover', evt => {
      const { row, column } = evt.target.dataset
      if (row) this.select(Number(row), Number(column))
    })
    grid.addEventListener('click', evt => {
      const { row, column } = evt.target.dataset
      if (row) this.insert(Number(row), Number(column))
    })

    document.addEventListener('mousedown', this.handleDocumentMouseDown, true)
    // Capture phase so arrow keys and Enter don't also reach the editor.
    document.addEventListener('keydown', this.handleKeyDown, true)
    this.button.setAttribute('aria-expanded', 'true')
    this.button.classList.add('qlbt-toolbar-picker-open')
  }

  close() {
    if (!this.picker) return
    document.removeEventListener('mousedown', this.handleDocumentMouseDown, true)
    document.removeEventListener('keydown', this.handleKeyDown, true)
    this.picker.remove()
    this.picker = this.grid = this.cells = this.label = null
    this.button.setAttribute('aria-expanded', 'false')
    this.button.classList.remove('qlbt-toolbar-picker-open')
  }

  select(rows, columns) {
    rows = Math.min(Math.max(rows, 1), this.maxRows)
    columns = Math.min(Math.max(columns, 1), this.maxColumns)
    if (rows === this.rows && columns === this.columns) return
    this.rows = rows
    this.columns = columns
    const { maxColumns } = this
    this.cells.forEach((cell, i) => {
      const active = Math.floor(i / maxColumns) < rows && (i % maxColumns) < columns
      cell.classList.toggle('qlbt-toolbar-picker-cell-active', active)
    })
    this.label.textContent = `${rows} \u00d7 ${columns}`
  }

  insert(rows, columns) {
    this.close()
    this.tableModule.insertTable(rows, columns)
  }

  handleDocumentMouseDown(evt) {
    if (this.picker.contains(evt.target) || this.button.contains(evt.target)) return
    this.close()
  }

  handleKeyDown(evt) {
    const moves = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
    }
    if (moves[evt.key]) {
      const [dr, dc] = moves[evt.key]
      this.select(this.rows + dr, this.columns + dc)
    } else if (evt.key === 'Enter') {
      this.insert(this.rows, this.columns)
    } else if (evt.key === 'Escape') {
      this.close()
    } else {
      return
    }
    evt.preventDefault()
    evt.stopPropagation()
  }

  destroy() {
    this.close()
    // The toolbar keeps its click listener, so leave a no-op handler behind.
    if (this.toolbar) this.toolbar.addHandler(TOOLBAR_FORMAT, () => {})
  }
}
