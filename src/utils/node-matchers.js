import Quill from 'quill'
import { _omit, convertToHex } from './index'
import { cellListOf, getTableOptions } from '../formats/table'

// The 'table-cell-line' value of a pasted cell line. A list item in the cell
// (a pasted <li>, or a copied cell line with data-list) keeps its list type
// inside the value: a separate 'list' attribute would turn the line into
// Quill's list item and split the table.
function cellLineValue(attributes, value) {
  const list = cellListOf(attributes)
  return list ? Object.assign({}, value, { list }) : value
}

const Delta = Quill.import('delta')

// Returns the 1-based row and cell position of a <td>/<th> inside its table.
// The clipboard matchers run once per cell, so this must not scan the table:
// the native rowIndex/cellIndex properties are O(1) and only count rows and
// cells of the cell's own table (not nested tables). cellIndex counts <td>
// and <th> together, so mixed header/data rows get distinct cell ids.
function getCellPosition(node) {
  const row = node.parentNode
  let rowIndex = row && typeof row.rowIndex === 'number' ? row.rowIndex : -1
  let cellIndex = typeof node.cellIndex === 'number' ? node.cellIndex : -1

  // Malformed markup (e.g. a <tr> outside a table section): fall back to the
  // position among siblings, which is cheap and stays within one parent.
  if (rowIndex < 0 && row && row.parentNode) {
    rowIndex = Array.prototype.indexOf.call(row.parentNode.children, row)
  }
  if (cellIndex < 0 && row) {
    cellIndex = Array.prototype.indexOf.call(row.children, node)
  }

  return { rowId: rowIndex + 1, cellId: cellIndex + 1 }
}

// rebuild delta
export function matchTableCell(node, delta, scroll) {
  const { rowId, cellId } = getCellPosition(node)
  const colspan = node.getAttribute('colspan') || false
  const rowspan = node.getAttribute('rowspan') || false
  const cellBg = node.getAttribute('data-cell-bg') || node.style.backgroundColor // The td from external table has no 'data-cell-bg' 

  // bugfix: empty table cells copied from other place will be removed unexpectedly
  if (delta.length() === 0) {
    delta = new Delta().insert('\n', {
      'table-cell-line': { row: rowId, cell: cellId, rowspan, colspan },
    })
    return delta
  }

  delta = delta.reduce((newDelta, op) => {
    if (op.insert && typeof op.insert === 'string') {
      const lines = []
      let insertStr = op.insert
      let start = 0
      for (let i = 0; i < op.insert.length; i++) {
        if (insertStr.charAt(i) === '\n') {
          if (i === 0) {
            lines.push('\n')
          } else {
            lines.push(insertStr.substring(start, i))
            lines.push('\n')
          }
          start = i + 1
        }
      }

      const tailStr = insertStr.substring(start)
      if (tailStr) lines.push(tailStr)

      lines.forEach(text => {
        text === '\n'
          ? newDelta.insert('\n', op.attributes)
          : newDelta.insert(text, _omit(op.attributes, ['table', 'table-cell-line']))
      })
    } else {
      newDelta.insert(op.insert, op.attributes)
    }

    return newDelta
  }, new Delta())

  return delta.reduce((newDelta, op) => {
    if (op.insert && typeof op.insert === 'string' &&
      op.insert.startsWith('\n')) {
      newDelta.insert(op.insert, Object.assign(
        {},
        Object.assign({}, { row: rowId }, op.attributes.table),
        {
          'table-cell-line': cellLineValue(op.attributes, {
            row: rowId, cell: cellId, rowspan, colspan, 'cell-bg': cellBg,
          }),
        },
        _omit(op.attributes, ['table', 'table-cell-line', 'list'])
      ))
    } else {
      // bugfix: remove background attr from the delta of table cell
      //         to prevent unexcepted background attr append.
      if (op.attributes && op.attributes.background && op.attributes.background === convertToHex(cellBg)) {
        newDelta.insert(op.insert, Object.assign(
          {},
          _omit(op.attributes, ['table', 'table-cell-line', 'background'])
        ))
      } else {
        newDelta.insert(op.insert, Object.assign(
          {},
          _omit(op.attributes, ['table', 'table-cell-line'])
        ))
      }
    }

    return newDelta
  }, new Delta())
}

