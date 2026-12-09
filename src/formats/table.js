import Quill from "quill"
import { getRelativeRect, measureRelativeRects } from '../utils'
import Header from './header'
import { ERROR_LIMIT } from "src/contants";

const Break = Quill.import("blots/break")
const Block = Quill.import("blots/block")
const Container = Quill.import("blots/container")
const { Scope } = Quill.import("parchment")

const COL_ATTRIBUTES = ["width"]
const COL_DEFAULT = {
  width: 100,
}

// Table options are set per editor by the module (see setTableOptions) and
// kept on that editor's scroll blot, so editors on one page can differ.
const TABLE_OPTIONS_KEY = "__qlbtTableOptions"
const TABLE_OPTIONS_DEFAULT = {
  defaultColumnWidth: COL_DEFAULT.width,
  fullWidth: true,
}

function normalizeColumnWidth(width) {
  const value = parseFloat(width)
  return isFinite(value) && value > 0 ? value : COL_DEFAULT.width
}

function setTableOptions(scroll, options = {}) {
  if (!scroll) return
  scroll[TABLE_OPTIONS_KEY] = {
    defaultColumnWidth: normalizeColumnWidth(
      options.defaultColumnWidth != null
        ? options.defaultColumnWidth
        : TABLE_OPTIONS_DEFAULT.defaultColumnWidth
    ),
    fullWidth: options.fullWidth !== false,
  }
}

function getTableOptions(scroll) {
  return (scroll && scroll[TABLE_OPTIONS_KEY]) || TABLE_OPTIONS_DEFAULT
}

// The module instance of an editor, kept on its scroll blot like the options.
const TABLE_MODULE_KEY = "__qlbtTableModule"

function setTableModule(scroll, module) {
  if (scroll) scroll[TABLE_MODULE_KEY] = module
}

function getTableModule(scroll) {
  return (scroll && scroll[TABLE_MODULE_KEY]) || null
}

const CELL_IDENTITY_KEYS = ["row", "cell"]
const CELL_ATTRIBUTES = ["rowspan", "colspan"]
// Built once: formats()/format() run per cell line on every delta.
const CELL_LINE_KEYS = CELL_ATTRIBUTES.concat(CELL_IDENTITY_KEYS)
const CELL_LINE_FORMAT_KEYS = CELL_LINE_KEYS.concat(['cell-bg', 'list'])
const CELL_DEFAULT = {
  rowspan: 1,
  colspan: 1,
}
// block formats a table cell line can't turn into (see TableCellLine.format)
const BLOCKED_CELL_FORMATS = ["blockquote", "code-block"]

// List types a table cell line can show. A cell line can't become Quill's
// list item (that blot needs its own <ol> container, which splits the table),
// so the cell line keeps the list type itself, in data-list, and the package
// CSS draws the bullet or number. Checklists become bullets.
const CELL_LIST_TYPES = { bullet: 'bullet', ordered: 'ordered', checked: 'bullet', unchecked: 'bullet' }

function normalizeCellList(value) {
  return (typeof value === 'string' && CELL_LIST_TYPES[value]) || undefined
}

// The list type of a line in a delta: a cell line carries it in its
// 'table-cell-line' value, a line pasted from elsewhere as a 'list' attribute.
function cellListOf(attributes) {
  if (!attributes) return undefined
  const cellLine = attributes['table-cell-line']
  return normalizeCellList(attributes.list) ||
    normalizeCellList(cellLine && typeof cellLine === 'object' ? cellLine.list : undefined)
}

// The cell id as the cell line/header formats() report it (missing or empty
// is undefined), and the row id as TableCell.formats() reports it.
function cellIdOf(blot) {
  return blot.domNode.getAttribute('data-cell') || undefined
}

function rowIdOf(blot) {
  return blot.domNode.getAttribute('data-row')
}

class TableCellLine extends Block {
  static create(value) {
    const node = super.create(value)

    CELL_IDENTITY_KEYS.forEach(key => {
      let identityMaker = key === 'row'
        ? rowId : cellId
      node.setAttribute(`data-${key}`, value[key] || identityMaker())
    })

    CELL_ATTRIBUTES.forEach(attrName => {
      node.setAttribute(`data-${attrName}`, value[attrName] || CELL_DEFAULT[attrName])
    })

    if (value['cell-bg']) {
      node.setAttribute('data-cell-bg', value['cell-bg'])
    }

    const list = normalizeCellList(value.list)
    if (list) node.setAttribute('data-list', list)

    return node
  }

