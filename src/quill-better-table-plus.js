import Quill from 'quill'
import TableColumnTool from './modules/table-column-tool'
import TableSelection from './modules/table-selection'
import TableOperationMenu from './modules/table-operation-menu'
import TableToolbarPicker from './modules/table-toolbar-picker'

// import table node matchers
import { matchTable, matchTableCell, matchTableHeader } from './utils/node-matchers'

import { getEventComposedPath, measureRelativeRects } from './utils/index'
import {
  cellId,
  getTableOptions,
  rowId,
  setTableModule,
  setTableOptions,
  TableBody,
  TableCell,
  TableCellLine,
  TableCol,
  TableColGroup,
  TableContainer,
  TableRow,
  TableViewWrapper,
} from './formats/table';
import { getSelectedColumnRange } from "src/utils/column-index";
import { toCellLines } from "src/utils/cell-paste";
import { ERROR_LIMIT } from "src/contants";

const Module = Quill.import('core/module')
const Delta = Quill.import('delta')

class BetterTablePlus extends Module {
  static register() {
    Quill.register(TableCol, true);
    Quill.register(TableColGroup, true);
    Quill.register(TableCellLine, true);
    Quill.register(TableCell, true);
    Quill.register(TableRow, true);
    Quill.register(TableBody, true);
    Quill.register(TableContainer, true);
    Quill.register(TableViewWrapper, true);
    // register customized Header，overwriting quill built-in Header
    // Quill.register('formats/header', Header, true);
  }