// replace th tag with td tag
export function matchTableHeader(node, delta, scroll) {
  const { rowId, cellId } = getCellPosition(node)
  const colspan = node.getAttribute('colspan') || false
  const rowspan = node.getAttribute('rowspan') || false

  // bugfix: empty table cells copied from other place will be removed unexpectedly
  if (delta.length() === 0) {
    delta = new Delta().insert('\n', {
      'table-cell-line': { row: rowId, cell: cellId, rowspan, colspan },
    })
    return delta
  }

  delta = delta.reduce((newDelta, op) => {
    if (op.insert && typeof op.insert === 'string') {
      const lines = []
      let insertStr = op.insert
      let start = 0
      for (let i = 0; i < op.insert.length; i++) {
        if (insertStr.charAt(i) === '\n') {
          if (i === 0) {
            lines.push('\n')
          } else {
            lines.push(insertStr.substring(start, i))
            lines.push('\n')
          }
          start = i + 1
        }
      }

      const tailStr = insertStr.substring(start)
      if (tailStr) lines.push(tailStr)

      // bugfix: no '\n' in op.insert, push a '\n' to lines
      if (lines.indexOf('\n') < 0) {
        lines.push('\n')
      }

      lines.forEach(text => {
        text === '\n'
          ? newDelta.insert('\n', {
            'table-cell-line': cellLineValue(op.attributes, { row: rowId, cell: cellId, rowspan, colspan }),
          })
          : newDelta.insert(text, op.attributes)
      })
    } else {
      newDelta.insert(op.insert, op.attributes)
    }

    return newDelta
  }, new Delta())

  return delta.reduce((newDelta, op) => {
    if (op.insert && typeof op.insert === 'string' &&
      op.insert.startsWith('\n')) {
      newDelta.insert(op.insert, {
        'table-cell-line': cellLineValue(op.attributes, { row: rowId, cell: cellId, rowspan, colspan }),
      })
    } else {
      newDelta.insert(op.insert, Object.assign(
        {},
        _omit(op.attributes, ['table', 'table-cell-line'])
      ))
    }

    return newDelta
  }, new Delta())
}

// supplement colgroup and col
export function matchTable(node, delta, scroll) {
  let newColDelta = new Delta()
  const topRow = node.querySelector('tr')

  // bugfix: empty table will return empty delta
  if (topRow === null) return newColDelta

  const cellsInTopRow = Array.from(topRow.querySelectorAll('td'))
    .concat(Array.from(topRow.querySelectorAll('th')))
  const maxCellsNumber = cellsInTopRow.reduce((sum, cell) => {
    const cellColspan = cell.getAttribute('colspan') || 1
    sum = sum + parseInt(cellColspan, 10)
    return sum
  }, 0)
  const colsNumber = node.querySelectorAll('col').length

  // issue #2
  // bugfix: the table copied from Excel had some default col tags missing
  //         add missing col tags
  if (colsNumber === maxCellsNumber) {
    return delta
  } else {
    // issue #2: tables from Word/Outlook have no <col> tags but carry their
    //          widths on the cells, so read them instead of using the default
    const colWidths = getColumnWidthsFromCells(node, maxCellsNumber)
    const { defaultColumnWidth } = getTableOptions(scroll)
    for (let i = colsNumber; i < maxCellsNumber; i++) {
      newColDelta.insert('\n', {
        'table-col': { width: colWidths[i] || defaultColumnWidth },
      })
    }

    if (colsNumber === 0) return newColDelta.concat(delta)

    let lastNumber = 0
    return delta.reduce((finalDelta, op) => {
      finalDelta.insert(op.insert, op.attributes)

      if (op.attributes && op.attributes['table-col']) {
        lastNumber += op.insert.length
        if (lastNumber === colsNumber) {
          finalDelta = finalDelta.concat(newColDelta)
        }
      }

      return finalDelta
    }, new Delta())
  }
}

const LENGTH_TO_PX = {
  px: 1,
  pt: 96 / 72,
  pc: 16,
  in: 96,
  cm: 96 / 2.54,
  mm: 96 / 25.4,
}

// "225.0pt" -> 300, "120" -> 120, "50%" -> "50%"; anything else -> null
function parseLength(value) {
  if (value == null) return null
  const match = String(value).trim().match(/^(\d*\.?\d+)\s*(px|pt|pc|in|cm|mm|%)?$/i)
  if (!match) return null
  const number = parseFloat(match[1])
  if (!(number > 0)) return null
  const unit = (match[2] || 'px').toLowerCase()
  if (unit === '%') return `${number}%`
  return Math.round(number * LENGTH_TO_PX[unit])
}

// CSS width wins over the legacy width attribute, as in the browser
function getCellWidth(cell) {
  return parseLength(cell.style && cell.style.width) ||
    parseLength(cell.getAttribute('width'))
}

function splitWidth(width, parts) {
  if (width == null || parts <= 1) return width
  return typeof width === 'string'
    ? `${(parseFloat(width) / parts).toFixed(2)}%`
    : Math.round(width / parts)
}

// Column widths of a pasted table, taken from its cells. Uses the first row
// that has one unmerged cell per column; otherwise splits the widths of the
// top row's merged cells evenly. Unknown widths are left undefined.
function getColumnWidthsFromCells(table, columnsNumber) {
  const rows = table.rows ? Array.from(table.rows) : Array.from(table.querySelectorAll('tr'))
  const cellsOf = row => Array.from(row.children).filter(cell => {
    return cell.tagName === 'TD' || cell.tagName === 'TH'
  })

  const simpleRow = rows.find(row => {
    const cells = cellsOf(row)
    return cells.length === columnsNumber &&
      cells.every(cell => parseInt(cell.getAttribute('colspan') || 1, 10) === 1) &&
      cells.some(cell => getCellWidth(cell) != null)
  })
  if (simpleRow) return cellsOf(simpleRow).map(getCellWidth)

  const widths = []
  if (rows.length === 0) return widths
  cellsOf(rows[0]).forEach(cell => {
    const colspan = parseInt(cell.getAttribute('colspan') || 1, 10) || 1
    const width = splitWidth(getCellWidth(cell), colspan)
    for (let i = 0; i < colspan; i++) widths.push(width)
  })
  return widths
}
