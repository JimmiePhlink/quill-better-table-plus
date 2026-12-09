import Quill from 'quill'
import { cellListOf } from '../formats/table'

const Delta = Quill.import('delta')

// Block-level attributes that must not reach the text of a table cell line.
const BLOCK_ATTRIBUTES = [
  'table', 'row', 'table-col', 'table-cell-line',
  'list', 'blockquote', 'code-block', 'header',
  'indent', 'align', 'direction',
]

// Block attributes a pasted line keeps when it becomes a cell line (they are
// class/style attributors, so the cell line can hold them).
const LINE_ATTRIBUTES = ['indent', 'align', 'direction']

function inlineAttributes(attributes) {
  if (!attributes) return undefined
  const result = {}
  Object.keys(attributes).forEach(key => {
    if (BLOCK_ATTRIBUTES.indexOf(key) === -1) result[key] = attributes[key]
  })
  return Object.keys(result).length > 0 ? result : undefined
}

function lineAttributes(attributes, cellLineFormat) {
  const cellLine = Object.assign({}, cellLineFormat)
  // A pasted list item keeps its list type; any other pasted line takes the
  // list type of the line it is pasted into, like typing there would.
  const list = cellListOf(attributes) || cellListOf({ 'table-cell-line': cellLineFormat })
  if (list) {
    cellLine.list = list
  } else {
    delete cellLine.list
  }
  const result = { 'table-cell-line': cellLine }
  if (attributes) {
    LINE_ATTRIBUTES.forEach(key => {
      if (attributes[key] != null) result[key] = attributes[key]
    })
  }
  return result
}

/**
 * Turn pasted content into lines of the table cell it is pasted into.
 *
 * Without this every pasted line break kept its own block format (a plain
 * paragraph, a list item, a quote, or another table's cell) and split the
 * table in two (#13). Inline formats such as bold or links are kept, and so
 * are list types, indents and alignment, which a cell line can show.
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
        result.insert('\n', lineAttributes(op.attributes, cellLineFormat))
      }
    })
  })
  return result
}