  constructor(quill, options) {
    super(quill, options);
    this.handleRootScroll = this.handleRootScroll.bind(this)
    this.handleWrapperScroll = this.handleWrapperScroll.bind(this)

    // defaultColumnWidth / fullWidth, read by the table blots and matchers
    setTableOptions(quill.scroll, options)
    // lets a table blot drop the tools when it is removed from the editor
    setTableModule(quill.scroll, this)

    // handle click on quill-better-table
    this.handleRootClick = (evt) => {
      // bugfix: evt.path is undefined in Safari, FF, Micro Edge
      const path = getEventComposedPath(evt)

      if (!path || path.length <= 0) return

      const tableNode = path.filter(node => {
        return node.tagName &&
          node.tagName.toUpperCase() === 'TABLE' &&
          node.classList.contains('quill-better-table')
      })[0]

      if (tableNode) {
        // current table clicked
        if (this.table === tableNode) return
        // other table clicked
        if (this.table) this.hideTableTools()
        this.showTableTools(tableNode, quill, options)
      } else if (this.table) {
        // other clicked
        this.hideTableTools()
      }
    }
    this.quill.root.addEventListener('click', this.handleRootClick, false)

    // handle right click on quill-better-table
    this.handleRootContextMenu = (evt) => {
      if (!this.table) return true

      // bugfix: evt.path is undefined in Safari, FF, Micro Edge
      const path = getEventComposedPath(evt)
      if (!path || path.length <= 0) return

      const tableNode = path.filter(node => {
        return node.tagName &&
          node.tagName.toUpperCase() === 'TABLE' &&
          node.classList.contains('quill-better-table')
      })[0]

      const rowNode = path.filter(node => {
        return node.tagName &&
          node.tagName.toUpperCase() === 'TR' &&
          node.getAttribute('data-row')
      })[0]

      const cellNode = path.filter(node => {
        return node.tagName &&
          node.tagName.toUpperCase() === 'TD' &&
          node.getAttribute('data-row')
      })[0]

      // Right click outside a table cell: keep the browser's own context menu
      // and don't touch the table selection (cellNode would be undefined).
      if (!tableNode || !cellNode) return
      evt.preventDefault()

      // Right click in a different table: move the table tools there first.
      if (tableNode !== this.table) {
        this.hideTableTools()
        this.showTableTools(tableNode, quill, options)
      }

      let isTargetCellSelected = this.tableSelection.selectedTds
        .map(tableCell => tableCell.domNode)
        .includes(cellNode)

      if (this.tableSelection.selectedTds.length <= 0 ||
        !isTargetCellSelected) {
        this.tableSelection.setSelection(
          cellNode.getBoundingClientRect(),
          cellNode.getBoundingClientRect()
        )
      }

      if (this.tableOperationMenu)
        this.tableOperationMenu = this.tableOperationMenu.destroy()

      this.tableOperationMenu = new TableOperationMenu({
        table: tableNode,
        row: rowNode,
        cell: cellNode,
        left: evt.pageX,
        top: evt.pageY,
      }, quill, options.operationMenu)
    }
    this.quill.root.addEventListener('contextmenu', this.handleRootContextMenu, false)

    // add keyboard binding：Backspace
    // prevent user hits backspace to delete table cell
    // Modifier keys are set to null so Shift/Ctrl/Alt/Meta + Backspace are
    // guarded too; otherwise Quill's catch-all Backspace binding merges the
    // line after the table into the last cell.
    quill.keyboard.addBinding(
      {
        key: 'Backspace',
        shiftKey: null,
        ctrlKey: null,
        altKey: null,
        metaKey: null,
      },
      { collapsed: true },
      function (range, context) {
        // Only the start of a line can merge into a table cell above it.
        // Quill already passes the current line, so look up only the previous.
        if (context.offset !== 0 || range.index === 0) return true;
        const line = context.line
        if (line && line.statics.blotName === 'table-cell-line') return true;
        const [prev] = this.quill.getLine(range.index - 1);
        return !(prev != null && prev.statics.blotName === 'table-cell-line')
      })
    // since only one matched bindings callback will excute.
    // expected my binding callback excute first
    // Move it to the front without dropping any existing Backspace binding.
    const backspaceBindings = quill.keyboard.bindings.Backspace
    backspaceBindings.unshift(backspaceBindings.pop())

    // add Matchers to match and render quill-better-table for initialization
    // or pasting
    quill.clipboard.addMatcher('td', matchTableCell)
    quill.clipboard.addMatcher('th', matchTableHeader)
    quill.clipboard.addMatcher('table', matchTable)
    // quill.clipboard.addMatcher('h1, h2, h3, h4, h5, h6', matchHeader)

    // remove matcher for tr tag
    quill.clipboard.matchers = quill.clipboard.matchers.filter(matcher => {
      return matcher[0] !== 'tr'
    })

    // A list in a table cell is kept in the cell line's value (see
    // TableCellLine.format). Report it as 'list' as well, as Quill does for
    // any other line, so the toolbar shows the list buttons as active and
    // Quill's own list bindings (Enter on an empty item, Backspace at the
    // start of one, Tab to indent) work in cells too.
    const getFormat = quill.getFormat.bind(quill)
    quill.getFormat = (...args) => withCellList(getFormat(...args))

    // Content pasted into a table cell becomes lines of that cell, so quotes
    // or several paragraphs don't split the table (#13), and pasted list
    // items become list items of the cell. Quill passes
    // the formats at the paste position to convert() only for user pastes.
    const clipboard = quill.clipboard
    const convert = clipboard.convert.bind(clipboard)
    clipboard.convert = (data, formats = {}) => {
      const cellLineFormat = formats[TableCellLine.blotName]
      if (!cellLineFormat) return convert(data, formats)
      const rest = Object.assign({}, formats)
      delete rest[TableCellLine.blotName]
      return toCellLines(convert(data, rest), cellLineFormat)
    }
    // dangerouslyPasteHTML(index, html) converts without formats, so handle
    // a paste into a cell here too.
    const dangerouslyPasteHTML = clipboard.dangerouslyPasteHTML.bind(clipboard)
    clipboard.dangerouslyPasteHTML = (index, html, source) => {
      if (typeof index === 'number') {
        const cellLineFormat = quill.getFormat(index, 0)[TableCellLine.blotName]
        if (cellLineFormat) {
          const paste = toCellLines(convert({ html, text: '' }), cellLineFormat)
          quill.updateContents(new Delta().retain(index).concat(paste), source || Quill.sources.API)
          quill.setSelection(index + paste.length(), Quill.sources.SILENT)
          return
        }
      }
      dangerouslyPasteHTML(index, html, source)
    }

    // Opt-in rows x columns grid on a toolbar button
    if (options.toolbarPicker) {
      this.toolbarPicker = new TableToolbarPicker(quill, this, options.toolbarPicker)
    }
  }

  getTable(range = this.quill.getSelection()) {
    if (range == null) return [null, null, null, -1];
    const [cellLine, offset] = this.quill.getLine(range.index);
    if (cellLine == null || cellLine.statics.blotName !== TableCellLine.blotName) {
      return [null, null, null, -1];
    }
    const cell = cellLine.tableCell();
    const row = cell.row();
    const table = row.table();
    return [table, row, cell, offset];
  }

