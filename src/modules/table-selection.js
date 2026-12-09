import Quill from 'quill'
import { css, getRelativeRect } from '../utils'
import { TableCell } from '../formats/table'
import { clipToScrollArea } from '../utils/viewport'

const PRIMARY_COLOR = '#0589f3'
const LINE_POSITIONS = ['left', 'right', 'top', 'bottom']
const ERROR_LIMIT = 2

export default class TableSelection {
  constructor(table, quill, options) {
    if (!table) return null
    this.table = table
    this.quill = quill
    this.options = options
    this.boundary = {}   // params for selected square
    this.selectedTds = []  // array for selected table-cells
    this.dragging = false
    this.selectingHandler = this.mouseDownHandler.bind(this)
    this.clearSelectionHandler = this.clearSelection.bind(this)

    this.helpLinesInitial()
    this.quill.root.addEventListener('mousedown',
      this.selectingHandler,
      false)

    this.quill.on('text-change', this.clearSelectionHandler)
  }

  helpLinesInitial() {
    let parent = this.quill.root.parentNode
    LINE_POSITIONS.forEach(direction => {
      this[direction] = document.createElement('div')
      this[direction].classList.add('qlbt-selection-line')
      this[direction].classList.add('qlbt-selection-line-' + direction)
      css(this[direction], {
        position: 'absolute',
        display: 'none',
        'background-color': PRIMARY_COLOR,
      })
      parent.appendChild(this[direction])
    })
  }

  mouseDownHandler(e) {
    if (e.button !== 0 || !e.target.closest(".quill-better-table")) return
    const startTd = e.target.closest('td[data-row]')
    if (!startTd || !this.table.contains(startTd)) return

    // a previous drag may not have seen its mouseup (e.g. released outside
    // the window); make sure its listeners are gone before starting again
    this.stopDragging()

    // measure every cell once per drag instead of on every mousemove
    this.dragCellRects = this.measureCells()
    const startTdRect = this.findCellRect(startTd)
    this.dragging = true
    this.dragStartTd = startTd
    this.dragStartRect = startTdRect
    this.dragLastEndTd = startTd
    this.dragPendingEndTd = null
    this.dragFrame = null

    this.boundary = computeBoundaryFromRects(startTdRect, startTdRect)
    this.correctBoundary(this.dragCellRects)
    this.selectedTds = this.computeSelectedTds(this.dragCellRects)
    this.repositionHelpLines()

    this.dragMoveHandler = this.dragMove.bind(this)
    this.dragEndHandler = this.dragEnd.bind(this)
    this.dragScrollHandler = this.dragScroll.bind(this)
    // listen on document so a mouseup outside the editor still ends the drag
    document.addEventListener('mousemove', this.dragMoveHandler, false)
    document.addEventListener('mouseup', this.dragEndHandler, false)
    // cached rects go stale if anything scrolls while dragging
    document.addEventListener('scroll', this.dragScrollHandler, true)
  }

  dragMove(e) {
    if (!this.dragging) return
    const endTd = e.target && e.target.closest &&
      e.target.closest('td[data-row]')
    // ignore borders, colgroup, other tables and anything outside the table
    if (!endTd || !this.table.contains(endTd)) return
    // nothing to do while the pointer stays inside the same cell
    if (endTd === this.dragLastEndTd && this.dragPendingEndTd === null) return

    this.dragPendingEndTd = endTd
    if (this.dragFrame === null) {
      this.dragFrame = requestAnimationFrame(() => {
        this.dragFrame = null
        this.flushDragUpdate()
      })
    }
  }

  flushDragUpdate() {
    const endTd = this.dragPendingEndTd
    this.dragPendingEndTd = null
    if (!endTd || endTd === this.dragLastEndTd) return
    this.dragLastEndTd = endTd

    if (!this.dragCellRects) {
      this.dragCellRects = this.measureCells()
      this.dragStartRect = this.findCellRect(this.dragStartTd)
    }
    const endTdRect = this.findCellRect(endTd)
    this.boundary = computeBoundaryFromRects(this.dragStartRect, endTdRect)
    this.correctBoundary(this.dragCellRects)
    this.selectedTds = this.computeSelectedTds(this.dragCellRects)
    this.repositionHelpLines()

    // avoid select text in multiple table-cell
    if (this.dragStartTd !== endTd) {
      this.quill.blur()
    }
  }

  dragEnd() {
    if (this.dragFrame !== null) {
      cancelAnimationFrame(this.dragFrame)
      this.dragFrame = null
      // apply the last hovered cell so the final selection is not one frame behind
      this.flushDragUpdate()
    }
    this.stopDragging()
  }

  dragScroll() {
    // re-measure lazily on the next selection change
    this.dragCellRects = null
  }

  stopDragging() {
    if (this.dragFrame != null) {
      cancelAnimationFrame(this.dragFrame)
    }
    if (this.dragMoveHandler) {
      document.removeEventListener('mousemove', this.dragMoveHandler, false)
      document.removeEventListener('mouseup', this.dragEndHandler, false)
      document.removeEventListener('scroll', this.dragScrollHandler, true)
    }
    this.dragMoveHandler = null
    this.dragEndHandler = null
    this.dragScrollHandler = null
    this.dragFrame = null
    this.dragPendingEndTd = null
    this.dragLastEndTd = null
    this.dragStartTd = null
    this.dragStartRect = null
    this.dragCellRects = null
    this.dragging = false
  }

  // read the rect of every cell, relative to the editor container, reading
  // the container rect only once
  measureCells() {
    const container = this.quill.root.parentNode
    const containerRect = container.getBoundingClientRect()
    const tableContainer = Quill.find(this.table)
    return tableContainer.descendants(TableCell).map(tableCell => ({
      cell: tableCell,
      rect: getRelativeRect(
        tableCell.domNode.getBoundingClientRect(),
        container,
        containerRect
      ),
    }))
  }