  static formats(domNode) {
    const formats = {}
    for (let i = 0; i < CELL_LINE_FORMAT_KEYS.length; i += 1) {
      const attribute = CELL_LINE_FORMAT_KEYS[i]
      const value = domNode.getAttribute(`data-${attribute}`)
      if (value !== null) formats[attribute] = value || undefined
    }
    return formats
  }

  format(name, value) {
    if (CELL_LINE_KEYS.indexOf(name) > -1) {
      if (value) {
        this.domNode.setAttribute(`data-${name}`, value)
      } else {
        this.domNode.removeAttribute(`data-${name}`)
      }
    } else if (name === 'cell-bg') {
      if (value) {
        this.domNode.setAttribute('data-cell-bg', value)
      } else {
        this.domNode.removeAttribute('data-cell-bg')
      }
    } else if (name === 'list') {
      // Quill's list item would replace the cell line and split the table in
      // two (#13), so the cell line shows the list itself.
      const list = normalizeCellList(value)
      if (list) {
        this.domNode.setAttribute('data-list', list)
      } else {
        this.domNode.removeAttribute('data-list')
      }
    } else if (BLOCKED_CELL_FORMATS.indexOf(name) > -1) {
      // Blockquotes and code blocks are not allowed inside a table cell.
      // Applying one replaced the cell line with a block that the cell
      // can't hold, which split the table in two (#13). Ignore them here.
      return
    } else if (name === 'header') {
      // Only this package's Header blot keeps the cell identity; Quill's
      // built-in header would split the table the same way as a list.
      if (!value || this.scroll.query('header') !== Header) return;
      const { row, cell, rowspan, colspan } = TableCellLine.formats(this.domNode)
      super.format(name, {
        value,
        row,
        cell,
        rowspan,
        colspan,
      })
    } else {
      super.format(name, value)
    }
  }

  optimize(context) {
    // cover shadowBlot's wrap call, pass params parentBlot initialize
    // needed
    const rowId = this.domNode.getAttribute('data-row')
    const rowspan = this.domNode.getAttribute('data-rowspan')
    const colspan = this.domNode.getAttribute('data-colspan')
    const cellBg = this.domNode.getAttribute('data-cell-bg')
    if (this.statics.requiredContainer &&
      !(this.parent instanceof this.statics.requiredContainer)) {
      this.wrap(this.statics.requiredContainer.blotName, {
        row: rowId,
        colspan,
        rowspan,
        'cell-bg': cellBg,
      })
    }
    super.optimize(context)
  }

  tableCell() {
    return this.parent
  }
}

TableCellLine.blotName = "table-cell-line"
TableCellLine.className = "qlbt-cell-line"
TableCellLine.tagName = "P"

class TableCell extends Container {
  checkMerge() {
    if (super.checkMerge() && this.next.children.head != null) {
      // Read the ids straight from the DOM: building four formats objects
      // per optimize pass adds up on large tables.
      const cell = cellIdOf(this.children.head)
      return (
        cell === cellIdOf(this.children.tail) &&
        cell === cellIdOf(this.next.children.head) &&
        cell === cellIdOf(this.next.children.tail)
      )
    }
    return false
  }

  static create(value) {
    const node = super.create(value)
    node.setAttribute("data-row", value.row)

    CELL_ATTRIBUTES.forEach(attrName => {
      if (value[attrName]) {
        node.setAttribute(attrName, value[attrName])
      }
    })

    if (value['cell-bg']) {
      node.setAttribute('data-cell-bg', value['cell-bg'])
      node.style.backgroundColor = value['cell-bg']
    }

    return node
  }

  static formats(domNode) {
    const formats = {}

    if (domNode.hasAttribute("data-row")) {
      formats.row = domNode.getAttribute("data-row")
    }

    if (domNode.hasAttribute("data-cell-bg")) {
      formats["cell-bg"] = domNode.getAttribute("data-cell-bg")
    }

    return CELL_ATTRIBUTES.reduce((formats, attribute) => {
      if (domNode.hasAttribute(attribute)) {
        formats[attribute] = domNode.getAttribute(attribute)
      }

      return formats
    }, formats)
  }