  insertTable(rows, columns) {
    const range = this.quill.getSelection(true)
    if (range == null) return
    let currentBlot = this.quill.getLeaf(range.index)[0]

    if (isInTableCell(currentBlot)) {
      // eslint-disable-next-line no-console
      console.warn(`Can not insert table into a table cell.`)
      return;
    }

    let delta = new Delta().retain(range.index)
    delta.insert('\n')
    // insert table column
    const { defaultColumnWidth } = getTableOptions(this.quill.scroll)
    delta = new Array(columns).fill('\n').reduce((memo, text) => {
      memo.insert(text, { 'table-col': { width: defaultColumnWidth } })
      return memo
    }, delta)
    // insert table cell line with empty line
    delta = new Array(rows).fill(0).reduce(memo => {
      let tableRowId = rowId()
      return new Array(columns).fill('\n').reduce((memo, text) => {
        memo.insert(text, { 'table-cell-line': { row: tableRowId, cell: cellId() } });
        return memo
      }, memo)
    }, delta)

    this.quill.updateContents(delta, Quill.sources.USER)
    this.quill.setSelection(range.index + columns + 1, Quill.sources.API)
  }

  // The API methods below work on the selected cells. A single click into
  // a table selects nothing (the selection tool only exists after that first
  // click), typing clears the selection, and the cursor can move by keyboard
  // or code. So, before each operation, select the cell the cursor is in when
  // it is not part of the current selection, showing the table tools on its
  // table first if needed. Returns false when there is nothing to work on.
  prepareSelection({ needCells = true } = {}) {
    const quill = this.quill
    const range = quill.getSelection() ||
      (quill.selection && (quill.selection.lastRange || quill.selection.savedRange))
    const [table, , cell] = this.getTable(range)

    if (table && cell) {
      if (this.table !== table.domNode) {
        if (this.table) this.hideTableTools()
        this.showTableTools(table.domNode, quill, this.options)
      }
      const selectedTds = this.tableSelection.selectedTds
      // keep a selection of several cells made by dragging; otherwise
      // follow the cursor
      if (selectedTds.length <= 1 && !selectedTds.includes(cell)) {
        const rect = cell.domNode.getBoundingClientRect()
        this.tableSelection.setSelection(rect, rect)
      }
    }

    if (!this.table || (needCells &&
      (!this.tableSelection || this.tableSelection.selectedTds.length === 0))) {
      // eslint-disable-next-line no-console
      console.warn('better-table-plus: put the cursor in a table cell or select cells first.')
      return false
    }
    return true
  }

  tableInsertColumn(columnType) {
    if (!this.prepareSelection()) return
    const tableContainer = Quill.find(this.table)
    const tableSelection = this.tableSelection;
    const tableColumnTool = this.columnTool;
    const isRight = columnType === "right";

    // Resolve the column from the table structure, not from column tool
    // geometry, which drifts after inserts and made "insert right" throw (#9).
    const range = getSelectedColumnRange(tableContainer, tableSelection.selectedTds);
    if (range == null) return;
    const colIndex = isRight ? range.end : range.start;

    const newColumn = tableContainer.insertColumn(
      tableSelection.boundary,
      colIndex,
      isRight,
      tableSelection.quill.root.parentNode
    );

    tableColumnTool.updateToolCells();
    tableSelection.quill.update(Quill.sources.USER);
    tableSelection.quill.setSelection(tableSelection.quill.getIndex(newColumn[0]), 0, Quill.sources.SILENT);
    tableSelection.setSelection(
      newColumn[0].domNode.getBoundingClientRect(),
      newColumn[0].domNode.getBoundingClientRect()
    );
  }

  insertColumnLeft() {
    this.tableInsertColumn("left");
  }

  insertColumnRight() {
    this.tableInsertColumn("right");
  }

  tableInsertRow(rowType) {
    if (!this.prepareSelection()) return
    const tableContainer = Quill.find(this.table);
    const tableSelection = this.tableSelection;

    const affectedCells = tableContainer.insertRow(
      tableSelection.boundary,
      rowType === "below",
      tableSelection.quill.root.parentNode
    );
    tableSelection.quill.update(Quill.sources.USER);
    tableSelection.quill.setSelection(tableSelection.quill.getIndex(affectedCells[0]), 0, Quill.sources.SILENT);
    tableSelection.setSelection(
      affectedCells[0].domNode.getBoundingClientRect(),
      affectedCells[0].domNode.getBoundingClientRect()
    );
  }