  findCellRect(td) {
    const cached = this.dragCellRects &&
      this.dragCellRects.find(item => item.cell.domNode === td)
    if (cached) return cached.rect
    return getRelativeRect(
      td.getBoundingClientRect(),
      this.quill.root.parentNode
    )
  }

  correctBoundary(cellRects = this.measureCells()) {
    cellRects.forEach(({ rect }) => {
      let { x, y, width, height } = rect
      let isCellIntersected = (
        (x + ERROR_LIMIT >= this.boundary.x && x + ERROR_LIMIT <= this.boundary.x1) ||
        (x - ERROR_LIMIT + width >= this.boundary.x && x - ERROR_LIMIT + width <= this.boundary.x1)
      ) && (
        (y + ERROR_LIMIT >= this.boundary.y && y + ERROR_LIMIT <= this.boundary.y1) ||
        (y - ERROR_LIMIT + height >= this.boundary.y && y - ERROR_LIMIT + height <= this.boundary.y1)
      )
      if (isCellIntersected) {
        this.boundary = computeBoundaryFromRects(this.boundary, { x, y, width, height })
      }
    })
  }

  computeSelectedTds(cellRects = this.measureCells()) {
    return cellRects.reduce((selectedCells, { cell, rect }) => {
      let { x, y, width, height } = rect
      let isCellIncluded = (
        x + ERROR_LIMIT >= this.boundary.x &&
        x - ERROR_LIMIT + width <= this.boundary.x1
      ) && (
        y + ERROR_LIMIT >= this.boundary.y &&
        y - ERROR_LIMIT + height <= this.boundary.y1
      )

      if (isCellIncluded) {
        selectedCells.push(cell)
      }

      return selectedCells
    }, [])
  }

  repositionHelpLines() {
    const tableViewScrollLeft = this.table.parentNode.scrollLeft
    css(this.left, {
      display: 'block',
      left: `${this.boundary.x - tableViewScrollLeft - 1}px`,
      top: `${this.boundary.y}px`,
      height: `${this.boundary.height + 1}px`,
      width: '1px',
    })

    css(this.right, {
      display: 'block',
      left: `${this.boundary.x1 - tableViewScrollLeft}px`,
      top: `${this.boundary.y}px`,
      height: `${this.boundary.height + 1}px`,
      width: '1px',
    })

    css(this.top, {
      display: 'block',
      left: `${this.boundary.x - 1 - tableViewScrollLeft}px`,
      top: `${this.boundary.y}px`,
      width: `${this.boundary.width + 1}px`,
      height: '1px',
    })

    css(this.bottom, {
      display: 'block',
      left: `${this.boundary.x - 1 - tableViewScrollLeft}px`,
      top: `${this.boundary.y1 + 1}px`,
      width: `${this.boundary.width + 1}px`,
      height: '1px',
    })

    clipToScrollArea(LINE_POSITIONS.map(direction => this[direction]), this.quill.root)
    this.helpLinesShown = true
  }

  // based on selectedTds compute positions of help lines
  // It is useful when selectedTds are not changed
  refreshHelpLinesPosition() {
    const startRect = getRelativeRect(
      this.selectedTds[0].domNode.getBoundingClientRect(),
      this.quill.root.parentNode
    )
    const endRect = getRelativeRect(
      this.selectedTds[this.selectedTds.length - 1].domNode.getBoundingClientRect(),
      this.quill.root.parentNode
    )
    this.boundary = computeBoundaryFromRects(startRect, endRect)
    this.repositionHelpLines()
  }

  destroy() {
    this.stopDragging()

    LINE_POSITIONS.forEach(direction => {
      this[direction].remove()
      this[direction] = null
    })

    this.quill.root.removeEventListener('mousedown',
      this.selectingHandler,
      false)

    this.quill.off('text-change', this.clearSelectionHandler)

    return null
  }

  setSelection(startRect, endRect) {
    this.boundary = computeBoundaryFromRects(
      getRelativeRect(startRect, this.quill.root.parentNode),
      getRelativeRect(endRect, this.quill.root.parentNode)
    )
    const cellRects = this.measureCells()
    this.correctBoundary(cellRects)
    this.selectedTds = this.computeSelectedTds(cellRects)
    this.repositionHelpLines()
  }

  clearSelection() {
    // Runs on every text-change: nothing to hide or reset when no
    // selection is shown, so skip the style writes on each keystroke.
    if (!this.helpLinesShown && this.selectedTds.length === 0) return
    this.helpLinesShown = false
    this.boundary = {}
    this.selectedTds = []
    LINE_POSITIONS.forEach(direction => {
      this[direction] && css(this[direction], {
        display: 'none',
      })
    })
  }
}

function computeBoundaryFromRects(startRect, endRect) {
  let x = Math.min(
    startRect.x,
    endRect.x,
    startRect.x + startRect.width - 1,
    endRect.x + endRect.width - 1
  )

  let x1 = Math.max(
    startRect.x,
    endRect.x,
    startRect.x + startRect.width - 1,
    endRect.x + endRect.width - 1
  )

  let y = Math.min(
    startRect.y,
    endRect.y,
    startRect.y + startRect.height - 1,
    endRect.y + endRect.height - 1
  )

  let y1 = Math.max(
    startRect.y,
    endRect.y,
    startRect.y + startRect.height - 1,
    endRect.y + endRect.height - 1
  )

  let width = x1 - x
  let height = y1 - y

  return { x, x1, y, y1, width, height }
}