  cellOffset() {
    if (this.parent) {
      return this.parent.children.indexOf(this)
    }
    return -1
  }

  formats() {
    const formats = {}

    if (this.domNode.hasAttribute("data-row")) {
      formats.row = this.domNode.getAttribute("data-row")
    }

    if (this.domNode.hasAttribute("data-cell-bg")) {
      formats["cell-bg"] = this.domNode.getAttribute("data-cell-bg")
    }

    return CELL_ATTRIBUTES.reduce((formats, attribute) => {
      if (this.domNode.hasAttribute(attribute)) {
        formats[attribute] = this.domNode.getAttribute(attribute)
      }

      return formats
    }, formats)
  }

  toggleAttribute(name, value) {
    if (value) {
      this.domNode.setAttribute(name, value)
    } else {
      this.domNode.removeAttribute(name)
    }
  }

  formatChildren(name, value) {
    this.children.forEach(child => {
      child.format(name, value)
    })
  }

  format(name, value) {
    if (CELL_ATTRIBUTES.indexOf(name) > -1) {
      this.toggleAttribute(name, value)
      this.formatChildren(name, value)
    } else if (['row'].indexOf(name) > -1) {
      this.toggleAttribute(`data-${name}`, value)
      this.formatChildren(name, value)
    } else if (name === 'cell-bg') {
      this.toggleAttribute('data-cell-bg', value)
      this.formatChildren(name, value)

      if (value) {
        this.domNode.style.backgroundColor = value
      } else {
        this.domNode.style.backgroundColor = 'initial'
      }
    } else {
      super.format(name, value)
    }
  }

  optimize(context) {
    const rowId = this.domNode.getAttribute("data-row")

    if (this.statics.requiredContainer &&
      !(this.parent instanceof this.statics.requiredContainer)) {
      this.wrap(this.statics.requiredContainer.blotName, {
        row: rowId,
      })
    }
    super.optimize(context)
  }

  row() {
    return this.parent
  }

  rowOffset() {
    if (this.row()) {
      return this.row().rowOffset()
    }
    return -1
  }

  table() {
    return this.row() && this.row().table()
  }
}

TableCell.blotName = "table"
TableCell.tagName = "TD"

class TableRow extends Container {
  checkMerge() {
    if (super.checkMerge() && this.next.children.head != null) {
      const row = rowIdOf(this.children.head)
      return (
        row === rowIdOf(this.children.tail) &&
        row === rowIdOf(this.next.children.head) &&
        row === rowIdOf(this.next.children.tail)
      )
    }
    return false
  }

  static create(value) {
    const node = super.create(value)
    node.setAttribute("data-row", value.row)
    return node
  }

  formats() {
    return ["row"].reduce((formats, attrName) => {
      if (this.domNode.hasAttribute(`data-${attrName}`)) {
        formats[attrName] = this.domNode.getAttribute(`data-${attrName}`)
      }
      return formats
    }, {})
  }

  optimize(context) {
    // optimize function of ShadowBlot
    if (
      this.statics.requiredContainer &&
      !(this.parent instanceof this.statics.requiredContainer)
    ) {
      this.wrap(this.statics.requiredContainer.blotName)
    }

    // optimize function of ParentBlot
    // note: modified this optimize function because
    // TableRow should not be removed when the length of its children was 0
    this.enforceAllowedChildren()
    if (this.uiNode != null && this.uiNode !== this.domNode.firstChild) {
      this.domNode.insertBefore(this.uiNode, this.domNode.firstChild)
    }

    // optimize function of ContainerBlot
    if (this.children.length > 0 && this.next != null && this.checkMerge()) {
      this.next.moveChildren(this)
      this.next.remove()
    }
  }

  rowOffset() {
    if (this.parent) {
      return this.parent.children.indexOf(this)
    }
    return -1
  }

  table() {
    return this.parent && this.parent.parent
  }
}

TableRow.blotName = "table-row"
TableRow.tagName = "TR"

class TableBody extends Container {
}

TableBody.blotName = "table-body"
TableBody.tagName = "TBODY"