  insertRowAbove() {
    this.tableInsertRow("above");
  }

  insertRowBelow() {
    this.tableInsertRow("below");
  }

  deleteRow() {
    if (!this.prepareSelection()) return
    const tableContainer = Quill.find(this.table);
    const tableSelection = this.tableSelection;

    tableContainer.deleteRow(tableSelection.boundary, tableSelection.quill.root.parentNode);
    tableSelection.quill.update(Quill.sources.USER);
    tableSelection.clearSelection();
  }

  deleteColumn() {
    if (!this.prepareSelection()) return
    const tableContainer = Quill.find(this.table);
    const tableSelection = this.tableSelection;
    const tableColumnTool = this.columnTool;

    const range = getSelectedColumnRange(tableContainer, tableSelection.selectedTds);
    if (range == null) return;
    const colIndexes = [];
    for (let i = range.start; i <= range.end; i += 1) colIndexes.push(i);

    let isDeleteTable = tableContainer.deleteColumns(
      tableSelection.boundary,
      colIndexes,
      tableSelection.quill.root.parentNode
    );
    if (!isDeleteTable) {
      tableColumnTool.updateToolCells();
      tableSelection.quill.update(Quill.sources.USER);
      tableSelection.clearSelection();
    }
  }

  deleteTable() {
    if (!this.prepareSelection({ needCells: false })) return
    const tableContainer = Quill.find(this.table);
    tableContainer.tableDestroy();
  }

  // Merge the selected cells into one. Used by the operation menu too.
  mergeCells() {
    if (this.prepareSelection()) this.mergeSelectedCells()
  }

  // mergeCells without the cursor check; the operation menu has already
  // selected the right-clicked cells.
  mergeSelectedCells() {
    const quill = this.quill
    const tableSelection = this.tableSelection
    const { boundary, selectedTds } = tableSelection
    if (selectedTds.length < 2) return

    const tableContainer = Quill.find(this.table)
    const editorWrapper = quill.root.parentNode
    // measure rows and column tool cells in one pass before mutating
    const rows = tableContainer.rows()
    const rowRects = measureRelativeRects(rows, editorWrapper)
    const colToolCells = this.columnTool.colToolCells()
    const colToolCellRects = measureRelativeRects(colToolCells, editorWrapper, cell => cell)

    // rowspan of the merged cell = number of selected rows
    const rowspan = rows.reduce((sum, row) => {
      const rect = rowRects.get(row)
      return rect.y > boundary.y - ERROR_LIMIT &&
        rect.y + rect.height < boundary.y + boundary.height + ERROR_LIMIT
        ? sum + 1 : sum
    }, 0)
    // colspan of the merged cell = number of selected columns
    const colspan = colToolCells.reduce((sum, cell) => {
      const rect = colToolCellRects.get(cell)
      return rect.x > boundary.x - ERROR_LIMIT &&
        rect.x + rect.width < boundary.x + boundary.width + ERROR_LIMIT
        ? sum + 1 : sum
    }, 0)

    const mergedCell = tableContainer.mergeCells(
      boundary, selectedTds, rowspan, colspan, editorWrapper
    )
    quill.update(Quill.sources.USER)
    const rect = mergedCell.domNode.getBoundingClientRect()
    tableSelection.setSelection(rect, rect)
  }

  // Split the selected merged cells back into single cells.
  unmergeCells() {
    if (this.prepareSelection()) this.unmergeSelectedCells()
  }

  unmergeSelectedCells() {
    const tableContainer = Quill.find(this.table)
    tableContainer.unmergeCells(this.tableSelection.selectedTds, this.quill.root.parentNode)
    this.quill.update(Quill.sources.USER)
    this.tableSelection.clearSelection()
  }

  showTableTools(table, quill, options) {
    this.table = table
    this.columnTool = new TableColumnTool(table, quill, options)
    this.tableSelection = new TableSelection(table, quill, options)
    this.rootScroll = { left: quill.root.scrollLeft, top: quill.root.scrollTop }
    this.quill.root.addEventListener('scroll', this.handleRootScroll, { passive: true })
    // Only the shown table's wrapper needs a scroll listener; the other
    // tables have no tools to move.
    this.tableWrapper = table.parentNode
    this.tableWrapper.addEventListener('scroll', this.handleWrapperScroll, { passive: true })
  }

