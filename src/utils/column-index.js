/**
 * Column indexes from the table structure instead of pixel geometry.
 *
 * Looking up a column by comparing the selection edge with the column tool
 * cells breaks as soon as the tool cells and the table cells drift apart by
 * more than ERROR_LIMIT pixels (which happens after inserting a column), and
 * then insertColumnRight throws "Cannot read properties of undefined
 * (reading 'next')" (upstream issue #9).
 */

/**
 * Map every TableCell blot of a table to the column range it covers,
 * taking rowspan and colspan of earlier cells into account.
 * @param  {TableContainer} tableContainer
 * @return {Map<TableCell, {start: number, end: number}>}
 */
export function getCellColumnRanges(tableContainer) {
  const ranges = new Map()
  const occupied = []

  tableContainer.rows().forEach((row, rowIndex) => {
    const taken = occupied[rowIndex] || (occupied[rowIndex] = new Set())
    let col = 0
    row.children.forEach(cell => {
      while (taken.has(col)) col += 1
      const formats = cell.formats()
      const rowspan = parseInt(formats.rowspan, 10) || 1
      const colspan = parseInt(formats.colspan, 10) || 1

      for (let r = 0; r < rowspan; r += 1) {
        const set = occupied[rowIndex + r] || (occupied[rowIndex + r] = new Set())
        for (let c = 0; c < colspan; c += 1) set.add(col + c)
      }

      ranges.set(cell, { start: col, end: col + colspan - 1 })
      col += colspan
    })
  })

  return ranges
}

/**
 * Column range [start, end] covered by the given cells, or null if no cell
 * belongs to the table.
 * @param  {TableContainer} tableContainer
 * @param  {TableCell[]} cells
 * @return {{start: number, end: number} | null}
 */
export function getSelectedColumnRange(tableContainer, cells) {
  const ranges = getCellColumnRanges(tableContainer)
  const colCount = tableContainer.colGroup().children.length
  let start = Infinity
  let end = -Infinity

  cells.forEach(cell => {
    const range = ranges.get(cell)
    if (!range) return
    start = Math.min(start, range.start)
    end = Math.max(end, range.end)
  })

  if (start === Infinity) return null
  return {
    start: Math.min(start, colCount - 1),
    end: Math.min(end, colCount - 1),
  }
}
