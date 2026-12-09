import Quill from 'quill'
import { css } from '../utils'
import { clipToScrollArea } from '../utils/viewport'
import { CELL_MIN_WIDTH, COL_TOOL_CELL_HEIGHT, COL_TOOL_HEIGHT, PRIMARY_COLOR } from "src/contants";

export default class TableColumnTool {
  constructor(table, quill, options) {
    if (!table) return null
    this.table = table
    this.quill = quill
    this.options = options
    this.domNode = null

    this.initColTool()
  }

  initColTool() {
    const parent = this.quill.root.parentNode

    this.domNode = document.createElement('div')
    this.domNode.classList.add('qlbt-col-tool')
    // the tool cells are sized in % of the tool width, so set it first
    this.updatePosition()
    this.updateToolCells()
    parent.appendChild(this.domNode)
    clipToScrollArea([this.domNode], this.quill.root)
  }

  // Place the tool just above the table. Called again when the editor
  // scrolls, so the tool follows the table (#10).
  updatePosition() {
    const parent = this.quill.root.parentNode
    const containerRect = parent.getBoundingClientRect()
    const tableViewRect = this.table.parentNode.getBoundingClientRect()

    css(this.domNode, {
      width: `${tableViewRect.width}px`,
      height: `${COL_TOOL_HEIGHT}px`,
      left: `${tableViewRect.left - containerRect.left + parent.scrollLeft}px`,
      top: `${tableViewRect.top - containerRect.top + parent.scrollTop - COL_TOOL_HEIGHT - 5}px`,
    })
    clipToScrollArea([this.domNode], this.quill.root)
  }

  createToolCell(isClassName = true) {
    const toolCell = document.createElement('div')
    toolCell.classList.add('qlbt-col-tool-cell')
    const resizeHolder = document.createElement('div')
    if (isClassName) {
      resizeHolder.classList.add('qlbt-col-tool-cell-holder')
    }
    css(toolCell, {
      'height': `${COL_TOOL_CELL_HEIGHT}px`,
    })
    toolCell.appendChild(resizeHolder)
    return toolCell
  }

  updateToolCells() {
    const tableContainer = Quill.find(this.table)
    const CellsInFirstRow = tableContainer.children.tail.children.head.children
    const tableCols = tableContainer.colGroup().children

    const cellsNumber = computeCellsNumber(CellsInFirstRow)
    let existCells = Array.from(this.domNode.querySelectorAll('.qlbt-col-tool-cell'))
    const totalCount = Math.max(cellsNumber, existCells.length)

    // Pass 1 (reads only): measure the table and every column once, walking
    // the colgroup linked list a single time instead of calling at(index) per
    // column.
    // Tool cell widths are % of the tool, which spans the table's wrapper.
    // A table narrower or wider than its wrapper (fullWidth: false) still
    // gets tool cells that line up with its columns.
    const tableWidth = parseFloat(this.domNode.style.width) ||
      tableContainer.children.tail.domNode.clientWidth
    const colWidths = []
    tableCols.forEach(col => {
      if (colWidths.length < totalCount) {
        colWidths.push(col.domNode.clientWidth)
      }
    })
    const widthRate = index => {
      const colWidth = colWidths[index]
      return `${(colWidth / tableWidth * 100).toFixed(2)}%`
    }

    // Pass 2 (writes only): create, update or remove tool cells.
    for (let index = 0; index < totalCount; index++) {
      if (!existCells[index]) {
        const toolCell = this.createToolCell(index + 1 !== totalCount)
        // set tool cell min-width
        css(toolCell, {
          'min-width': widthRate(index),
        })
        this.domNode.appendChild(toolCell)
        this.addColCellHolderHandler(toolCell)
      } else if (index >= cellsNumber) {
        existCells[index].remove()
      } else {
        // set tool cell min-width
        css(existCells[index], {
          'min-width': widthRate(index),
        })
      }
    }
  }

  destroy() {
    this.domNode.remove()
    return null
  }