  // The table's own horizontal scroll. The column tool follows at once (one
  // cheap write); the selection lines are moved once per frame.
  handleWrapperScroll(evt) {
    if (this.columnTool) {
      this.columnTool.domNode.scrollLeft = evt.target.scrollLeft
    }
    if (this.wrapperScrollFrame) return
    this.wrapperScrollFrame = requestAnimationFrame(() => {
      this.wrapperScrollFrame = null
      const tableSelection = this.tableSelection
      if (tableSelection && tableSelection.selectedTds.length > 0) {
        tableSelection.repositionHelpLines()
      }
    })
  }

  // Keep the column tool and selection lines on the table while the editor
  // itself scrolls (#10). The selection boundary is refreshed too, because
  // row/column operations compare it with the cells' current positions.
  handleRootScroll() {
    if (this.scrollFrame) return
    this.scrollFrame = requestAnimationFrame(() => {
      this.scrollFrame = null
      if (!this.table) return
      const root = this.quill.root
      const dx = root.scrollLeft - this.rootScroll.left
      const dy = root.scrollTop - this.rootScroll.top
      this.rootScroll = { left: root.scrollLeft, top: root.scrollTop }

      this.columnTool && this.columnTool.updatePosition()
      const tableSelection = this.tableSelection
      if (tableSelection && tableSelection.selectedTds.length > 0) {
        const b = tableSelection.boundary
        b.x -= dx
        b.x1 -= dx
        b.y -= dy
        b.y1 -= dy
        tableSelection.repositionHelpLines()
      }
    })
  }

  // Called by TableContainer when its blot leaves the editor (undo, delete,
  // setContents, even silent ones). The tools are otherwise only hidden on a
  // click, and would keep listening and pin the detached table.
  handleTableDetach(table) {
    if (this.table === table) this.hideTableTools()
  }

  // Quill has no module teardown; call this before dropping the editor.
  destroy() {
    this.hideTableTools()
    if (this.toolbarPicker) this.toolbarPicker = this.toolbarPicker.destroy()
    setTableModule(this.quill.scroll, null)
    this.quill.root.removeEventListener('click', this.handleRootClick, false)
    this.quill.root.removeEventListener('contextmenu', this.handleRootContextMenu, false)
  }

  hideTableTools() {
    this.quill.root.removeEventListener('scroll', this.handleRootScroll, { passive: true })
    if (this.tableWrapper) {
      this.tableWrapper.removeEventListener('scroll', this.handleWrapperScroll, { passive: true })
      this.tableWrapper = null
    }
    if (this.wrapperScrollFrame) {
      cancelAnimationFrame(this.wrapperScrollFrame)
      this.wrapperScrollFrame = null
    }
    if (this.scrollFrame) {
      cancelAnimationFrame(this.scrollFrame)
      this.scrollFrame = null
    }
    this.columnTool && this.columnTool.destroy()
    this.tableSelection && this.tableSelection.destroy()
    this.tableOperationMenu && this.tableOperationMenu.destroy()
    this.columnTool = null
    this.tableSelection = null
    this.tableOperationMenu = null
    this.table = null
  }
}

