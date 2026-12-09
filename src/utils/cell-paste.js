import Quill from 'quill'

const Delta = Quill.import('delta')

// Block-level attributes that must not reach the lines of a table cell.
const BLOCK_ATTRIBUTES = [
  'table', 'row', 'table-col', 'table-cell-line',
  'list', 'blockquote', 'code-block', 'header',
]

function inlineAttributes(attributes) {
  if (!attributes) return undefined
  const result = {}
  Object.keys(attributes).forEach(key => {
    if (BLOCK_ATTRIBUTES.indexOf(key) === -1) result[key] = attributes[key]
  })
  return Object.keys(result).length > 0 ? result : undefined
}

/**
 * Turn pasted content into lines of the table cell it is pasted into.
 *
 * Without this every pasted line break kept its own block format (a plain
 * paragraph, a list item, a quote, or another table's cell) and split the
 * table in two (#13). Inline formats such as bold or links are kept.
 *
 * @param  {Delta}  delta           converted clipboard content
 * @param  {Object} cellLineFormat  the 'table-cell-line' format of the target line
 * @return {Delta}
 */
export function toCellLines(delta, cellLineFormat) {
  const result = new Delta()
  delta.ops.forEach(op => {
    if (typeof op.insert !== 'string') {
      result.insert(op.insert, inlineAttributes(op.attributes))
      return
    }
    const parts = op.insert.split('\n')
    parts.forEach((text, i) => {
      if (text) result.insert(text, inlineAttributes(op.attributes))
      if (i < parts.length - 1) {
        result.insert('\n', { 'table-cell-line': cellLineFormat })
      }
    })
  })
  return result
}