class TableCol extends Block {
  static create(value) {
    let node = super.create(value)
    COL_ATTRIBUTES.forEach(attrName => {
      node.setAttribute(`${attrName}`, value[attrName] || COL_DEFAULT[attrName])
    })
    return node
  }

  static formats(domNode) {
    return COL_ATTRIBUTES.reduce((formats, attribute) => {
      if (domNode.hasAttribute(`${attribute}`)) {
        formats[attribute] =
          domNode.getAttribute(`${attribute}`) || undefined
      }
      return formats
    }, {})
  }

  formats(value) {
    const superFormats = super.formats()
    if (value) {
      this.domNode.setAttribute("width", value)
    }
    return superFormats
  }

  format(name, value) {
    if (COL_ATTRIBUTES.indexOf(name) > -1) {
      this.domNode.setAttribute(`${name}`, value || COL_DEFAULT[name])
    } else if (name !== TableCol.blotName && this.scroll.query(name, Scope.BLOCK_BLOT)) {
      // A selection over a whole table includes the column lines. Turning
      // one into a list, heading or quote would drop the column from the
      // table and leave the block in front of it (#13).
      return
    } else {
      super.format(name, value)
    }
  }

  html() {
    return this.domNode.outerHTML
  }
}

TableCol.blotName = "table-col"
TableCol.tagName = "col"

class TableColGroup extends Container {
}

TableColGroup.blotName = "table-col-group"
TableColGroup.tagName = "colgroup"

class TableContainer extends Container {
  static create() {
    return super.create()
  }

  constructor(scroll, domNode) {
    super(scroll, domNode)
    this.updateTableWidth()
  }

  // Runs whenever the table blot is removed, whatever removed it, so the
  // module can drop table tools that still point at this table.
  detach() {
    const tableModule = getTableModule(this.scroll)
    if (tableModule) tableModule.handleTableDetach(this.domNode)
    super.detach()
  }

  updateTableWidth() {
    // fullWidth: false keeps the column widths in pixels, and the table is as
    // wide as its columns instead of the editor.
    if (!getTableOptions(this.scroll).fullWidth) return this.updateFixedTableWidth()
    // coalesce: many calls in the same tick (constructor, column ops, resize)
    // only need one measurement pass
    if (this._updateTableWidthTimer) return
    this._updateTableWidthTimer = setTimeout(() => {
      this._updateTableWidthTimer = null
      // the blot may have been removed (undo, optimize, setContents) before the timer fired
      if (!this.domNode.isConnected) return
      const colGroup = this.colGroup()
      if (!(colGroup instanceof TableColGroup)) return
      const tableWidth = this.domNode.clientWidth
      if (!tableWidth) return

      // 需要进行 100% 宽度格式化的场景
      //    1. 全部列宽度都是非 % 结尾
      //    2. 不全是 % 结尾
      // Read every column width first, then write them all, so the table is
      // laid out once instead of once per column.
      const cols = []
      const widths = []
      colGroup.children.forEach(col => {
        cols.push(col)
        widths.push(col.domNode.clientWidth)
      })
      cols.forEach((col, index) => {
        const colWidthRate = (widths[index] / tableWidth * 100).toFixed(2)
        col.formats(colWidthRate + "%")
      })
    }, 0)
  }

  // Quill's own CSS gives every table `width: 100%`, so a table with pixel
  // columns needs an explicit width. Left to the stylesheet if any column
  // is in % (pasted or saved in full-width mode).
  updateFixedTableWidth() {
    setTimeout(() => this.applyFixedTableWidth(), 0)
  }

  // Synchronous version, for callers (the column resize handles) that
  // measure the table right after changing a column.
  applyFixedTableWidth() {
    const colGroup = this.colGroup()
    if (!(colGroup instanceof TableColGroup) || !this.domNode.isConnected) return
    let tableWidth = 0
    let allPixels = colGroup.children.length > 0
    colGroup.children.forEach(col => {
      const width = col.domNode.getAttribute('width') || ''
      if (/%$/.test(width) || !(parseFloat(width) > 0)) {
        allPixels = false
      } else {
        tableWidth += parseFloat(width)
      }
    })
    this.domNode.style.width = allPixels ? `${tableWidth}px` : ''
  }