  addColCellHolderHandler(cell) {
    const tableContainer = Quill.find(this.table)
    const $holder = cell.querySelector(".qlbt-col-tool-cell-holder")
    let dragging = false
    let x0 = 0
    let x = 0
    let delta = 0
    let width0 = 0
    let nextWidth0 = null
    // helpLine relation varrible
    let tableRect = {}
    let cellRect = {}
    let $helpLine = null

    const handleDrag = e => {
      e.preventDefault()

      if (dragging) {
        x = e.clientX

        if (width0 + x - x0 >= CELL_MIN_WIDTH) {
          delta = x - x0
        } else {
          delta = CELL_MIN_WIDTH - width0
        }
        // keep the neighbouring column at least CELL_MIN_WIDTH wide
        if (nextWidth0 !== null && nextWidth0 - delta < CELL_MIN_WIDTH) {
          delta = nextWidth0 - CELL_MIN_WIDTH
        }

        css($helpLine, {
          'left': `${cellRect.left + cellRect.width - 1 + delta}px`,
        })
      }
    }

    const handleMouseup = e => {
      e.preventDefault()
      // Always detach the drag listeners and the help line first, so an error
      // below can't leave the line stuck to the cursor.
      document.removeEventListener('mousemove', handleDrag, false)
      document.removeEventListener('mouseup', handleMouseup, false)
      if ($helpLine) $helpLine.remove()
      $helpLine = null
      tableRect = {}
      cellRect = {}

      if (dragging) {
        const existCells = Array.from(this.domNode.querySelectorAll('.qlbt-col-tool-cell'))
        const colIndex = existCells.indexOf(cell)
        const colBlot = tableContainer.colGroup().children.at(colIndex)
        const nextColBlot = colBlot ? colBlot.next : null

        // The last column has no right-hand neighbour: only resize the
        // column itself instead of reading `colBlot.next` and throwing.
        const nextCell = nextColBlot ? nextColBlot.domNode : null
        const nextCellWidth = nextCell ? nextCell.clientWidth : 0

        if (colBlot) {
          colBlot.format('width', width0 + delta)
          css(cell, { 'min-width': `${width0 + delta}px` })
        }
        if (nextColBlot) {
          nextColBlot.format('width', nextCellWidth - delta)
          css(nextCell, { 'min-width': `${nextCellWidth - delta}px` })
        }
      }

      x0 = 0
      x = 0
      delta = 0
      width0 = 0
      nextWidth0 = null
      dragging = false
      $holder.classList.remove('dragging')

      tableContainer.updateTableWidth()

      const tableSelection = this.quill.getModule('better-table-plus').tableSelection
      tableSelection && tableSelection.clearSelection()
      this.updateToolCells()
    }

    const handleMousedown = e => {
      document.addEventListener('mousemove', handleDrag, false)
      document.addEventListener('mouseup', handleMouseup, false)

      tableRect = this.table.getBoundingClientRect()
      cellRect = cell.getBoundingClientRect()
      $helpLine = document.createElement('div')
      css($helpLine, {
        position: 'fixed',
        top: `${cellRect.top}px`,
        left: `${cellRect.left + cellRect.width - 1}px`,
        zIndex: '100',
        height: `${tableRect.height + COL_TOOL_HEIGHT + 4}px`,
        width: '1px',
        backgroundColor: PRIMARY_COLOR,
      })

      document.body.appendChild($helpLine)
      dragging = true
      x0 = e.clientX
      width0 = cellRect.width
      const existCells = Array.from(this.domNode.querySelectorAll('.qlbt-col-tool-cell'))
      const colBlot = tableContainer.colGroup().children.at(existCells.indexOf(cell))
      nextWidth0 = colBlot && colBlot.next ? colBlot.next.domNode.clientWidth : null
      $holder.classList.add('dragging')
    }
    if ($holder !== null) {
      $holder.addEventListener('mousedown', handleMousedown, false)
    }
  }

  colToolCells() {
    return Array.from(this.domNode.querySelectorAll('.qlbt-col-tool-cell'))
  }
}

function computeCellsNumber(CellsInFirstRow) {
  return CellsInFirstRow.reduce((sum, cell) => {
    const cellColspan = cell.formats().colspan
    sum = sum + parseInt(cellColspan, 10)
    return sum
  }, 0)
}