BetterTablePlus.keyboardBindings = {
  'table-cell-line backspace': {
    key: 'Backspace',
    format: ['table-cell-line'],
    collapsed: true,
    offset: 0,
    handler(range, context) {
      const [line, offset] = this.quill.getLine(range.index)
      return !(!line.prev || line.prev.statics.blotName !== 'table-cell-line');
    },
  },

  'table-cell-line delete': {
    key: 'Delete',
    format: ['table-cell-line'],
    collapsed: true,
    suffix: /^$/,
    handler() {
    },
  },

  'table-cell-line enter': {
    key: 'Enter',
    shiftKey: null,
    format: ['table-cell-line'],
    handler(range, context) {
      // bugfix: a unexpected new line inserted when user compositionend with hitting Enter
      if (this.quill.selection && this.quill.selection.composing) return
      const Scope = Quill.imports.parchment.Scope
      if (range.length > 0) {
        this.quill.scroll.deleteAt(range.index, range.length); // So we do not trigger text-change
      }
      const lineFormats = Object.keys(context.format).reduce((formats, format) => {
        if (
          this.quill.scroll.query(format, Scope.BLOCK) &&
          !Array.isArray(context.format[format])
        ) {
          formats[format] = context.format[format];
        }
        return formats;
      }, {});
      // insert new cellLine with lineFormats
      this.quill.insertText(range.index, '\n', lineFormats['table-cell-line'], Quill.sources.USER);
      // Earlier scroll.deleteAt might have messed up our selection,
      // so insertText's built in selection preservation is not reliable
      this.quill.setSelection(range.index + 1, Quill.sources.SILENT);
      this.quill.focus();
      Object.keys(context.format).forEach(name => {
        if (lineFormats[name] != null) return;
        if (Array.isArray(context.format[name])) return;
        if (name === 'link') return;
        this.quill.format(name, context.format[name], Quill.sources.USER);
      });
    },
  },

  'table-cell-line up': makeTableArrowHandler(true),
  'table-cell-line down': makeTableArrowHandler(false),
  'down-to-table': {
    key: 'ArrowDown',
    collapsed: true,
    handler(range, context) {
      const target = context.line.next
      if (target && target.statics.blotName === 'table-view') {
        const targetCell = target.table().rows()[0].children.head
        const targetLine = targetCell.children.head

        this.quill.setSelection(
          targetLine.offset(this.quill.scroll),
          0,
          Quill.sources.USER
        )

        return false
      }
      return true
    },
  },
  'up-to-table': {
    key: 'ArrowUp',
    collapsed: true,
    handler(range, context) {
      const target = context.line.prev
      if (target && target.statics.blotName === 'table-view') {
        const rows = target.table().rows()
        const targetCell = rows[rows.length - 1].children.head
        const targetLine = targetCell.children.head

        this.quill.setSelection(
          targetLine.offset(this.quill.scroll),
          0,
          Quill.sources.USER
        )

        return false
      }
      return true
    },
  },
}

function makeTableArrowHandler(up) {
  return {
    key: up ? 'ArrowUp' : 'ArrowDown',
    collapsed: true,
    format: ['table-cell-line'],
    handler(range, context) {
      // TODO move to table module
      const key = up ? 'prev' : 'next'
      const targetLine = context.line[key]
      if (targetLine != null) return true

      const cell = context.line.parent
      const targetRow = cell.parent[key]

      if (targetRow != null && targetRow.statics.blotName === 'table-row') {
        let targetCell = targetRow.children.head
        let totalColspanOfTargetCell = parseInt(targetCell.formats().colspan, 10)
        let cur = cell
        let totalColspanOfCur = parseInt(cur.formats().colspan, 10)

        // get targetCell above current cell depends on colspan
        while (cur.prev != null) {
          cur = cur.prev
          totalColspanOfCur += parseInt(cur.formats().colspan, 10)
        }

        while (targetCell.next != null && totalColspanOfTargetCell < totalColspanOfCur) {
          targetCell = targetCell.next
          totalColspanOfTargetCell += parseInt(targetCell.formats().colspan, 10)
        }

        const index = targetCell.offset(this.quill.scroll)
        this.quill.setSelection(index, 0, Quill.sources.USER)
      } else {
        const targetLine = cell.table().parent[key]
        if (targetLine != null) {
          if (up) {
            this.quill.setSelection(
              targetLine.offset(this.quill.scroll) + targetLine.length() - 1,
              0,
              Quill.sources.USER
            )
          } else {
            this.quill.setSelection(
              targetLine.offset(this.quill.scroll),
              0,
              Quill.sources.USER
            )
          }
        }
      }
      return false;
    },
  };
}

// Adds 'list' to formats from quill.getFormat() for cell lines that are list
// items. Like Quill's own combined formats, it is only set when every line
// has a list, and is an array when the lines differ.
function withCellList(formats) {
  const cellLine = formats && formats[TableCellLine.blotName]
  if (cellLine == null || formats.list != null) return formats
  const lists = (Array.isArray(cellLine) ? cellLine : [cellLine]).map(value => {
    return value && typeof value === 'object' ? value.list : undefined
  })
  if (lists.length === 0 || lists.some(list => !list)) return formats
  const types = lists.filter((list, i) => lists.indexOf(list) === i)
  formats.list = types.length === 1 ? types[0] : types
  return formats
}

function isTableCell(blot) {
  return blot.statics.blotName === TableCell.blotName
}

function isInTableCell(current) {
  return current && current.parent
    ? isTableCell(current.parent)
      ? true
      : isInTableCell(current.parent)
    : false
}

export default BetterTablePlus;