  cells(column) {
    return this.rows().map(row => row.children.at(column))
  }

  colGroup() {
    return this.children.head
  }

  deleteColumns(compareRect, delIndexes = [], editorWrapper) {
    const [body] = this.descendants(TableBody)
    if (body == null || body.children.head == null) return

    const tableCells = this.descendants(TableCell)
    const removedCells = []
    const modifiedCells = []
    const cellRects = measureRelativeRects(tableCells, editorWrapper)

    tableCells.forEach(cell => {
      const cellRect = cellRects.get(cell)

      if (
        cellRect.x + ERROR_LIMIT > compareRect.x &&
        cellRect.x1 - ERROR_LIMIT < compareRect.x1
      ) {
        removedCells.push(cell)
      } else if (
        cellRect.x < compareRect.x + ERROR_LIMIT &&
        cellRect.x1 > compareRect.x1 - ERROR_LIMIT
      ) {
        modifiedCells.push(cell)
      }
    })

    if (removedCells.length === tableCells.length) {
      this.tableDestroy()
      return true
    }

    // remove the matches column tool cell
    delIndexes.forEach((delIndex) => {
      this.colGroup().children.at(delIndexes[0]).remove()
    })

    removedCells.forEach(cell => {
      cell.remove()
    })

    modifiedCells.forEach(cell => {
      const cellColspan = parseInt(cell.formats().colspan, 10)
      // const cellWidth = parseInt(cell.formats().width, 10)
      cell.format('colspan', cellColspan - delIndexes.length)
    })

    this.updateTableWidth()
  }

  deleteRow(compareRect, editorWrapper) {
    const [body] = this.descendants(TableBody)
    if (body == null || body.children.head == null) return

    const tableCells = this.descendants(TableCell)
    const tableRows = this.descendants(TableRow)
    const removedCells = []  // cells to be removed
    const modifiedCells = [] // cells to be modified
    const fallCells = []     // cells to fall into next row

    // Measure every row and cell once, before any DOM mutation. All later
    // decisions use these snapshots, so the loops below never force a reflow.
    const rowRects = measureRelativeRects(tableRows, editorWrapper)
    const cellRects = measureRelativeRects(tableCells, editorWrapper)

    // compute rows to remove
    // bugfix: #21 There will be a empty tr left if delete the last row of a table
    const removedRows = tableRows.filter(row => {
      const rowRect = rowRects.get(row)

      return rowRect.y > compareRect.y - ERROR_LIMIT &&
        rowRect.y1 < compareRect.y1 + ERROR_LIMIT
    })

    tableCells.forEach(cell => {
      const cellRect = cellRects.get(cell)

      if (
        cellRect.y > compareRect.y - ERROR_LIMIT &&
        cellRect.y1 < compareRect.y1 + ERROR_LIMIT
      ) {
        removedCells.push(cell)
      } else if (
        cellRect.y < compareRect.y + ERROR_LIMIT &&
        cellRect.y1 > compareRect.y1 - ERROR_LIMIT
      ) {
        modifiedCells.push(cell)

        if (Math.abs(cellRect.y - compareRect.y) < ERROR_LIMIT) {
          fallCells.push(cell)
        }
      }
    })

    if (removedCells.length === tableCells.length) {
      this.tableDestroy()
      return
    }

    // compute length of removed rows
    const removedRowsLength = removedRows.length

    // Resolve every fall cell's target position from the pre-mutation
    // snapshot first, then move them all. Comparing a fall cell's right edge
    // with the next row's left edges in one consistent layout is also more
    // reliable than re-measuring after earlier fall cells were moved.
    const fallMoves = fallCells.map(cell => {
      const cellRect = cellRects.get(cell)
      const nextRow = cell.parent.next

      const refCell = nextRow.children.reduce((ref, compareCell) => {
        const compareCellRect = cellRects.get(compareCell)
        if (
          compareCellRect &&
          Math.abs(cellRect.x1 - compareCellRect.x) < ERROR_LIMIT
        ) {
          ref = compareCell
        }
        return ref
      }, null)

      return { cell, nextRow, refCell }
    })

    fallMoves.forEach(({ cell, nextRow, refCell }) => {
      nextRow.insertBefore(cell, refCell)
      cell.format('row', nextRow.formats().row)
    })

    removedCells.forEach(cell => {
      cell.remove()
    })

    modifiedCells.forEach(cell => {
      const cellRowspan = parseInt(cell.formats().rowspan, 10)
      cell.format("rowspan", cellRowspan - removedRowsLength)
    })

    // remove selected rows
    removedRows.forEach(row => row.remove())
  }

  tableDestroy() {
    const quill = Quill.find(this.scroll.domNode.parentNode)
    const tableModule = quill.getModule("better-table-plus")
    this.remove()
    tableModule.hideTableTools()
    quill.update(Quill.sources.USER)
  }

  insertCell(tableRow, ref) {
    const id = cellId()
    const rId = tableRow.formats().row
    const tableCell = this.scroll.create(
      TableCell.blotName,
      Object.assign({}, CELL_DEFAULT, {
        row: rId,
      })
    )
    const cellLine = this.scroll.create(TableCellLine.blotName, {
      row: rId,
      cell: id,
    })
    tableCell.appendChild(cellLine)

    if (ref) {
      tableRow.insertBefore(tableCell, ref)
    } else {
      tableRow.appendChild(tableCell)
    }
  }

  insertColumn(compareRect, colIndex, isRight = true, editorWrapper) {
    const [body] = this.descendants(TableBody)
    const [tableColGroup] = this.descendants(TableColGroup)
    const tableCols = this.descendants(TableCol)
    let addAsideCells = []
    let modifiedCells = []
    let affectedCells = []

    if (body == null || body.children.head == null) return
    const tableCells = this.descendants(TableCell)
    const cellRects = measureRelativeRects(tableCells, editorWrapper)
    tableCells.forEach(cell => {
      const cellRect = cellRects.get(cell)

      if (isRight) {
        if (Math.abs(cellRect.x1 - compareRect.x1) < ERROR_LIMIT) {
          // the right of selected boundary equal to the right of table cell,
          // add a new table cell right aside this table cell
          addAsideCells.push(cell)
        } else if (
          compareRect.x1 - cellRect.x > ERROR_LIMIT &&
          compareRect.x1 - cellRect.x1 < -ERROR_LIMIT
        ) {
          // the right of selected boundary is inside this table cell
          // colspan of this table cell will increase 1
          modifiedCells.push(cell)
        }
      } else {
        if (Math.abs(cellRect.x - compareRect.x) < ERROR_LIMIT) {
          // left of selected boundary equal to left of table cell,
          // add a new table cell left aside this table cell
          addAsideCells.push(cell)
        } else if (
          compareRect.x - cellRect.x > ERROR_LIMIT &&
          compareRect.x - cellRect.x1 < -ERROR_LIMIT
        ) {
          // the left of selected boundary is inside this table cell
          // colspan of this table cell will increase 1
          modifiedCells.push(cell)
        }
      }
    })

    addAsideCells.forEach(cell => {
      const ref = isRight ? cell.next : cell
      const id = cellId()
      const tableRow = cell.parent
      const rId = tableRow.formats().row
      const cellFormats = cell.formats()
      const tableCell = this.scroll.create(
        TableCell.blotName,
        Object.assign({}, CELL_DEFAULT, {
          row: rId,
          rowspan: cellFormats.rowspan,
        })
      )
      const cellLine = this.scroll.create(TableCellLine.blotName, {
        row: rId,
        cell: id,
        rowspan: cellFormats.rowspan,
      })
      tableCell.appendChild(cellLine)

      if (ref) {
        tableRow.insertBefore(tableCell, ref)
      } else {
        tableRow.appendChild(tableCell)
      }
      affectedCells.push(tableCell)
    })

    // insert new tableCol
    const tableCol = this.scroll.create(TableCol.blotName, {
      width: getTableOptions(this.scroll).defaultColumnWidth,
    })
    let colRef = isRight ? tableCols[colIndex].next : tableCols[colIndex]
    if (colRef) {
      tableColGroup.insertBefore(tableCol, colRef)
    } else {
      tableColGroup.appendChild(tableCol)
    }

    modifiedCells.forEach(cell => {
      const cellColspan = cell.formats().colspan
      cell.format('colspan', parseInt(cellColspan, 10) + 1)
      affectedCells.push(cell)
    })

    // read each cell's y once after all mutations, then sort by the cached key
    // (instead of two getBoundingClientRect calls per comparison)
    sortByMeasuredKey(affectedCells, cell => cell.domNode.getBoundingClientRect().y)

    this.updateTableWidth()
    return affectedCells
  }

  insertRow(compareRect, isDown, editorWrapper) {
    const [body] = this.descendants(TableBody)
    if (body == null || body.children.head == null) return

    const tableCells = this.descendants(TableCell)
    const rId = rowId()
    const newRow = this.scroll.create(TableRow.blotName, {
      row: rId,
    })
    let addBelowCells = []
    let modifiedCells = []
    let affectedCells = []
    const tableRows = this.rows()
    // snapshot rows and cells before any mutation
    const rowRects = measureRelativeRects(tableRows, editorWrapper)
    const cellRects = measureRelativeRects(tableCells, editorWrapper)

    tableCells.forEach(cell => {
      const cellRect = cellRects.get(cell)

      if (isDown) {
        if (Math.abs(cellRect.y1 - compareRect.y1) < ERROR_LIMIT) {
          addBelowCells.push(cell)
        } else if (
          compareRect.y1 - cellRect.y > ERROR_LIMIT &&
          compareRect.y1 - cellRect.y1 < -ERROR_LIMIT
        ) {
          modifiedCells.push(cell)
        }
      } else {
        if (Math.abs(cellRect.y - compareRect.y) < ERROR_LIMIT) {
          addBelowCells.push(cell)
        } else if (
          compareRect.y - cellRect.y > ERROR_LIMIT &&
          compareRect.y - cellRect.y1 < -ERROR_LIMIT
        ) {
          modifiedCells.push(cell)
        }
      }
    })

    // ordered table cells with rect.x, fix error for inserting
    // new table cell in complicated table with wrong order.
    addBelowCells.sort((cellA, cellB) => cellRects.get(cellA).x - cellRects.get(cellB).x)

    addBelowCells.forEach(cell => {
      const cId = cellId()
      const cellFormats = cell.formats()

      const tableCell = this.scroll.create(TableCell.blotName, Object.assign(
        {}, CELL_DEFAULT, { row: rId, colspan: cellFormats.colspan }
      ))
      const cellLine = this.scroll.create(TableCellLine.blotName, {
        row: rId,
        cell: cId,
        colspan: cellFormats.colspan,
      })
      const empty = this.scroll.create(Break.blotName)
      cellLine.appendChild(empty)
      tableCell.appendChild(cellLine)
      newRow.appendChild(tableCell)
      affectedCells.push(tableCell)
    })

    modifiedCells.forEach(cell => {
      const cellRowspan = parseInt(cell.formats().rowspan, 10)
      cell.format("rowspan", cellRowspan + 1)
      affectedCells.push(cell)
    })

    // compareRect describes the pre-mutation layout, so match it against the
    // pre-mutation row snapshot (newRow is not attached yet)
    const refRow = tableRows.find(row => {
      const rowRect = rowRects.get(row)
      if (isDown) {
        return Math.abs(rowRect.y - compareRect.y - compareRect.height) < ERROR_LIMIT
      } else {
        return Math.abs(rowRect.y - compareRect.y) < ERROR_LIMIT
      }
    })
    body.insertBefore(newRow, refRow)

    // reordering affectedCells: measure each x once after the row is inserted
    sortByMeasuredKey(affectedCells, cell => cell.domNode.getBoundingClientRect().x)
    return affectedCells
  }

  mergeCells(compareRect, mergingCells, rowspan, colspan, editorWrapper) {
    const mergedCell = mergingCells.reduce((result, tableCell, index) => {
      if (index !== 0) {
        result && tableCell.moveChildren(result)
        tableCell.remove()
      } else {
        tableCell.format('colspan', colspan)
        tableCell.format('rowspan', rowspan)
        result = tableCell
      }

      return result
    }, null)

    let rowId = mergedCell.domNode.getAttribute('data-row')
    let cellId = mergedCell.children.head.domNode.getAttribute('data-cell')
    mergedCell.children.forEach(cellLine => {
      cellLine.format('cell', cellId)
      cellLine.format('row', rowId)
      cellLine.format('colspan', colspan)
      cellLine.format('rowspan', rowspan)
    })

    return mergedCell
  }

  unmergeCells(unmergingCells, editorWrapper) {
    let cellFormats = {}
    let cellRowspan = 1
    let cellColspan = 1

    // Snapshot every cell rect before any mutation. For each merged cell we look
    // in the following rows for the first cell starting at the merged cell's
    // right edge. Taking both edges from the same pre-mutation layout finds the
    // same reference cell as re-measuring after every insertCell did, without a
    // forced reflow per row and per cell.
    const allCells = this.descendants(TableCell)
    const cellRects = measureRelativeRects(allCells, editorWrapper)

    unmergingCells.forEach(tableCell => {
      cellFormats = tableCell.formats()
      cellRowspan = cellFormats.rowspan
      cellColspan = cellFormats.colspan

      if (cellColspan > 1) {
        let ref = tableCell.next
        let row = tableCell.row()
        tableCell.format('colspan', 1)
        for (let i = cellColspan; i > 1; i--) {
          this.insertCell(row, ref)
        }
      }

      if (cellRowspan > 1) {
        let i = cellRowspan
        let nextRow = tableCell.row().next
        // the merged cell's right edge, taken before it was split into columns
        const compareRect = cellRects.get(tableCell)
        while (i > 1) {
          let refInNextRow = nextRow.children
            .reduce((result, cell) => {
              const cellRect = cellRects.get(cell)
              if (cellRect && Math.abs(compareRect.x1 - cellRect.x) < ERROR_LIMIT) {
                result = cell
              }
              return result
            }, null)

          for (let i = cellColspan; i > 0; i--) {
            this.insertCell(nextRow, refInNextRow)
          }

          i -= 1
          nextRow = nextRow.next
        }

        tableCell.format('rowspan', 1)
      }
    })
  }

  rows() {
    const body = this.children.tail
    if (body == null) return []
    return body.children.map(row => row)
  }
}

TableContainer.blotName = "table-container"
TableContainer.className = "quill-better-table"
TableContainer.tagName = "TABLE"

class TableViewWrapper extends Container {
  // The wrapper's horizontal scroll is handled by the module, on the wrapper
  // of the table whose tools are shown only (see showTableTools).
  table() {
    return this.children.head
  }
}

TableViewWrapper.blotName = "table-view"
TableViewWrapper.className = "quill-better-table-wrapper"
TableViewWrapper.tagName = "DIV"

TableViewWrapper.allowedChildren = [TableContainer]
TableContainer.requiredContainer = TableViewWrapper

TableContainer.allowedChildren = [TableBody, TableColGroup]
TableBody.requiredContainer = TableContainer

TableBody.allowedChildren = [TableRow]
TableRow.requiredContainer = TableBody

TableRow.allowedChildren = [TableCell]
TableCell.requiredContainer = TableRow

TableCell.allowedChildren = [TableCellLine, Header]
TableCellLine.requiredContainer = TableCell

TableColGroup.allowedChildren = [TableCol]
TableColGroup.requiredContainer = TableContainer

TableCol.requiredContainer = TableColGroup


/**
 * Sort items in place by a key that is read once per item (e.g. a layout
 * measurement), instead of re-reading it inside the comparator.
 */
function sortByMeasuredKey(items, getKey) {
  const keys = new Map(items.map(item => [item, getKey(item)]))
  items.sort((a, b) => keys.get(a) - keys.get(b))
  return items
}

function rowId() {
  const id = Math.random()
    .toString(36)
    .slice(2, 6)
  return `row-${id}`
}

function cellId() {
  const id = Math.random()
    .toString(36)
    .slice(2, 6)
  return `cell-${id}`
}

export {
  CELL_LINE_KEYS,
  BLOCKED_CELL_FORMATS,
  normalizeCellList,
  cellListOf,
  getTableOptions,
  setTableOptions,
  setTableModule,
  // blots
  TableCol,
  TableColGroup,
  TableCellLine,
  TableCell,
  TableRow,
  TableBody,
  TableContainer,
  TableViewWrapper,

  // identity getters
  rowId,
  cellId,

  // attributes
  CELL_IDENTITY_KEYS,
  CELL_ATTRIBUTES,
}

