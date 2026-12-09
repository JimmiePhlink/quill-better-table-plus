(function(global, factory) {
	typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory(require("quill")) : typeof define === "function" && define.amd ? define(["quill"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.quillBetterTablePlus = factory(global.Quill));
})(this, function(quill) {
	// \0rolldown/runtime.js
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
				desc = __getOwnPropDesc(from, key);
				__defProp(to, key, {
					get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
					enumerable: !desc || desc.enumerable
				});
			}
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	quill = __toESM(quill);
	// src/utils/index.js
	function css(domNode, rules) {
		if (typeof rules === "object") for (let prop in rules) domNode.style[prop] = rules[prop];
	}
	/**
	* getRelativeRect
	* @param  {Object} targetRect     rect data for target element
	* @param  {Element} container     container element
	* @param  {Object} [containerRect] precomputed container.getBoundingClientRect(),
	*                                  pass it when measuring many elements to avoid
	*                                  re-reading the container rect each time
	* @return {Object}                an object with rect data
	*/
	function getRelativeRect(targetRect, container, containerRect) {
		containerRect = containerRect || container.getBoundingClientRect();
		const scrollLeft = container.scrollLeft;
		const scrollTop = container.scrollTop;
		return {
			x: targetRect.x - containerRect.x - scrollLeft,
			y: targetRect.y - containerRect.y - scrollTop,
			x1: targetRect.x - containerRect.x - scrollLeft + targetRect.width,
			y1: targetRect.y - containerRect.y - scrollTop + targetRect.height,
			width: targetRect.width,
			height: targetRect.height
		};
	}
	/**
	* measureRelativeRects
	*  Read the rects of many elements in one pass (no DOM writes in between),
	*  reading the container rect only once.
	* @param  {Array} items         items to measure
	* @param  {Element} container   container element
	* @param  {Function} getNode    maps an item to its DOM element
	* @return {Map}                 item -> relative rect
	*/
	function measureRelativeRects(items, container, getNode = (item) => item.domNode) {
		const containerRect = container.getBoundingClientRect();
		const rects = /* @__PURE__ */ new Map();
		items.forEach((item) => {
			rects.set(item, getRelativeRect(getNode(item).getBoundingClientRect(), container, containerRect));
		});
		return rects;
	}
	/**
	* _omit
	* @param  {Object} obj         target Object
	* @param  {Array} uselessKeys  keys of removed properties
	* @return {Object}             new Object without useless properties
	*/
	function _omit(obj, uselessKeys) {
		return obj && Object.keys(obj).reduce((acc, key) => {
			return uselessKeys.includes(key) ? acc : Object.assign({}, acc, { [key]: obj[key] });
		}, {});
	}
	/**
	* getEventComposedPath
	*  compatibility fixed for Event.path/Event.composedPath
	*  Event.path is only for chrome/opera
	*  Event.composedPath is for Safari, FF
	*  Neither for Micro Edge
	* @param {Event} evt
	* @return {Array} an array of event.path
	*/
	function getEventComposedPath(evt) {
		let path;
		path = evt.path || evt.composedPath && evt.composedPath();
		if (path === void 0 && evt.target) {
			path = [];
			let target = evt.target;
			path.push(target);
			while (target && target.parentNode) {
				target = target.parentNode;
				path.push(target);
			}
		}
		return path;
	}
	function convertToHex(rgb) {
		const reg = /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/;
		if (/^(rgb|RGB)/.test(rgb)) {
			const color = rgb.toString().match(/\d+/g);
			let hex = "#";
			for (let i = 0; i < 3; i++) hex += ("0" + Number(color[i]).toString(16)).slice(-2);
			return hex;
		} else if (reg.test(rgb)) {
			const aNum = rgb.replace(/#/, "").split("");
			if (aNum.length === 6) return rgb;
			else if (aNum.length === 3) {
				let numHex = "#";
				for (let index = 0; index < aNum.length; index += 1) numHex += aNum[index] + aNum[index];
				return numHex;
			}
		}
		return rgb;
	}
	// src/utils/viewport.js
	/**
	* Clip absolutely positioned overlay nodes (column tool, selection lines) to
	* the visible area of a scrollable editor root, so that they do not float
	* over the toolbar or below the editor once the table scrolls out of view.
	*
	* While the editor is scrolled to the very top nothing is clipped at the top
	* edge: the column tool sits just above the table and may poke into the
	* editor's padding, as it always has.
	*
	* @param {Element[]} nodes      overlay nodes; null or hidden nodes are skipped
	* @param {Element}   container  the scrolling editor root (quill.root)
	*/
	function clipToScrollArea(nodes, container) {
		const rect = container.getBoundingClientRect();
		const top = container.scrollTop > 0 ? rect.top + container.clientTop : -1e400;
		const bottom = rect.top + container.clientTop + container.clientHeight;
		const rects = nodes.map((node) => node && node.getBoundingClientRect());
		nodes.forEach((node, i) => {
			if (!node) return;
			const nodeRect = rects[i];
			if (nodeRect.width === 0 && nodeRect.height === 0) return;
			const clipTop = Math.max(0, top - nodeRect.top);
			const clipBottom = Math.max(0, nodeRect.bottom - bottom);
			if (clipTop + clipBottom >= nodeRect.height) {
				node.style.visibility = "hidden";
				node.style.clipPath = "";
			} else {
				node.style.visibility = "";
				node.style.clipPath = clipTop || clipBottom ? `inset(${clipTop}px 0 ${clipBottom}px 0)` : "";
			}
		});
	}
	// src/formats/header.js
	var Block$1 = quill.default.import("blots/block");
	var Header = class Header extends Block$1 {
		static create(value) {
			if (typeof value === "string") value = { value };
			const node = super.create(value.value);
			CELL_IDENTITY_KEYS.forEach((key) => {
				if (value[key]) node.setAttribute(`data-${key}`, value[key]);
			});
			CELL_ATTRIBUTES.forEach((key) => {
				if (value[key]) node.setAttribute(`data-${key}`, value[key]);
			});
			return node;
		}
		static formats(domNode) {
			const formats = {};
			formats.value = this.tagName.indexOf(domNode.tagName) + 1;
			for (let i = 0; i < CELL_LINE_KEYS.length; i += 1) {
				const attribute = CELL_LINE_KEYS[i];
				const value = domNode.getAttribute(`data-${attribute}`);
				if (value !== null) formats[attribute] = value || void 0;
			}
			return formats;
		}
		format(name, value) {
			const { row, cell, rowspan, colspan } = Header.formats(this.domNode);
			if (name === Header.blotName) {
				if (value) super.format(name, {
					value,
					row,
					cell,
					rowspan,
					colspan
				});
				else if (row) this.replaceWith(TableCellLine.blotName, {
					row,
					cell,
					rowspan,
					colspan
				});
				else super.format(name, value);
			} else if (row && name === "list") {
				const list = normalizeCellList(value);
				if (list) this.replaceWith(TableCellLine.blotName, {
					row,
					cell,
					rowspan,
					colspan,
					list
				});
			} else if (row && BLOCKED_CELL_FORMATS.indexOf(name) > -1) return;
			else super.format(name, value);
		}
		optimize(context) {
			const { row, rowspan, colspan } = Header.formats(this.domNode);
			if (row && !(this.parent instanceof TableCell)) this.wrap(TableCell.blotName, {
				row,
				colspan,
				rowspan
			});
			this.enforceAllowedChildren();
			if (this.uiNode != null && this.uiNode !== this.domNode.firstChild) this.domNode.insertBefore(this.uiNode, this.domNode.firstChild);
			if (this.children.length === 0) {
				if (this.statics.defaultChild != null) {
					const child = this.scroll.create(this.statics.defaultChild.blotName);
					this.appendChild(child);
				} else this.remove();
			}
			this.cache = {};
		}
	};
	Header.blotName = "header";
	Header.tagName = [
		"H1",
		"H2",
		"H3",
		"H4",
		"H5",
		"H6"
	];
	// src/contants/index.js
	var PRIMARY_COLOR$1 = "#35A7ED";
	// src/formats/table.js
	var Break = quill.default.import("blots/break");
	var Block = quill.default.import("blots/block");
	var Container = quill.default.import("blots/container");
	var { Scope } = quill.default.import("parchment");
	var COL_ATTRIBUTES = ["width"];
	var COL_DEFAULT = { width: 100 };
	var TABLE_OPTIONS_KEY = "__qlbtTableOptions";
	var TABLE_OPTIONS_DEFAULT = {
		defaultColumnWidth: COL_DEFAULT.width,
		fullWidth: true
	};
	function normalizeColumnWidth(width) {
		const value = parseFloat(width);
		return isFinite(value) && value > 0 ? value : COL_DEFAULT.width;
	}
	function setTableOptions(scroll, options = {}) {
		if (!scroll) return;
		scroll[TABLE_OPTIONS_KEY] = {
			defaultColumnWidth: normalizeColumnWidth(options.defaultColumnWidth != null ? options.defaultColumnWidth : TABLE_OPTIONS_DEFAULT.defaultColumnWidth),
			fullWidth: options.fullWidth !== false
		};
	}
	function getTableOptions(scroll) {
		return scroll && scroll[TABLE_OPTIONS_KEY] || TABLE_OPTIONS_DEFAULT;
	}
	var TABLE_MODULE_KEY = "__qlbtTableModule";
	function setTableModule(scroll, module) {
		if (scroll) scroll[TABLE_MODULE_KEY] = module;
	}
	function getTableModule(scroll) {
		return scroll && scroll[TABLE_MODULE_KEY] || null;
	}
	var CELL_IDENTITY_KEYS = ["row", "cell"];
	var CELL_ATTRIBUTES = ["rowspan", "colspan"];
	var CELL_LINE_KEYS = CELL_ATTRIBUTES.concat(CELL_IDENTITY_KEYS);
	var CELL_LINE_FORMAT_KEYS = CELL_LINE_KEYS.concat(["cell-bg", "list"]);
	var CELL_DEFAULT = {
		rowspan: 1,
		colspan: 1
	};
	var BLOCKED_CELL_FORMATS = ["blockquote", "code-block"];
	var CELL_LIST_TYPES = {
		bullet: "bullet",
		ordered: "ordered",
		checked: "bullet",
		unchecked: "bullet"
	};
	function normalizeCellList(value) {
		return typeof value === "string" && CELL_LIST_TYPES[value] || void 0;
	}
	function cellListOf(attributes) {
		if (!attributes) return void 0;
		const cellLine = attributes["table-cell-line"];
		return normalizeCellList(attributes.list) || normalizeCellList(cellLine && typeof cellLine === "object" ? cellLine.list : void 0);
	}
	function cellIdOf(blot) {
		return blot.domNode.getAttribute("data-cell") || void 0;
	}
	function rowIdOf(blot) {
		return blot.domNode.getAttribute("data-row");
	}
	var TableCellLine = class TableCellLine extends Block {
		static create(value) {
			const node = super.create(value);
			CELL_IDENTITY_KEYS.forEach((key) => {
				let identityMaker = key === "row" ? rowId : cellId;
				node.setAttribute(`data-${key}`, value[key] || identityMaker());
			});
			CELL_ATTRIBUTES.forEach((attrName) => {
				node.setAttribute(`data-${attrName}`, value[attrName] || CELL_DEFAULT[attrName]);
			});
			if (value["cell-bg"]) node.setAttribute("data-cell-bg", value["cell-bg"]);
			const list = normalizeCellList(value.list);
			if (list) node.setAttribute("data-list", list);
			return node;
		}
		static formats(domNode) {
			const formats = {};
			for (let i = 0; i < CELL_LINE_FORMAT_KEYS.length; i += 1) {
				const attribute = CELL_LINE_FORMAT_KEYS[i];
				const value = domNode.getAttribute(`data-${attribute}`);
				if (value !== null) formats[attribute] = value || void 0;
			}
			return formats;
		}
		format(name, value) {
			if (CELL_LINE_KEYS.indexOf(name) > -1) {
				if (value) this.domNode.setAttribute(`data-${name}`, value);
				else this.domNode.removeAttribute(`data-${name}`);
			} else if (name === "cell-bg") {
				if (value) this.domNode.setAttribute("data-cell-bg", value);
				else this.domNode.removeAttribute("data-cell-bg");
			} else if (name === "list") {
				const list = normalizeCellList(value);
				if (list) this.domNode.setAttribute("data-list", list);
				else this.domNode.removeAttribute("data-list");
			} else if (BLOCKED_CELL_FORMATS.indexOf(name) > -1) return;
			else if (name === "header") {
				if (!value || this.scroll.query("header") !== Header) return;
				const { row, cell, rowspan, colspan } = TableCellLine.formats(this.domNode);
				super.format(name, {
					value,
					row,
					cell,
					rowspan,
					colspan
				});
			} else super.format(name, value);
		}
		optimize(context) {
			const rowId = this.domNode.getAttribute("data-row");
			const rowspan = this.domNode.getAttribute("data-rowspan");
			const colspan = this.domNode.getAttribute("data-colspan");
			const cellBg = this.domNode.getAttribute("data-cell-bg");
			if (this.statics.requiredContainer && !(this.parent instanceof this.statics.requiredContainer)) this.wrap(this.statics.requiredContainer.blotName, {
				row: rowId,
				colspan,
				rowspan,
				"cell-bg": cellBg
			});
			super.optimize(context);
		}
		tableCell() {
			return this.parent;
		}
	};
	TableCellLine.blotName = "table-cell-line";
	TableCellLine.className = "qlbt-cell-line";
	TableCellLine.tagName = "P";
	var TableCell = class extends Container {
		checkMerge() {
			if (super.checkMerge() && this.next.children.head != null) {
				const cell = cellIdOf(this.children.head);
				return cell === cellIdOf(this.children.tail) && cell === cellIdOf(this.next.children.head) && cell === cellIdOf(this.next.children.tail);
			}
			return false;
		}
		static create(value) {
			const node = super.create(value);
			node.setAttribute("data-row", value.row);
			CELL_ATTRIBUTES.forEach((attrName) => {
				if (value[attrName]) node.setAttribute(attrName, value[attrName]);
			});
			if (value["cell-bg"]) {
				node.setAttribute("data-cell-bg", value["cell-bg"]);
				node.style.backgroundColor = value["cell-bg"];
			}
			return node;
		}
		static formats(domNode) {
			const formats = {};
			if (domNode.hasAttribute("data-row")) formats.row = domNode.getAttribute("data-row");
			if (domNode.hasAttribute("data-cell-bg")) formats["cell-bg"] = domNode.getAttribute("data-cell-bg");
			return CELL_ATTRIBUTES.reduce((formats, attribute) => {
				if (domNode.hasAttribute(attribute)) formats[attribute] = domNode.getAttribute(attribute);
				return formats;
			}, formats);
		}
		cellOffset() {
			if (this.parent) return this.parent.children.indexOf(this);
			return -1;
		}
		formats() {
			const formats = {};
			if (this.domNode.hasAttribute("data-row")) formats.row = this.domNode.getAttribute("data-row");
			if (this.domNode.hasAttribute("data-cell-bg")) formats["cell-bg"] = this.domNode.getAttribute("data-cell-bg");
			return CELL_ATTRIBUTES.reduce((formats, attribute) => {
				if (this.domNode.hasAttribute(attribute)) formats[attribute] = this.domNode.getAttribute(attribute);
				return formats;
			}, formats);
		}
		toggleAttribute(name, value) {
			if (value) this.domNode.setAttribute(name, value);
			else this.domNode.removeAttribute(name);
		}
		formatChildren(name, value) {
			this.children.forEach((child) => {
				child.format(name, value);
			});
		}
		format(name, value) {
			if (CELL_ATTRIBUTES.indexOf(name) > -1) {
				this.toggleAttribute(name, value);
				this.formatChildren(name, value);
			} else if (["row"].indexOf(name) > -1) {
				this.toggleAttribute(`data-${name}`, value);
				this.formatChildren(name, value);
			} else if (name === "cell-bg") {
				this.toggleAttribute("data-cell-bg", value);
				this.formatChildren(name, value);
				if (value) this.domNode.style.backgroundColor = value;
				else this.domNode.style.backgroundColor = "initial";
			} else super.format(name, value);
		}
		optimize(context) {
			const rowId = this.domNode.getAttribute("data-row");
			if (this.statics.requiredContainer && !(this.parent instanceof this.statics.requiredContainer)) this.wrap(this.statics.requiredContainer.blotName, { row: rowId });
			super.optimize(context);
		}
		row() {
			return this.parent;
		}
		rowOffset() {
			if (this.row()) return this.row().rowOffset();
			return -1;
		}
		table() {
			return this.row() && this.row().table();
		}
	};
	TableCell.blotName = "table";
	TableCell.tagName = "TD";
	var TableRow = class extends Container {
		checkMerge() {
			if (super.checkMerge() && this.next.children.head != null) {
				const row = rowIdOf(this.children.head);
				return row === rowIdOf(this.children.tail) && row === rowIdOf(this.next.children.head) && row === rowIdOf(this.next.children.tail);
			}
			return false;
		}
		static create(value) {
			const node = super.create(value);
			node.setAttribute("data-row", value.row);
			return node;
		}
		formats() {
			return ["row"].reduce((formats, attrName) => {
				if (this.domNode.hasAttribute(`data-${attrName}`)) formats[attrName] = this.domNode.getAttribute(`data-${attrName}`);
				return formats;
			}, {});
		}
		optimize(context) {
			if (this.statics.requiredContainer && !(this.parent instanceof this.statics.requiredContainer)) this.wrap(this.statics.requiredContainer.blotName);
			this.enforceAllowedChildren();
			if (this.uiNode != null && this.uiNode !== this.domNode.firstChild) this.domNode.insertBefore(this.uiNode, this.domNode.firstChild);
			if (this.children.length > 0 && this.next != null && this.checkMerge()) {
				this.next.moveChildren(this);
				this.next.remove();
			}
		}
		rowOffset() {
			if (this.parent) return this.parent.children.indexOf(this);
			return -1;
		}
		table() {
			return this.parent && this.parent.parent;
		}
	};
	TableRow.blotName = "table-row";
	TableRow.tagName = "TR";
	var TableBody = class extends Container {};
	TableBody.blotName = "table-body";
	TableBody.tagName = "TBODY";
	var TableCol = class TableCol extends Block {
		static create(value) {
			let node = super.create(value);
			COL_ATTRIBUTES.forEach((attrName) => {
				node.setAttribute(`${attrName}`, value[attrName] || COL_DEFAULT[attrName]);
			});
			return node;
		}
		static formats(domNode) {
			return COL_ATTRIBUTES.reduce((formats, attribute) => {
				if (domNode.hasAttribute(`${attribute}`)) formats[attribute] = domNode.getAttribute(`${attribute}`) || void 0;
				return formats;
			}, {});
		}
		formats(value) {
			const superFormats = super.formats();
			if (value) this.domNode.setAttribute("width", value);
			return superFormats;
		}
		format(name, value) {
			if (COL_ATTRIBUTES.indexOf(name) > -1) this.domNode.setAttribute(`${name}`, value || COL_DEFAULT[name]);
			else if (name !== TableCol.blotName && this.scroll.query(name, Scope.BLOCK_BLOT)) return;
			else super.format(name, value);
		}
		html() {
			return this.domNode.outerHTML;
		}
	};
	TableCol.blotName = "table-col";
	TableCol.tagName = "col";
	var TableColGroup = class extends Container {};
	TableColGroup.blotName = "table-col-group";
	TableColGroup.tagName = "colgroup";
	var TableContainer = class extends Container {
		static create() {
			return super.create();
		}
		constructor(scroll, domNode) {
			super(scroll, domNode);
			this.updateTableWidth();
		}
		detach() {
			const tableModule = getTableModule(this.scroll);
			if (tableModule) tableModule.handleTableDetach(this.domNode);
			super.detach();
		}
		updateTableWidth() {
			if (!getTableOptions(this.scroll).fullWidth) return this.updateFixedTableWidth();
			if (this._updateTableWidthTimer) return;
			this._updateTableWidthTimer = setTimeout(() => {
				this._updateTableWidthTimer = null;
				if (!this.domNode.isConnected) return;
				const colGroup = this.colGroup();
				if (!(colGroup instanceof TableColGroup)) return;
				const tableWidth = this.domNode.clientWidth;
				if (!tableWidth) return;
				const cols = [];
				const widths = [];
				colGroup.children.forEach((col) => {
					cols.push(col);
					widths.push(col.domNode.clientWidth);
				});
				cols.forEach((col, index) => {
					const colWidthRate = (widths[index] / tableWidth * 100).toFixed(2);
					col.formats(colWidthRate + "%");
				});
			}, 0);
		}
		updateFixedTableWidth() {
			setTimeout(() => this.applyFixedTableWidth(), 0);
		}
		applyFixedTableWidth() {
			const colGroup = this.colGroup();
			if (!(colGroup instanceof TableColGroup) || !this.domNode.isConnected) return;
			let tableWidth = 0;
			let allPixels = colGroup.children.length > 0;
			colGroup.children.forEach((col) => {
				const width = col.domNode.getAttribute("width") || "";
				if (/%$/.test(width) || !(parseFloat(width) > 0)) allPixels = false;
				else tableWidth += parseFloat(width);
			});
			this.domNode.style.width = allPixels ? `${tableWidth}px` : "";
		}
		cells(column) {
			return this.rows().map((row) => row.children.at(column));
		}
		colGroup() {
			return this.children.head;
		}
		deleteColumns(compareRect, delIndexes = [], editorWrapper) {
			const [body] = this.descendants(TableBody);
			if (body == null || body.children.head == null) return;
			const tableCells = this.descendants(TableCell);
			const removedCells = [];
			const modifiedCells = [];
			const cellRects = measureRelativeRects(tableCells, editorWrapper);
			tableCells.forEach((cell) => {
				const cellRect = cellRects.get(cell);
				if (cellRect.x + 5 > compareRect.x && cellRect.x1 - 5 < compareRect.x1) removedCells.push(cell);
				else if (cellRect.x < compareRect.x + 5 && cellRect.x1 > compareRect.x1 - 5) modifiedCells.push(cell);
			});
			if (removedCells.length === tableCells.length) {
				this.tableDestroy();
				return true;
			}
			delIndexes.forEach((delIndex) => {
				this.colGroup().children.at(delIndexes[0]).remove();
			});
			removedCells.forEach((cell) => {
				cell.remove();
			});
			modifiedCells.forEach((cell) => {
				const cellColspan = parseInt(cell.formats().colspan, 10);
				cell.format("colspan", cellColspan - delIndexes.length);
			});
			this.updateTableWidth();
		}
		deleteRow(compareRect, editorWrapper) {
			const [body] = this.descendants(TableBody);
			if (body == null || body.children.head == null) return;
			const tableCells = this.descendants(TableCell);
			const tableRows = this.descendants(TableRow);
			const removedCells = [];
			const modifiedCells = [];
			const fallCells = [];
			const rowRects = measureRelativeRects(tableRows, editorWrapper);
			const cellRects = measureRelativeRects(tableCells, editorWrapper);
			const removedRows = tableRows.filter((row) => {
				const rowRect = rowRects.get(row);
				return rowRect.y > compareRect.y - 5 && rowRect.y1 < compareRect.y1 + 5;
			});
			tableCells.forEach((cell) => {
				const cellRect = cellRects.get(cell);
				if (cellRect.y > compareRect.y - 5 && cellRect.y1 < compareRect.y1 + 5) removedCells.push(cell);
				else if (cellRect.y < compareRect.y + 5 && cellRect.y1 > compareRect.y1 - 5) {
					modifiedCells.push(cell);
					if (Math.abs(cellRect.y - compareRect.y) < 5) fallCells.push(cell);
				}
			});
			if (removedCells.length === tableCells.length) {
				this.tableDestroy();
				return;
			}
			const removedRowsLength = removedRows.length;
			fallCells.map((cell) => {
				const cellRect = cellRects.get(cell);
				const nextRow = cell.parent.next;
				return {
					cell,
					nextRow,
					refCell: nextRow.children.reduce((ref, compareCell) => {
						const compareCellRect = cellRects.get(compareCell);
						if (compareCellRect && Math.abs(cellRect.x1 - compareCellRect.x) < 5) ref = compareCell;
						return ref;
					}, null)
				};
			}).forEach(({ cell, nextRow, refCell }) => {
				nextRow.insertBefore(cell, refCell);
				cell.format("row", nextRow.formats().row);
			});
			removedCells.forEach((cell) => {
				cell.remove();
			});
			modifiedCells.forEach((cell) => {
				const cellRowspan = parseInt(cell.formats().rowspan, 10);
				cell.format("rowspan", cellRowspan - removedRowsLength);
			});
			removedRows.forEach((row) => row.remove());
		}
		tableDestroy() {
			const quill$3 = quill.default.find(this.scroll.domNode.parentNode);
			const tableModule = quill$3.getModule("better-table-plus");
			this.remove();
			tableModule.hideTableTools();
			quill$3.update(quill.default.sources.USER);
		}
		insertCell(tableRow, ref) {
			const id = cellId();
			const rId = tableRow.formats().row;
			const tableCell = this.scroll.create(TableCell.blotName, Object.assign({}, CELL_DEFAULT, { row: rId }));
			const cellLine = this.scroll.create(TableCellLine.blotName, {
				row: rId,
				cell: id
			});
			tableCell.appendChild(cellLine);
			if (ref) tableRow.insertBefore(tableCell, ref);
			else tableRow.appendChild(tableCell);
		}
		insertColumn(compareRect, colIndex, isRight = true, editorWrapper) {
			const [body] = this.descendants(TableBody);
			const [tableColGroup] = this.descendants(TableColGroup);
			const tableCols = this.descendants(TableCol);
			let addAsideCells = [];
			let modifiedCells = [];
			let affectedCells = [];
			if (body == null || body.children.head == null) return;
			const tableCells = this.descendants(TableCell);
			const cellRects = measureRelativeRects(tableCells, editorWrapper);
			tableCells.forEach((cell) => {
				const cellRect = cellRects.get(cell);
				if (isRight) {
					if (Math.abs(cellRect.x1 - compareRect.x1) < 5) addAsideCells.push(cell);
					else if (compareRect.x1 - cellRect.x > 5 && compareRect.x1 - cellRect.x1 < -5) modifiedCells.push(cell);
				} else if (Math.abs(cellRect.x - compareRect.x) < 5) addAsideCells.push(cell);
				else if (compareRect.x - cellRect.x > 5 && compareRect.x - cellRect.x1 < -5) modifiedCells.push(cell);
			});
			addAsideCells.forEach((cell) => {
				const ref = isRight ? cell.next : cell;
				const id = cellId();
				const tableRow = cell.parent;
				const rId = tableRow.formats().row;
				const cellFormats = cell.formats();
				const tableCell = this.scroll.create(TableCell.blotName, Object.assign({}, CELL_DEFAULT, {
					row: rId,
					rowspan: cellFormats.rowspan
				}));
				const cellLine = this.scroll.create(TableCellLine.blotName, {
					row: rId,
					cell: id,
					rowspan: cellFormats.rowspan
				});
				tableCell.appendChild(cellLine);
				if (ref) tableRow.insertBefore(tableCell, ref);
				else tableRow.appendChild(tableCell);
				affectedCells.push(tableCell);
			});
			const tableCol = this.scroll.create(TableCol.blotName, { width: getTableOptions(this.scroll).defaultColumnWidth });
			let colRef = isRight ? tableCols[colIndex].next : tableCols[colIndex];
			if (colRef) tableColGroup.insertBefore(tableCol, colRef);
			else tableColGroup.appendChild(tableCol);
			modifiedCells.forEach((cell) => {
				const cellColspan = cell.formats().colspan;
				cell.format("colspan", parseInt(cellColspan, 10) + 1);
				affectedCells.push(cell);
			});
			sortByMeasuredKey(affectedCells, (cell) => cell.domNode.getBoundingClientRect().y);
			this.updateTableWidth();
			return affectedCells;
		}
		insertRow(compareRect, isDown, editorWrapper) {
			const [body] = this.descendants(TableBody);
			if (body == null || body.children.head == null) return;
			const tableCells = this.descendants(TableCell);
			const rId = rowId();
			const newRow = this.scroll.create(TableRow.blotName, { row: rId });
			let addBelowCells = [];
			let modifiedCells = [];
			let affectedCells = [];
			const tableRows = this.rows();
			const rowRects = measureRelativeRects(tableRows, editorWrapper);
			const cellRects = measureRelativeRects(tableCells, editorWrapper);
			tableCells.forEach((cell) => {
				const cellRect = cellRects.get(cell);
				if (isDown) {
					if (Math.abs(cellRect.y1 - compareRect.y1) < 5) addBelowCells.push(cell);
					else if (compareRect.y1 - cellRect.y > 5 && compareRect.y1 - cellRect.y1 < -5) modifiedCells.push(cell);
				} else if (Math.abs(cellRect.y - compareRect.y) < 5) addBelowCells.push(cell);
				else if (compareRect.y - cellRect.y > 5 && compareRect.y - cellRect.y1 < -5) modifiedCells.push(cell);
			});
			addBelowCells.sort((cellA, cellB) => cellRects.get(cellA).x - cellRects.get(cellB).x);
			addBelowCells.forEach((cell) => {
				const cId = cellId();
				const cellFormats = cell.formats();
				const tableCell = this.scroll.create(TableCell.blotName, Object.assign({}, CELL_DEFAULT, {
					row: rId,
					colspan: cellFormats.colspan
				}));
				const cellLine = this.scroll.create(TableCellLine.blotName, {
					row: rId,
					cell: cId,
					colspan: cellFormats.colspan
				});
				const empty = this.scroll.create(Break.blotName);
				cellLine.appendChild(empty);
				tableCell.appendChild(cellLine);
				newRow.appendChild(tableCell);
				affectedCells.push(tableCell);
			});
			modifiedCells.forEach((cell) => {
				const cellRowspan = parseInt(cell.formats().rowspan, 10);
				cell.format("rowspan", cellRowspan + 1);
				affectedCells.push(cell);
			});
			const refRow = tableRows.find((row) => {
				const rowRect = rowRects.get(row);
				if (isDown) return Math.abs(rowRect.y - compareRect.y - compareRect.height) < 5;
				else return Math.abs(rowRect.y - compareRect.y) < 5;
			});
			body.insertBefore(newRow, refRow);
			sortByMeasuredKey(affectedCells, (cell) => cell.domNode.getBoundingClientRect().x);
			return affectedCells;
		}
		mergeCells(compareRect, mergingCells, rowspan, colspan, editorWrapper) {
			const mergedCell = mergingCells.reduce((result, tableCell, index) => {
				if (index !== 0) {
					result && tableCell.moveChildren(result);
					tableCell.remove();
				} else {
					tableCell.format("colspan", colspan);
					tableCell.format("rowspan", rowspan);
					result = tableCell;
				}
				return result;
			}, null);
			let rowId = mergedCell.domNode.getAttribute("data-row");
			let cellId = mergedCell.children.head.domNode.getAttribute("data-cell");
			mergedCell.children.forEach((cellLine) => {
				cellLine.format("cell", cellId);
				cellLine.format("row", rowId);
				cellLine.format("colspan", colspan);
				cellLine.format("rowspan", rowspan);
			});
			return mergedCell;
		}
		unmergeCells(unmergingCells, editorWrapper) {
			let cellFormats = {};
			let cellRowspan = 1;
			let cellColspan = 1;
			const cellRects = measureRelativeRects(this.descendants(TableCell), editorWrapper);
			unmergingCells.forEach((tableCell) => {
				cellFormats = tableCell.formats();
				cellRowspan = cellFormats.rowspan;
				cellColspan = cellFormats.colspan;
				if (cellColspan > 1) {
					let ref = tableCell.next;
					let row = tableCell.row();
					tableCell.format("colspan", 1);
					for (let i = cellColspan; i > 1; i--) this.insertCell(row, ref);
				}
				if (cellRowspan > 1) {
					let i = cellRowspan;
					let nextRow = tableCell.row().next;
					const compareRect = cellRects.get(tableCell);
					while (i > 1) {
						let refInNextRow = nextRow.children.reduce((result, cell) => {
							const cellRect = cellRects.get(cell);
							if (cellRect && Math.abs(compareRect.x1 - cellRect.x) < 5) result = cell;
							return result;
						}, null);
						for (let i = cellColspan; i > 0; i--) this.insertCell(nextRow, refInNextRow);
						i -= 1;
						nextRow = nextRow.next;
					}
					tableCell.format("rowspan", 1);
				}
			});
		}
		rows() {
			const body = this.children.tail;
			if (body == null) return [];
			return body.children.map((row) => row);
		}
	};
	TableContainer.blotName = "table-container";
	TableContainer.className = "quill-better-table";
	TableContainer.tagName = "TABLE";
	var TableViewWrapper = class extends Container {
		table() {
			return this.children.head;
		}
	};
	TableViewWrapper.blotName = "table-view";
	TableViewWrapper.className = "quill-better-table-wrapper";
	TableViewWrapper.tagName = "DIV";
	TableViewWrapper.allowedChildren = [TableContainer];
	TableContainer.requiredContainer = TableViewWrapper;
	TableContainer.allowedChildren = [TableBody, TableColGroup];
	TableBody.requiredContainer = TableContainer;
	TableBody.allowedChildren = [TableRow];
	TableRow.requiredContainer = TableBody;
	TableRow.allowedChildren = [TableCell];
	TableCell.requiredContainer = TableRow;
	TableCell.allowedChildren = [TableCellLine, Header];
	TableCellLine.requiredContainer = TableCell;
	TableColGroup.allowedChildren = [TableCol];
	TableColGroup.requiredContainer = TableContainer;
	TableCol.requiredContainer = TableColGroup;
	/**
	* Sort items in place by a key that is read once per item (e.g. a layout
	* measurement), instead of re-reading it inside the comparator.
	*/
	function sortByMeasuredKey(items, getKey) {
		const keys = new Map(items.map((item) => [item, getKey(item)]));
		items.sort((a, b) => keys.get(a) - keys.get(b));
		return items;
	}
	function rowId() {
		return `row-${Math.random().toString(36).slice(2, 6)}`;
	}
	function cellId() {
		return `cell-${Math.random().toString(36).slice(2, 6)}`;
	}
	// src/modules/table-column-tool.js
	var TableColumnTool = class {
		constructor(table, quill, options) {
			if (!table) return null;
			this.table = table;
			this.quill = quill;
			this.options = options;
			this.domNode = null;
			this.initColTool();
		}
		initColTool() {
			const parent = this.quill.root.parentNode;
			this.domNode = document.createElement("div");
			this.domNode.classList.add("qlbt-col-tool");
			this.updatePosition();
			this.updateToolCells();
			parent.appendChild(this.domNode);
			clipToScrollArea([this.domNode], this.quill.root);
		}
		updatePosition() {
			const parent = this.quill.root.parentNode;
			const containerRect = parent.getBoundingClientRect();
			const tableViewRect = this.table.parentNode.getBoundingClientRect();
			css(this.domNode, {
				width: `${tableViewRect.width}px`,
				height: `12px`,
				left: `${tableViewRect.left - containerRect.left + parent.scrollLeft}px`,
				top: `${tableViewRect.top - containerRect.top + parent.scrollTop - 12 - 5}px`
			});
			clipToScrollArea([this.domNode], this.quill.root);
		}
		createToolCell() {
			const toolCell = document.createElement("div");
			toolCell.classList.add("qlbt-col-tool-cell");
			const resizeHolder = document.createElement("div");
			resizeHolder.classList.add("qlbt-col-tool-cell-holder");
			css(toolCell, { "height": `12px` });
			toolCell.appendChild(resizeHolder);
			return toolCell;
		}
		updateToolCells() {
			const tableContainer = quill.default.find(this.table);
			const CellsInFirstRow = tableContainer.children.tail.children.head.children;
			const tableCols = tableContainer.colGroup().children;
			const cellsNumber = computeCellsNumber(CellsInFirstRow);
			let existCells = Array.from(this.domNode.querySelectorAll(".qlbt-col-tool-cell"));
			const totalCount = Math.max(cellsNumber, existCells.length);
			const tableWidth = parseFloat(this.domNode.style.width) || tableContainer.children.tail.domNode.clientWidth;
			const colWidths = [];
			tableCols.forEach((col) => {
				if (colWidths.length < totalCount) colWidths.push(col.domNode.clientWidth);
			});
			const widthRate = (index) => {
				return `${(colWidths[index] / tableWidth * 100).toFixed(2)}%`;
			};
			for (let index = 0; index < totalCount; index++) if (!existCells[index]) {
				const toolCell = this.createToolCell();
				css(toolCell, { "min-width": widthRate(index) });
				this.domNode.appendChild(toolCell);
				this.addColCellHolderHandler(toolCell);
			} else if (index >= cellsNumber) existCells[index].remove();
			else css(existCells[index], { "min-width": widthRate(index) });
			this.updateLastHolder();
		}
		updateLastHolder() {
			const { fullWidth } = getTableOptions(this.quill.scroll);
			const cells = this.colToolCells();
			cells.forEach((cell, index) => {
				const isLast = index === cells.length - 1;
				const holder = cell.querySelector(".qlbt-col-tool-cell-holder");
				if (holder) holder.style.display = isLast && fullWidth ? "none" : "";
			});
		}
		destroy() {
			this.domNode.remove();
			return null;
		}
		addColCellHolderHandler(cell) {
			const tableContainer = quill.default.find(this.table);
			const $holder = cell.querySelector(".qlbt-col-tool-cell-holder");
			let dragging = false;
			let x0 = 0;
			let x = 0;
			let delta = 0;
			let width0 = 0;
			let nextWidth0 = null;
			let tableRect = {};
			let cellRect = {};
			let $helpLine = null;
			const handleDrag = (e) => {
				e.preventDefault();
				if (dragging) {
					x = e.clientX;
					if (width0 + x - x0 >= 50) delta = Math.round(x - x0);
					else delta = 50 - width0;
					if (nextWidth0 !== null && nextWidth0 - delta < 50) delta = nextWidth0 - 50;
					css($helpLine, { "left": `${cellRect.left + cellRect.width - 1 + delta}px` });
				}
			};
			const handleMouseup = (e) => {
				e.preventDefault();
				document.removeEventListener("mousemove", handleDrag, false);
				document.removeEventListener("mouseup", handleMouseup, false);
				if ($helpLine) $helpLine.remove();
				$helpLine = null;
				tableRect = {};
				cellRect = {};
				if (dragging) {
					const colIndex = Array.from(this.domNode.querySelectorAll(".qlbt-col-tool-cell")).indexOf(cell);
					const colBlot = tableContainer.colGroup().children.at(colIndex);
					const nextColBlot = colBlot ? colBlot.next : null;
					const nextCell = nextColBlot ? nextColBlot.domNode : null;
					const nextCellWidth = nextCell ? nextCell.clientWidth : 0;
					if (!getTableOptions(this.quill.scroll).fullWidth) this.pinColumnsToPixels(tableContainer);
					if (colBlot) {
						colBlot.format("width", width0 + delta);
						css(cell, { "min-width": `${width0 + delta}px` });
					}
					if (nextColBlot) {
						nextColBlot.format("width", nextCellWidth - delta);
						css(nextCell, { "min-width": `${nextCellWidth - delta}px` });
					}
				}
				x0 = 0;
				x = 0;
				delta = 0;
				width0 = 0;
				nextWidth0 = null;
				dragging = false;
				$holder.classList.remove("dragging");
				tableContainer.updateTableWidth();
				if (!getTableOptions(this.quill.scroll).fullWidth) tableContainer.applyFixedTableWidth();
				const tableSelection = this.quill.getModule("better-table-plus").tableSelection;
				tableSelection && tableSelection.clearSelection();
				this.updateToolCells();
			};
			const handleMousedown = (e) => {
				e.preventDefault();
				document.addEventListener("mousemove", handleDrag, false);
				document.addEventListener("mouseup", handleMouseup, false);
				tableRect = this.table.getBoundingClientRect();
				cellRect = cell.getBoundingClientRect();
				$helpLine = document.createElement("div");
				css($helpLine, {
					position: "fixed",
					top: `${cellRect.top}px`,
					left: `${cellRect.left + cellRect.width - 1}px`,
					zIndex: "100",
					height: `${tableRect.height + 12 + 4}px`,
					width: "1px",
					backgroundColor: PRIMARY_COLOR$1
				});
				document.body.appendChild($helpLine);
				dragging = true;
				x0 = e.clientX;
				width0 = Math.round(cellRect.width);
				const existCells = Array.from(this.domNode.querySelectorAll(".qlbt-col-tool-cell"));
				const colBlot = tableContainer.colGroup().children.at(existCells.indexOf(cell));
				nextWidth0 = colBlot && colBlot.next ? colBlot.next.domNode.clientWidth : null;
				$holder.classList.add("dragging");
			};
			if ($holder !== null) $holder.addEventListener("mousedown", handleMousedown, false);
		}
		pinColumnsToPixels(tableContainer) {
			const cols = [];
			const widths = [];
			let allPixels = true;
			tableContainer.colGroup().children.forEach((col) => {
				const width = col.domNode.getAttribute("width") || "";
				if (/%$/.test(width) || !(parseFloat(width) > 0)) allPixels = false;
				cols.push(col);
				widths.push(col.domNode.clientWidth);
			});
			if (allPixels) return;
			cols.forEach((col, index) => col.format("width", widths[index]));
		}
		colToolCells() {
			return Array.from(this.domNode.querySelectorAll(".qlbt-col-tool-cell"));
		}
	};
	function computeCellsNumber(CellsInFirstRow) {
		return CellsInFirstRow.reduce((sum, cell) => {
			const cellColspan = cell.formats().colspan;
			sum = sum + parseInt(cellColspan, 10);
			return sum;
		}, 0);
	}
	// src/modules/table-selection.js
	var PRIMARY_COLOR = "#0589f3";
	var LINE_POSITIONS = [
		"left",
		"right",
		"top",
		"bottom"
	];
	var ERROR_LIMIT = 2;
	var TableSelection = class {
		constructor(table, quill, options) {
			if (!table) return null;
			this.table = table;
			this.quill = quill;
			this.options = options;
			this.boundary = {};
			this.selectedTds = [];
			this.dragging = false;
			this.selectingHandler = this.mouseDownHandler.bind(this);
			this.clearSelectionHandler = this.clearSelection.bind(this);
			this.helpLinesInitial();
			this.quill.root.addEventListener("mousedown", this.selectingHandler, false);
			this.quill.on("text-change", this.clearSelectionHandler);
		}
		helpLinesInitial() {
			let parent = this.quill.root.parentNode;
			LINE_POSITIONS.forEach((direction) => {
				this[direction] = document.createElement("div");
				this[direction].classList.add("qlbt-selection-line");
				this[direction].classList.add("qlbt-selection-line-" + direction);
				css(this[direction], {
					position: "absolute",
					display: "none",
					"background-color": PRIMARY_COLOR
				});
				parent.appendChild(this[direction]);
			});
		}
		mouseDownHandler(e) {
			if (e.button !== 0 || !e.target.closest(".quill-better-table")) return;
			const startTd = e.target.closest("td[data-row]");
			if (!startTd || !this.table.contains(startTd)) return;
			this.stopDragging();
			this.dragCellRects = this.measureCells();
			const startTdRect = this.findCellRect(startTd);
			this.dragging = true;
			this.dragStartTd = startTd;
			this.dragStartRect = startTdRect;
			this.dragLastEndTd = startTd;
			this.dragPendingEndTd = null;
			this.dragFrame = null;
			this.boundary = computeBoundaryFromRects(startTdRect, startTdRect);
			this.correctBoundary(this.dragCellRects);
			this.selectedTds = this.computeSelectedTds(this.dragCellRects);
			this.repositionHelpLines();
			this.dragMoveHandler = this.dragMove.bind(this);
			this.dragEndHandler = this.dragEnd.bind(this);
			this.dragScrollHandler = this.dragScroll.bind(this);
			document.addEventListener("mousemove", this.dragMoveHandler, false);
			document.addEventListener("mouseup", this.dragEndHandler, false);
			document.addEventListener("scroll", this.dragScrollHandler, true);
		}
		dragMove(e) {
			if (!this.dragging) return;
			const endTd = e.target && e.target.closest && e.target.closest("td[data-row]");
			if (!endTd || !this.table.contains(endTd)) return;
			if (endTd === this.dragLastEndTd && this.dragPendingEndTd === null) return;
			this.dragPendingEndTd = endTd;
			if (this.dragFrame === null) this.dragFrame = requestAnimationFrame(() => {
				this.dragFrame = null;
				this.flushDragUpdate();
			});
		}
		flushDragUpdate() {
			const endTd = this.dragPendingEndTd;
			this.dragPendingEndTd = null;
			if (!endTd || endTd === this.dragLastEndTd) return;
			this.dragLastEndTd = endTd;
			if (!this.dragCellRects) {
				this.dragCellRects = this.measureCells();
				this.dragStartRect = this.findCellRect(this.dragStartTd);
			}
			const endTdRect = this.findCellRect(endTd);
			this.boundary = computeBoundaryFromRects(this.dragStartRect, endTdRect);
			this.correctBoundary(this.dragCellRects);
			this.selectedTds = this.computeSelectedTds(this.dragCellRects);
			this.repositionHelpLines();
			if (this.dragStartTd !== endTd) this.quill.blur();
		}
		dragEnd() {
			if (this.dragFrame !== null) {
				cancelAnimationFrame(this.dragFrame);
				this.dragFrame = null;
				this.flushDragUpdate();
			}
			this.stopDragging();
		}
		dragScroll() {
			this.dragCellRects = null;
		}
		stopDragging() {
			if (this.dragFrame != null) cancelAnimationFrame(this.dragFrame);
			if (this.dragMoveHandler) {
				document.removeEventListener("mousemove", this.dragMoveHandler, false);
				document.removeEventListener("mouseup", this.dragEndHandler, false);
				document.removeEventListener("scroll", this.dragScrollHandler, true);
			}
			this.dragMoveHandler = null;
			this.dragEndHandler = null;
			this.dragScrollHandler = null;
			this.dragFrame = null;
			this.dragPendingEndTd = null;
			this.dragLastEndTd = null;
			this.dragStartTd = null;
			this.dragStartRect = null;
			this.dragCellRects = null;
			this.dragging = false;
		}
		measureCells() {
			const container = this.quill.root.parentNode;
			const containerRect = container.getBoundingClientRect();
			return quill.default.find(this.table).descendants(TableCell).map((tableCell) => ({
				cell: tableCell,
				rect: getRelativeRect(tableCell.domNode.getBoundingClientRect(), container, containerRect)
			}));
		}
		findCellRect(td) {
			const cached = this.dragCellRects && this.dragCellRects.find((item) => item.cell.domNode === td);
			if (cached) return cached.rect;
			return getRelativeRect(td.getBoundingClientRect(), this.quill.root.parentNode);
		}
		correctBoundary(cellRects = this.measureCells()) {
			cellRects.forEach(({ rect }) => {
				let { x, y, width, height } = rect;
				if ((x + ERROR_LIMIT >= this.boundary.x && x + ERROR_LIMIT <= this.boundary.x1 || x - ERROR_LIMIT + width >= this.boundary.x && x - ERROR_LIMIT + width <= this.boundary.x1) && (y + ERROR_LIMIT >= this.boundary.y && y + ERROR_LIMIT <= this.boundary.y1 || y - ERROR_LIMIT + height >= this.boundary.y && y - ERROR_LIMIT + height <= this.boundary.y1)) this.boundary = computeBoundaryFromRects(this.boundary, {
					x,
					y,
					width,
					height
				});
			});
		}
		computeSelectedTds(cellRects = this.measureCells()) {
			return cellRects.reduce((selectedCells, { cell, rect }) => {
				let { x, y, width, height } = rect;
				if (x + ERROR_LIMIT >= this.boundary.x && x - ERROR_LIMIT + width <= this.boundary.x1 && y + ERROR_LIMIT >= this.boundary.y && y - ERROR_LIMIT + height <= this.boundary.y1) selectedCells.push(cell);
				return selectedCells;
			}, []);
		}
		repositionHelpLines() {
			const tableViewScrollLeft = this.table.parentNode.scrollLeft;
			css(this.left, {
				display: "block",
				left: `${this.boundary.x - tableViewScrollLeft - 1}px`,
				top: `${this.boundary.y}px`,
				height: `${this.boundary.height + 1}px`,
				width: "1px"
			});
			css(this.right, {
				display: "block",
				left: `${this.boundary.x1 - tableViewScrollLeft}px`,
				top: `${this.boundary.y}px`,
				height: `${this.boundary.height + 1}px`,
				width: "1px"
			});
			css(this.top, {
				display: "block",
				left: `${this.boundary.x - 1 - tableViewScrollLeft}px`,
				top: `${this.boundary.y}px`,
				width: `${this.boundary.width + 1}px`,
				height: "1px"
			});
			css(this.bottom, {
				display: "block",
				left: `${this.boundary.x - 1 - tableViewScrollLeft}px`,
				top: `${this.boundary.y1 + 1}px`,
				width: `${this.boundary.width + 1}px`,
				height: "1px"
			});
			clipToScrollArea(LINE_POSITIONS.map((direction) => this[direction]), this.quill.root);
			this.helpLinesShown = true;
		}
		refreshHelpLinesPosition() {
			const startRect = getRelativeRect(this.selectedTds[0].domNode.getBoundingClientRect(), this.quill.root.parentNode);
			const endRect = getRelativeRect(this.selectedTds[this.selectedTds.length - 1].domNode.getBoundingClientRect(), this.quill.root.parentNode);
			this.boundary = computeBoundaryFromRects(startRect, endRect);
			this.repositionHelpLines();
		}
		destroy() {
			this.stopDragging();
			LINE_POSITIONS.forEach((direction) => {
				this[direction].remove();
				this[direction] = null;
			});
			this.quill.root.removeEventListener("mousedown", this.selectingHandler, false);
			this.quill.off("text-change", this.clearSelectionHandler);
			return null;
		}
		setSelection(startRect, endRect) {
			this.boundary = computeBoundaryFromRects(getRelativeRect(startRect, this.quill.root.parentNode), getRelativeRect(endRect, this.quill.root.parentNode));
			const cellRects = this.measureCells();
			this.correctBoundary(cellRects);
			this.selectedTds = this.computeSelectedTds(cellRects);
			this.repositionHelpLines();
		}
		clearSelection() {
			if (!this.helpLinesShown && this.selectedTds.length === 0) return;
			this.helpLinesShown = false;
			this.boundary = {};
			this.selectedTds = [];
			LINE_POSITIONS.forEach((direction) => {
				this[direction] && css(this[direction], { display: "none" });
			});
		}
	};
	function computeBoundaryFromRects(startRect, endRect) {
		let x = Math.min(startRect.x, endRect.x, startRect.x + startRect.width - 1, endRect.x + endRect.width - 1);
		let x1 = Math.max(startRect.x, endRect.x, startRect.x + startRect.width - 1, endRect.x + endRect.width - 1);
		let y = Math.min(startRect.y, endRect.y, startRect.y + startRect.height - 1, endRect.y + endRect.height - 1);
		let y1 = Math.max(startRect.y, endRect.y, startRect.y + startRect.height - 1, endRect.y + endRect.height - 1);
		return {
			x,
			x1,
			y,
			y1,
			width: x1 - x,
			height: y1 - y
		};
	}
	// src/assets/icons/icon_operation_1.svg?raw
	var icon_operation_1_default = "<?xml version=\"1.0\" standalone=\"no\"?><!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\"><svg class=\"icon\" width=\"20px\" height=\"20px\" viewBox=\"0 0 1024 1024\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#595959\" d=\"M73.142857 336.64h526.628572v43.885714H73.142857zM73.142857 643.657143h526.628572v43.885714H73.142857zM336.457143 117.028571h43.885714v789.942858h-43.885714zM204.8 73.142857h614.4a131.657143 131.657143 0 0 1 131.657143 131.657143v614.4a131.657143 131.657143 0 0 1-131.657143 131.657143H204.8A131.657143 131.657143 0 0 1 73.142857 819.2V204.8A131.84 131.84 0 0 1 204.8 73.142857z m0 43.885714a87.771429 87.771429 0 0 0-87.771429 87.771429v614.4a87.771429 87.771429 0 0 0 87.771429 87.771429h614.4a87.771429 87.771429 0 0 0 87.771429-87.771429V204.8a87.771429 87.771429 0 0 0-87.771429-87.771429zM819.2 73.142857h-219.428571v877.714286h219.428571a131.657143 131.657143 0 0 0 131.657143-131.657143V204.8A131.84 131.84 0 0 0 819.2 73.142857z m44.068571 460.982857h-65.828571v65.828572H753.371429v-65.828572h-65.828572V490.057143h65.828572v-65.828572h44.068571v65.828572h65.828571z\" /></svg>";
	// src/assets/icons/icon_operation_2.svg?raw
	var icon_operation_2_default = "<?xml version=\"1.0\" standalone=\"no\"?><!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\"><svg class=\"icon\" width=\"20px\" height=\"20.00px\" viewBox=\"0 0 1024 1024\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#595959\" d=\"M380.342857 336.457143h526.811429v43.885714H380.342857z m0 307.2h526.811429v43.885714H380.342857zM643.657143 117.028571h43.885714v789.942858h-43.885714zM204.8 73.142857h614.582857A131.474286 131.474286 0 0 1 950.857143 204.8v614.4a131.657143 131.657143 0 0 1-131.657143 131.657143H204.8A131.657143 131.657143 0 0 1 73.142857 819.2V204.8A131.657143 131.657143 0 0 1 204.8 73.142857z m0 43.885714a87.588571 87.588571 0 0 0-87.588571 87.771429v614.4a87.588571 87.588571 0 0 0 87.588571 87.771429h614.582857a87.771429 87.771429 0 0 0 87.771429-87.771429V204.8a87.771429 87.771429 0 0 0-87.771429-87.771429zM204.8 73.142857A131.657143 131.657143 0 0 0 73.142857 204.8v614.4a131.657143 131.657143 0 0 0 131.657143 131.657143h219.428571V73.142857z m131.84 460.8h-65.828571v65.828572h-43.885715v-65.828572h-65.828571v-43.885714h65.828571v-65.828572h43.885715v65.828572h65.828571z\" /></svg>";
	// src/assets/icons/icon_operation_3.svg?raw
	var icon_operation_3_default = "<?xml version=\"1.0\" standalone=\"no\"?><!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\"><svg class=\"icon\" width=\"20px\" height=\"20.00px\" viewBox=\"0 0 1024 1024\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#595959\" d=\"M73.142857 599.771429h877.714286v43.885714H73.142857zM336.457143 380.342857h43.885714v526.628572h-43.885714z m307.2 0h43.885714v526.628572h-43.885714zM204.8 73.142857h614.4a131.657143 131.657143 0 0 1 131.657143 131.657143v614.4a131.657143 131.657143 0 0 1-131.657143 131.657143H204.8A131.657143 131.657143 0 0 1 73.142857 819.2V204.8A131.657143 131.657143 0 0 1 204.8 73.142857z m0 43.885714a87.771429 87.771429 0 0 0-87.771429 87.771429v614.4a87.588571 87.588571 0 0 0 87.771429 87.771429h614.4a87.588571 87.588571 0 0 0 87.771429-87.771429V204.8a87.771429 87.771429 0 0 0-87.771429-87.771429zM819.2 73.142857H204.8A131.657143 131.657143 0 0 0 73.142857 204.8v219.428571h877.714286v-219.428571A131.657143 131.657143 0 0 0 819.2 73.142857z m-219.428571 197.485714h-65.828572v65.828572h-43.885714v-65.828572h-65.828572v-43.885714h65.828572V160.914286h43.885714v65.828571h65.828572z\" /></svg>";
	// src/assets/icons/icon_operation_4.svg?raw
	var icon_operation_4_default = "<?xml version=\"1.0\" standalone=\"no\"?><!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\"><svg class=\"icon\" width=\"20px\" height=\"20.00px\" viewBox=\"0 0 1024 1024\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#595959\" d=\"M204.8 73.142857h614.4a131.657143 131.657143 0 0 1 131.657143 131.657143v614.4a131.657143 131.657143 0 0 1-131.657143 131.657143H204.8A131.657143 131.657143 0 0 1 73.142857 819.2V204.8A131.84 131.84 0 0 1 204.8 73.142857z m0 43.885714a87.771429 87.771429 0 0 0-87.771429 87.771429v614.4a87.771429 87.771429 0 0 0 87.771429 87.771429h614.4a87.771429 87.771429 0 0 0 87.771429-87.771429V204.8a87.771429 87.771429 0 0 0-87.771429-87.771429zM73.142857 336.457143h877.714286v44.068571H73.142857zM336.64 117.028571h43.885714v526.628572h-43.885714z m307.017143 0h44.068571v526.628572H643.657143zM73.142857 599.771429v219.428571a131.657143 131.657143 0 0 0 131.657143 131.657143h614.4a131.657143 131.657143 0 0 0 131.657143-131.657143v-219.428571z m526.628572 197.485714h-65.645715v65.828571H490.057143v-65.828571h-65.828572v-43.885714h65.828572v-65.828572h44.068571v65.828572h65.645715z\" /></svg>";
	// src/assets/icons/icon_operation_5.svg?raw
	var icon_operation_5_default = "<?xml version=\"1.0\" standalone=\"no\"?><!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\"><svg class=\"icon\" width=\"20px\" height=\"20.00px\" viewBox=\"0 0 1024 1024\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#595959\" d=\"M925.99596 99.038384c-25.470707-25.6-60.121212-39.822222-96.323233-39.822222H194.19798c-36.072727 0-70.723232 14.351515-96.323233 39.822222-25.6 25.6-39.822222 60.121212-39.822222 96.323232v635.474748c0 36.072727 14.351515 70.723232 39.822222 96.323232C123.474747 952.759596 158.125253 967.111111 194.19798 967.111111h635.474747c36.072727 0 70.723232-14.351515 96.323233-39.951515 25.6-25.6 39.951515-60.121212 39.951515-96.323232V195.361616c0-36.072727-14.351515-70.723232-39.951515-96.323232z m-277.850505 5.559596v226.909091H375.725253V104.59798h272.420202zM103.434343 195.361616c0-24.048485 9.567677-47.191919 26.634344-64.129293 17.066667-17.066667 40.080808-26.634343 64.129293-26.634343h136.145454v226.909091H103.434343V195.361616z m90.763637 726.367677c-24.048485 0-47.191919-9.567677-64.129293-26.634344-17.066667-17.066667-26.634343-40.080808-26.634344-64.129292V649.309091h226.909091v272.420202H194.19798z m181.527273 0V649.309091h272.290909v272.420202H375.725253z m544.711111-90.892929c0 24.048485-9.567677 47.191919-26.634344 64.129293-17.066667 17.066667-40.080808 26.634343-64.129293 26.634343H693.527273V649.309091h226.909091v181.527273zM693.527273 331.507071V104.59798h136.145454c24.048485 0 47.191919 9.567677 64.129293 26.634343 17.066667 17.066667 26.634343 40.080808 26.634344 64.129293v136.145455H693.527273z\" /></svg>";
	// src/assets/icons/icon_operation_6.svg?raw
	var icon_operation_6_default = "<?xml version=\"1.0\" standalone=\"no\"?><!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\"><svg class=\"icon\" width=\"20px\" height=\"20.00px\" viewBox=\"0 0 1024 1024\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#595959\" d=\"M336.457143 73.142857h43.885714v877.714286h-43.885714z m307.382857 0h43.702857v877.714286h-43.702857z m-438.857143 0h614.4A131.657143 131.657143 0 0 1 950.857143 204.8v614.4a131.474286 131.474286 0 0 1-131.474286 131.657143h-614.4A131.657143 131.657143 0 0 1 73.142857 819.2V204.8A131.84 131.84 0 0 1 204.982857 73.142857z m0 43.885714a87.588571 87.588571 0 0 0-87.771428 87.771429v614.4a87.588571 87.588571 0 0 0 87.771428 87.771429h614.4a87.771429 87.771429 0 0 0 87.771429-87.771429V204.8a87.771429 87.771429 0 0 0-87.771429-87.771429zM73.142857 336.457143h877.714286v307.2H73.142857z m292.571429 43.885714v219.428572h292.571428v-219.428572z\" /></svg>";
	// src/assets/icons/icon_operation_7.svg?raw
	var icon_operation_7_default = "<?xml version=\"1.0\" standalone=\"no\"?><!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\"><svg class=\"icon\" width=\"20px\" height=\"20.00px\" viewBox=\"0 0 1024 1024\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#595959\" d=\"M925.996 99.038c-25.47-25.6-60.121-39.822-96.323-39.822H194.198c-75.12 0.13-136.016 61.026-136.145 136.146v635.345c0 36.073 14.351 70.723 39.822 96.323 25.6 25.73 60.25 40.081 96.323 40.081h635.475c36.072 0 70.723-14.351 96.323-39.951 25.6-25.6 39.951-60.122 39.951-96.324V195.362c0-36.073-14.351-70.724-39.951-96.324z m-365.77 494.287L512 545.228l-48.226 48.097-32.194-31.935 48.355-48.226-48.226-48.097 32.194-32.194L512 480.97l48.097-48.097 32.194 32.194-48.097 48.097 48.226 48.226-32.194 31.935zM103.434 195.362c0-24.049 9.568-47.192 26.635-64.13 17.066-17.066 40.08-26.634 64.129-26.634h136.145v226.91H103.434V195.361z m0 181.656h226.91V649.31h-226.91V377.02z m90.764 544.84c-24.049 0-47.192-9.567-64.13-26.634-17.066-17.066-26.634-40.08-26.634-64.258V694.69h226.91v227.168H194.197z m726.238-90.763c0 24.048-9.438 47.192-26.505 64.259-17.066 17.066-40.21 26.634-64.258 26.505H693.527V694.69h226.91v136.404z m0-181.786H693.527V377.02h226.91v272.29zM693.527 331.507V104.598h136.146c24.048 0 47.192 9.438 64.258 26.505 17.067 17.067 26.635 40.21 26.505 64.259v136.145H693.527z\" /></svg>";
	// src/assets/icons/icon_operation_8.svg?raw
	var icon_operation_8_default = "<?xml version=\"1.0\" standalone=\"no\"?><!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\"><svg class=\"icon\" width=\"20px\" height=\"20.00px\" viewBox=\"0 0 1024 1024\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#595959\" d=\"M925.99596 99.038384c-25.470707-25.6-60.121212-39.822222-96.323233-39.822222H194.19798c-36.072727 0-70.723232 14.351515-96.323233 39.822222-25.6 25.6-39.822222 60.121212-39.822222 96.323232v635.474748c0 36.072727 14.351515 70.723232 39.822222 96.323232C123.474747 952.759596 158.125253 967.111111 194.19798 967.111111h635.474747c36.072727 0 70.723232-14.351515 96.323233-39.951515 25.6-25.6 39.951515-60.121212 39.951515-96.323232V195.361616c0-36.072727-14.351515-70.723232-39.951515-96.323232z m-550.270707 5.559596h272.290909v227.167677H375.725253V104.59798z m56.242424 360.468687l31.935353-32.19394 48.09697 48.226263 48.09697-48.226263 32.193939 32.19394-48.09697 48.096969 48.226263 48.226263-32.193939 31.935354-48.226263-48.09697-48.226263 48.09697-31.935353-31.935354 48.226262-48.226263-48.096969-48.096969zM103.434343 195.361616c0-24.048485 9.567677-47.191919 26.634344-64.129293 17.066667-17.066667 40.080808-26.634343 64.129293-26.634343h136.145454v227.167677H103.434343V195.361616z m817.002021 635.733333c0 24.048485-9.567677 47.191919-26.634344 64.258586-17.066667 17.066667-40.080808 26.634343-64.129293 26.634344H194.19798c-24.048485 0-47.191919-9.567677-64.258586-26.634344C112.872727 878.157576 103.434343 855.014141 103.434343 830.836364V694.690909h226.909091v226.909091h45.381819V694.690909h272.290909v226.909091h45.381818V694.690909h226.909091v136.40404z m0-499.329292H693.527273V104.59798h136.145454c24.048485 0 47.191919 9.567677 64.129293 26.634343 17.066667 17.066667 26.634343 40.080808 26.634344 64.129293v136.404041z\" /></svg>";
	// src/assets/icons/icon_operation_9.svg?raw
	var icon_operation_9_default = "<?xml version=\"1.0\" standalone=\"no\"?><!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\"><svg class=\"icon\" width=\"20px\" height=\"20.00px\" viewBox=\"0 0 1024 1024\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"#595959\" d=\"M764.42168889 830.5152c0 30.23530667-24.61013333 54.84430222-54.84316444 54.84430222H314.42147555c-30.23416889 0-54.84316445-24.61013333-54.84316444-54.84430222V248.32796445h504.84337778v582.18723555zM369.26577778 149.89084445c0-6.32832 4.92202667-11.25034667 11.25034667-11.25034667H644.18702222c6.32832 0 11.25034667 4.92202667 11.25034667 11.25034667v33.04675555H369.26577778V149.89084445z m559.68768 33.04675555H720.82773333V149.89084445c0-42.1888-34.45191111-76.64071111-76.64071111-76.64071112H380.51612445c-42.1888 0-76.64071111 34.45191111-76.64071112 76.64071112v33.04675555h-208.82773333c-18.28181333 0-33.04789333 14.76608-33.04789333 33.04675555s14.76608 33.04675555 33.04675555 33.04675556h98.43825778v581.48408889c0 66.79779555 54.14001778 120.93781333 120.93667555 120.93781333h395.1570489c66.79665778 0 120.93667555-54.14001778 120.93667555-120.93781333V248.32796445h98.43825778c18.28067555 0 33.04675555-14.76494222 33.04675555-33.04675556s-14.76608-32.34360889-33.04675555-32.34360889zM512 786.21923555c18.28181333 0 33.04675555-14.76608 33.04675555-33.04789333v-351.56195555c0-18.28181333-14.76494222-33.04675555-33.04675555-33.04675556s-33.04675555 14.76494222-33.04675555 33.04675556v351.56195555c0 18.28181333 14.76494222 33.04789333 33.04675555 33.04789333m-153.98456889 0c18.28181333 0 33.04675555-14.76608 33.04675556-33.04789333v-351.56195555c0-18.28181333-14.76494222-33.04675555-33.04675556-33.04675556s-33.04675555 14.76494222-33.04675556 33.04675556v351.56195555c0.70314667 18.28181333 15.46922667 33.04789333 33.04675556 33.04789333m307.96913778 0c18.28067555 0 33.04675555-14.76608 33.04675556-33.04789333v-351.56195555c0-18.28181333-14.76608-33.04675555-33.04675556-33.04675556s-33.04675555 14.76494222-33.04675556 33.04675556v351.56195555c0 18.28181333 14.76494222 33.04789333 33.04675556 33.04789333\" /></svg>";
	// src/utils/table-util.js
	function getColToolCellIndexByBoundary(cells, boundary, conditionFn, container) {
		const containerRect = container.getBoundingClientRect();
		return cells.reduce((findIndex, cell, index) => {
			if (conditionFn(getRelativeRect(cell.getBoundingClientRect(), container, containerRect), boundary)) findIndex = index;
			return findIndex;
		}, false);
	}
	function getColToolCellIndexesByBoundary(cells, boundary, conditionFn, container) {
		const containerRect = container.getBoundingClientRect();
		return cells.reduce((findIndexes, cell, index) => {
			if (conditionFn(getRelativeRect(cell.getBoundingClientRect(), container, containerRect), boundary)) findIndexes.push(index);
			return findIndexes;
		}, []);
	}
	// src/modules/table-operation-menu.js
	var MENU_MIN_HEIGHT = 150;
	var MENU_WIDTH = 200;
	var DEFAULT_CELL_COLORS = [
		"white",
		"red",
		"yellow",
		"blue"
	];
	var DEFAULT_COLOR_SUBTITLE = "Background Colors";
	var MENU_ITEMS_DEFAULT = {
		insertColumnRight: {
			text: "Insert column right",
			iconSrc: icon_operation_1_default,
			handler() {
				const tableContainer = quill.default.find(this.table);
				let colIndex = getColToolCellIndexByBoundary(this.columnToolCells, this.boundary, (cellRect, boundary) => {
					return Math.abs(cellRect.x + cellRect.width - boundary.x1) <= 5;
				}, this.quill.root.parentNode);
				const newColumn = tableContainer.insertColumn(this.boundary, colIndex, true, this.quill.root.parentNode);
				this.tableColumnTool.updateToolCells();
				this.quill.update(quill.default.sources.USER);
				this.quill.setSelection(this.quill.getIndex(newColumn[0]), 0, quill.default.sources.SILENT);
				this.tableSelection.setSelection(newColumn[0].domNode.getBoundingClientRect(), newColumn[0].domNode.getBoundingClientRect());
			}
		},
		insertColumnLeft: {
			text: "Insert column left",
			iconSrc: icon_operation_2_default,
			handler() {
				const tableContainer = quill.default.find(this.table);
				let colIndex = getColToolCellIndexByBoundary(this.columnToolCells, this.boundary, (cellRect, boundary) => {
					return Math.abs(cellRect.x - boundary.x) <= 5;
				}, this.quill.root.parentNode);
				const newColumn = tableContainer.insertColumn(this.boundary, colIndex, false, this.quill.root.parentNode);
				this.tableColumnTool.updateToolCells();
				this.quill.update(quill.default.sources.USER);
				this.quill.setSelection(this.quill.getIndex(newColumn[0]), 0, quill.default.sources.SILENT);
				this.tableSelection.setSelection(newColumn[0].domNode.getBoundingClientRect(), newColumn[0].domNode.getBoundingClientRect());
			}
		},
		insertRowUp: {
			text: "Insert row up",
			iconSrc: icon_operation_3_default,
			handler() {
				const affectedCells = quill.default.find(this.table).insertRow(this.boundary, false, this.quill.root.parentNode);
				this.quill.update(quill.default.sources.USER);
				this.quill.setSelection(this.quill.getIndex(affectedCells[0]), 0, quill.default.sources.SILENT);
				this.tableSelection.setSelection(affectedCells[0].domNode.getBoundingClientRect(), affectedCells[0].domNode.getBoundingClientRect());
			}
		},
		insertRowDown: {
			text: "Insert row down",
			iconSrc: icon_operation_4_default,
			handler() {
				const affectedCells = quill.default.find(this.table).insertRow(this.boundary, true, this.quill.root.parentNode);
				this.quill.update(quill.default.sources.USER);
				this.quill.setSelection(this.quill.getIndex(affectedCells[0]), 0, quill.default.sources.SILENT);
				this.tableSelection.setSelection(affectedCells[0].domNode.getBoundingClientRect(), affectedCells[0].domNode.getBoundingClientRect());
			}
		},
		mergeCells: {
			text: "Merge selected cells",
			iconSrc: icon_operation_5_default,
			handler() {
				this.quill.getModule("better-table-plus").mergeSelectedCells();
			}
		},
		unmergeCells: {
			text: "Unmerge cells",
			iconSrc: icon_operation_6_default,
			handler() {
				this.quill.getModule("better-table-plus").unmergeSelectedCells();
			}
		},
		deleteColumn: {
			text: "Delete selected columns",
			iconSrc: icon_operation_7_default,
			handler() {
				const tableContainer = quill.default.find(this.table);
				let colIndexes = getColToolCellIndexesByBoundary(this.columnToolCells, this.boundary, (cellRect, boundary) => {
					return cellRect.x + 5 > boundary.x && cellRect.x + cellRect.width - 5 < boundary.x1;
				}, this.quill.root.parentNode);
				if (!tableContainer.deleteColumns(this.boundary, colIndexes, this.quill.root.parentNode)) {
					this.tableColumnTool.updateToolCells();
					this.quill.update(quill.default.sources.USER);
					this.tableSelection.clearSelection();
				}
			}
		},
		deleteRow: {
			text: "Delete selected rows",
			iconSrc: icon_operation_8_default,
			handler() {
				quill.default.find(this.table).deleteRow(this.boundary, this.quill.root.parentNode);
				this.quill.update(quill.default.sources.USER);
				this.tableSelection.clearSelection();
			}
		},
		deleteTable: {
			text: "Delete table",
			iconSrc: icon_operation_9_default,
			handler() {
				const betterTableModule = this.quill.getModule("better-table-plus");
				const tableContainer = quill.default.find(this.table);
				betterTableModule.hideTableTools();
				tableContainer.remove();
				this.quill.update(quill.default.sources.USER);
			}
		}
	};
	var TableOperationMenu = class {
		constructor(params, quill, options) {
			const betterTableModule = quill.getModule("better-table-plus");
			this.tableSelection = betterTableModule.tableSelection;
			this.table = params.table;
			this.quill = quill;
			this.options = options;
			this.menuItems = Object.assign({}, MENU_ITEMS_DEFAULT, options.items);
			this.tableColumnTool = betterTableModule.columnTool;
			this.boundary = this.tableSelection.boundary;
			this.selectedTds = this.tableSelection.selectedTds;
			this.destroyHandler = this.destroy.bind(this);
			this.columnToolCells = this.tableColumnTool.colToolCells();
			this.colorSubTitle = options.color && options.color.text ? options.color.text : DEFAULT_COLOR_SUBTITLE;
			this.cellColors = options.color && options.color.colors ? options.color.colors : DEFAULT_CELL_COLORS;
			this.menuInitial(params);
			this.mount();
			document.addEventListener("click", this.destroyHandler, false);
		}
		mount() {
			document.body.appendChild(this.domNode);
		}
		destroy() {
			this.domNode.remove();
			document.removeEventListener("click", this.destroyHandler, false);
			return null;
		}
		menuInitial({ table, left, top }) {
			this.domNode = document.createElement("div");
			this.domNode.classList.add("qlbt-operation-menu");
			css(this.domNode, {
				position: "absolute",
				left: `${left}px`,
				top: `${top}px`,
				"min-height": `${MENU_MIN_HEIGHT}px`,
				width: `${MENU_WIDTH}px`
			});
			for (let name in this.menuItems) if (this.menuItems[name]) {
				this.domNode.appendChild(this.menuItemCreator(Object.assign({}, MENU_ITEMS_DEFAULT[name], this.menuItems[name])));
				if (["insertRowDown", "unmergeCells"].indexOf(name) > -1) this.domNode.appendChild(dividingCreator());
			}
			if (this.options.color && this.options.color !== false) {
				this.domNode.appendChild(dividingCreator());
				this.domNode.appendChild(subTitleCreator(this.colorSubTitle));
				this.domNode.appendChild(this.colorsItemCreator(this.cellColors));
			}
			function dividingCreator() {
				const dividing = document.createElement("div");
				dividing.classList.add("qlbt-operation-menu-dividing");
				return dividing;
			}
			function subTitleCreator(title) {
				const subTitle = document.createElement("div");
				subTitle.classList.add("qlbt-operation-menu-subtitle");
				subTitle.innerText = title;
				return subTitle;
			}
		}
		colorsItemCreator(colors) {
			const self = this;
			const node = document.createElement("div");
			node.classList.add("qlbt-operation-color-picker");
			colors.forEach((color) => {
				let colorBox = colorBoxCreator(color);
				node.appendChild(colorBox);
			});
			function colorBoxCreator(color) {
				const box = document.createElement("div");
				box.classList.add("qlbt-operation-color-picker-item");
				box.setAttribute("data-color", color);
				box.style.backgroundColor = color;
				box.addEventListener("click", function() {
					const selectedTds = self.tableSelection.selectedTds;
					if (selectedTds && selectedTds.length > 0) selectedTds.forEach((tableCell) => {
						tableCell.format("cell-bg", color);
					});
				}, false);
				return box;
			}
			return node;
		}
		menuItemCreator({ text, iconSrc, handler }) {
			const node = document.createElement("div");
			node.classList.add("qlbt-operation-menu-item");
			const iconSpan = document.createElement("span");
			iconSpan.classList.add("qlbt-operation-menu-icon");
			iconSpan.innerHTML = iconSrc;
			const textSpan = document.createElement("span");
			textSpan.classList.add("qlbt-operation-menu-text");
			textSpan.innerText = text;
			node.appendChild(iconSpan);
			node.appendChild(textSpan);
			node.addEventListener("click", handler.bind(this), false);
			return node;
		}
	};
	// src/modules/table-toolbar-picker.js
	var TOOLBAR_FORMAT = "better-table-plus";
	var DEFAULTS = {
		maxRows: 8,
		maxColumns: 8
	};
	var ICON = "<svg viewBox=\"0 0 18 18\"><rect class=\"ql-stroke\" height=\"12\" width=\"12\" x=\"3\" y=\"3\"></rect><rect class=\"ql-fill\" height=\"2\" width=\"3\" x=\"5\" y=\"5\"></rect><rect class=\"ql-fill\" height=\"2\" width=\"4\" x=\"9\" y=\"5\"></rect><g class=\"ql-fill ql-transparent\"><rect height=\"2\" width=\"3\" x=\"5\" y=\"8\"></rect><rect height=\"2\" width=\"4\" x=\"9\" y=\"8\"></rect><rect height=\"2\" width=\"3\" x=\"5\" y=\"11\"></rect><rect height=\"2\" width=\"4\" x=\"9\" y=\"11\"></rect></g></svg>";
	function clampSize(value, fallback) {
		const n = Math.floor(Number(value));
		return n >= 1 && n <= 50 ? n : fallback;
	}
	var TableToolbarPicker = class {
		constructor(quill, tableModule, options) {
			this.quill = quill;
			this.tableModule = tableModule;
			const opts = options === true ? {} : options;
			this.maxRows = clampSize(opts.maxRows, DEFAULTS.maxRows);
			this.maxColumns = clampSize(opts.maxColumns, DEFAULTS.maxColumns);
			this.rows = 0;
			this.columns = 0;
			this.picker = null;
			this.button = null;
			const toolbar = quill.getModule("toolbar");
			if (!toolbar || !toolbar.container) return;
			this.toolbar = toolbar;
			const button = toolbar.container.querySelector(`button.ql-${TOOLBAR_FORMAT}`);
			if (!button) {
				console.warn(`toolbarPicker: no "${TOOLBAR_FORMAT}" button in the toolbar.`);
				return;
			}
			this.button = button;
			if (!button.innerHTML.trim()) button.innerHTML = ICON;
			button.setAttribute("aria-haspopup", "true");
			button.setAttribute("aria-expanded", "false");
			if (!button.hasAttribute("aria-label")) button.setAttribute("aria-label", "Insert table");
			this.toggle = this.toggle.bind(this);
			this.handleDocumentMouseDown = this.handleDocumentMouseDown.bind(this);
			this.handleKeyDown = this.handleKeyDown.bind(this);
			toolbar.addHandler(TOOLBAR_FORMAT, this.toggle);
			if (!toolbar.controls.some(([, input]) => input === button)) toolbar.attach(button);
		}
		toggle() {
			if (this.picker) this.close();
			else this.open();
		}
		open() {
			const host = this.button.parentNode;
			host.classList.add("qlbt-toolbar-picker-host");
			const picker = document.createElement("div");
			picker.className = "qlbt-toolbar-picker";
			picker.setAttribute("role", "grid");
			picker.setAttribute("aria-label", "Table size");
			const grid = document.createElement("div");
			grid.className = "qlbt-toolbar-picker-grid";
			grid.style.gridTemplateColumns = `repeat(${this.maxColumns}, 1fr)`;
			const fragment = document.createDocumentFragment();
			for (let r = 1; r <= this.maxRows; r++) for (let c = 1; c <= this.maxColumns; c++) {
				const cell = document.createElement("span");
				cell.className = "qlbt-toolbar-picker-cell";
				cell.dataset.row = r;
				cell.dataset.column = c;
				fragment.appendChild(cell);
			}
			grid.appendChild(fragment);
			const label = document.createElement("div");
			label.className = "qlbt-toolbar-picker-label";
			picker.appendChild(grid);
			picker.appendChild(label);
			picker.style.left = `${this.button.offsetLeft}px`;
			host.appendChild(picker);
			this.picker = picker;
			this.grid = grid;
			this.cells = Array.from(grid.children);
			this.label = label;
			this.rows = this.columns = 0;
			this.select(1, 1);
			picker.addEventListener("mousedown", (evt) => evt.preventDefault());
			grid.addEventListener("mouseover", (evt) => {
				const { row, column } = evt.target.dataset;
				if (row) this.select(Number(row), Number(column));
			});
			grid.addEventListener("click", (evt) => {
				const { row, column } = evt.target.dataset;
				if (row) this.insert(Number(row), Number(column));
			});
			document.addEventListener("mousedown", this.handleDocumentMouseDown, true);
			document.addEventListener("keydown", this.handleKeyDown, true);
			this.button.setAttribute("aria-expanded", "true");
			this.button.classList.add("qlbt-toolbar-picker-open");
		}
		close() {
			if (!this.picker) return;
			document.removeEventListener("mousedown", this.handleDocumentMouseDown, true);
			document.removeEventListener("keydown", this.handleKeyDown, true);
			this.picker.remove();
			this.picker = this.grid = this.cells = this.label = null;
			this.button.setAttribute("aria-expanded", "false");
			this.button.classList.remove("qlbt-toolbar-picker-open");
		}
		select(rows, columns) {
			rows = Math.min(Math.max(rows, 1), this.maxRows);
			columns = Math.min(Math.max(columns, 1), this.maxColumns);
			if (rows === this.rows && columns === this.columns) return;
			this.rows = rows;
			this.columns = columns;
			const { maxColumns } = this;
			this.cells.forEach((cell, i) => {
				const active = Math.floor(i / maxColumns) < rows && i % maxColumns < columns;
				cell.classList.toggle("qlbt-toolbar-picker-cell-active", active);
			});
			this.label.textContent = `${rows} \u00d7 ${columns}`;
		}
		insert(rows, columns) {
			this.close();
			this.tableModule.insertTable(rows, columns);
		}
		handleDocumentMouseDown(evt) {
			if (this.picker.contains(evt.target) || this.button.contains(evt.target)) return;
			this.close();
		}
		handleKeyDown(evt) {
			const moves = {
				ArrowUp: [-1, 0],
				ArrowDown: [1, 0],
				ArrowLeft: [0, -1],
				ArrowRight: [0, 1]
			};
			if (moves[evt.key]) {
				const [dr, dc] = moves[evt.key];
				this.select(this.rows + dr, this.columns + dc);
			} else if (evt.key === "Enter") this.insert(this.rows, this.columns);
			else if (evt.key === "Escape") this.close();
			else return;
			evt.preventDefault();
			evt.stopPropagation();
		}
		destroy() {
			this.close();
			if (this.toolbar) this.toolbar.addHandler(TOOLBAR_FORMAT, () => {});
		}
	};
	// src/utils/node-matchers.js
	function cellLineValue(attributes, value) {
		const list = cellListOf(attributes);
		return list ? Object.assign({}, value, { list }) : value;
	}
	var Delta$2 = quill.default.import("delta");
	function getCellPosition(node) {
		const row = node.parentNode;
		let rowIndex = row && typeof row.rowIndex === "number" ? row.rowIndex : -1;
		let cellIndex = typeof node.cellIndex === "number" ? node.cellIndex : -1;
		if (rowIndex < 0 && row && row.parentNode) rowIndex = Array.prototype.indexOf.call(row.parentNode.children, row);
		if (cellIndex < 0 && row) cellIndex = Array.prototype.indexOf.call(row.children, node);
		return {
			rowId: rowIndex + 1,
			cellId: cellIndex + 1
		};
	}
	function matchTableCell(node, delta, scroll) {
		const { rowId, cellId } = getCellPosition(node);
		const colspan = node.getAttribute("colspan") || false;
		const rowspan = node.getAttribute("rowspan") || false;
		const cellBg = node.getAttribute("data-cell-bg") || node.style.backgroundColor;
		if (delta.length() === 0) {
			delta = new Delta$2().insert("\n", { "table-cell-line": {
				row: rowId,
				cell: cellId,
				rowspan,
				colspan
			} });
			return delta;
		}
		delta = delta.reduce((newDelta, op) => {
			if (op.insert && typeof op.insert === "string") {
				const lines = [];
				let insertStr = op.insert;
				let start = 0;
				for (let i = 0; i < op.insert.length; i++) if (insertStr.charAt(i) === "\n") {
					if (i === 0) lines.push("\n");
					else {
						lines.push(insertStr.substring(start, i));
						lines.push("\n");
					}
					start = i + 1;
				}
				const tailStr = insertStr.substring(start);
				if (tailStr) lines.push(tailStr);
				lines.forEach((text) => {
					text === "\n" ? newDelta.insert("\n", op.attributes) : newDelta.insert(text, _omit(op.attributes, ["table", "table-cell-line"]));
				});
			} else newDelta.insert(op.insert, op.attributes);
			return newDelta;
		}, new Delta$2());
		return delta.reduce((newDelta, op) => {
			if (op.insert && typeof op.insert === "string" && op.insert.startsWith("\n")) newDelta.insert(op.insert, Object.assign({}, Object.assign({}, { row: rowId }, op.attributes.table), { "table-cell-line": cellLineValue(op.attributes, {
				row: rowId,
				cell: cellId,
				rowspan,
				colspan,
				"cell-bg": cellBg
			}) }, _omit(op.attributes, [
				"table",
				"table-cell-line",
				"list"
			])));
			else if (op.attributes && op.attributes.background && op.attributes.background === convertToHex(cellBg)) newDelta.insert(op.insert, Object.assign({}, _omit(op.attributes, [
				"table",
				"table-cell-line",
				"background"
			])));
			else newDelta.insert(op.insert, Object.assign({}, _omit(op.attributes, ["table", "table-cell-line"])));
			return newDelta;
		}, new Delta$2());
	}
	function matchTableHeader(node, delta, scroll) {
		const { rowId, cellId } = getCellPosition(node);
		const colspan = node.getAttribute("colspan") || false;
		const rowspan = node.getAttribute("rowspan") || false;
		if (delta.length() === 0) {
			delta = new Delta$2().insert("\n", { "table-cell-line": {
				row: rowId,
				cell: cellId,
				rowspan,
				colspan
			} });
			return delta;
		}
		delta = delta.reduce((newDelta, op) => {
			if (op.insert && typeof op.insert === "string") {
				const lines = [];
				let insertStr = op.insert;
				let start = 0;
				for (let i = 0; i < op.insert.length; i++) if (insertStr.charAt(i) === "\n") {
					if (i === 0) lines.push("\n");
					else {
						lines.push(insertStr.substring(start, i));
						lines.push("\n");
					}
					start = i + 1;
				}
				const tailStr = insertStr.substring(start);
				if (tailStr) lines.push(tailStr);
				if (lines.indexOf("\n") < 0) lines.push("\n");
				lines.forEach((text) => {
					text === "\n" ? newDelta.insert("\n", { "table-cell-line": cellLineValue(op.attributes, {
						row: rowId,
						cell: cellId,
						rowspan,
						colspan
					}) }) : newDelta.insert(text, op.attributes);
				});
			} else newDelta.insert(op.insert, op.attributes);
			return newDelta;
		}, new Delta$2());
		return delta.reduce((newDelta, op) => {
			if (op.insert && typeof op.insert === "string" && op.insert.startsWith("\n")) newDelta.insert(op.insert, { "table-cell-line": cellLineValue(op.attributes, {
				row: rowId,
				cell: cellId,
				rowspan,
				colspan
			}) });
			else newDelta.insert(op.insert, Object.assign({}, _omit(op.attributes, ["table", "table-cell-line"])));
			return newDelta;
		}, new Delta$2());
	}
	function matchTable(node, delta, scroll) {
		let newColDelta = new Delta$2();
		const topRow = node.querySelector("tr");
		if (topRow === null) return newColDelta;
		const maxCellsNumber = Array.from(topRow.querySelectorAll("td")).concat(Array.from(topRow.querySelectorAll("th"))).reduce((sum, cell) => {
			const cellColspan = cell.getAttribute("colspan") || 1;
			sum = sum + parseInt(cellColspan, 10);
			return sum;
		}, 0);
		const colsNumber = node.querySelectorAll("col").length;
		if (colsNumber === maxCellsNumber) return delta;
		else {
			const colWidths = getColumnWidthsFromCells(node, maxCellsNumber);
			const { defaultColumnWidth } = getTableOptions(scroll);
			for (let i = colsNumber; i < maxCellsNumber; i++) newColDelta.insert("\n", { "table-col": { width: colWidths[i] || defaultColumnWidth } });
			if (colsNumber === 0) return newColDelta.concat(delta);
			let lastNumber = 0;
			return delta.reduce((finalDelta, op) => {
				finalDelta.insert(op.insert, op.attributes);
				if (op.attributes && op.attributes["table-col"]) {
					lastNumber += op.insert.length;
					if (lastNumber === colsNumber) finalDelta = finalDelta.concat(newColDelta);
				}
				return finalDelta;
			}, new Delta$2());
		}
	}
	var LENGTH_TO_PX = {
		px: 1,
		pt: 96 / 72,
		pc: 16,
		in: 96,
		cm: 96 / 2.54,
		mm: 96 / 25.4
	};
	function parseLength(value) {
		if (value == null) return null;
		const match = String(value).trim().match(/^(\d*\.?\d+)\s*(px|pt|pc|in|cm|mm|%)?$/i);
		if (!match) return null;
		const number = parseFloat(match[1]);
		if (!(number > 0)) return null;
		const unit = (match[2] || "px").toLowerCase();
		if (unit === "%") return `${number}%`;
		return Math.round(number * LENGTH_TO_PX[unit]);
	}
	function getCellWidth(cell) {
		return parseLength(cell.style && cell.style.width) || parseLength(cell.getAttribute("width"));
	}
	function splitWidth(width, parts) {
		if (width == null || parts <= 1) return width;
		return typeof width === "string" ? `${(parseFloat(width) / parts).toFixed(2)}%` : Math.round(width / parts);
	}
	function getColumnWidthsFromCells(table, columnsNumber) {
		const rows = table.rows ? Array.from(table.rows) : Array.from(table.querySelectorAll("tr"));
		const cellsOf = (row) => Array.from(row.children).filter((cell) => {
			return cell.tagName === "TD" || cell.tagName === "TH";
		});
		const simpleRow = rows.find((row) => {
			const cells = cellsOf(row);
			return cells.length === columnsNumber && cells.every((cell) => parseInt(cell.getAttribute("colspan") || 1, 10) === 1) && cells.some((cell) => getCellWidth(cell) != null);
		});
		if (simpleRow) return cellsOf(simpleRow).map(getCellWidth);
		const widths = [];
		if (rows.length === 0) return widths;
		cellsOf(rows[0]).forEach((cell) => {
			const colspan = parseInt(cell.getAttribute("colspan") || 1, 10) || 1;
			const width = splitWidth(getCellWidth(cell), colspan);
			for (let i = 0; i < colspan; i++) widths.push(width);
		});
		return widths;
	}
	// src/utils/column-index.js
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
	function getCellColumnRanges(tableContainer) {
		const ranges = /* @__PURE__ */ new Map();
		const occupied = [];
		tableContainer.rows().forEach((row, rowIndex) => {
			const taken = occupied[rowIndex] || (occupied[rowIndex] = /* @__PURE__ */ new Set());
			let col = 0;
			row.children.forEach((cell) => {
				while (taken.has(col)) col += 1;
				const formats = cell.formats();
				const rowspan = parseInt(formats.rowspan, 10) || 1;
				const colspan = parseInt(formats.colspan, 10) || 1;
				for (let r = 0; r < rowspan; r += 1) {
					const set = occupied[rowIndex + r] || (occupied[rowIndex + r] = /* @__PURE__ */ new Set());
					for (let c = 0; c < colspan; c += 1) set.add(col + c);
				}
				ranges.set(cell, {
					start: col,
					end: col + colspan - 1
				});
				col += colspan;
			});
		});
		return ranges;
	}
	/**
	* Column range [start, end] covered by the given cells, or null if no cell
	* belongs to the table.
	* @param  {TableContainer} tableContainer
	* @param  {TableCell[]} cells
	* @return {{start: number, end: number} | null}
	*/
	function getSelectedColumnRange(tableContainer, cells) {
		const ranges = getCellColumnRanges(tableContainer);
		const colCount = tableContainer.colGroup().children.length;
		let start = 1e400;
		let end = -1e400;
		cells.forEach((cell) => {
			const range = ranges.get(cell);
			if (!range) return;
			start = Math.min(start, range.start);
			end = Math.max(end, range.end);
		});
		if (start === 1e400) return null;
		return {
			start: Math.min(start, colCount - 1),
			end: Math.min(end, colCount - 1)
		};
	}
	// src/utils/cell-paste.js
	var Delta$1 = quill.default.import("delta");
	var BLOCK_ATTRIBUTES = [
		"table",
		"row",
		"table-col",
		"table-cell-line",
		"list",
		"blockquote",
		"code-block",
		"header",
		"indent",
		"align",
		"direction"
	];
	var LINE_ATTRIBUTES = [
		"indent",
		"align",
		"direction"
	];
	function inlineAttributes(attributes) {
		if (!attributes) return void 0;
		const result = {};
		Object.keys(attributes).forEach((key) => {
			if (BLOCK_ATTRIBUTES.indexOf(key) === -1) result[key] = attributes[key];
		});
		return Object.keys(result).length > 0 ? result : void 0;
	}
	function lineAttributes(attributes, cellLineFormat) {
		const cellLine = Object.assign({}, cellLineFormat);
		const list = cellListOf(attributes) || cellListOf({ "table-cell-line": cellLineFormat });
		if (list) cellLine.list = list;
		else delete cellLine.list;
		const result = { "table-cell-line": cellLine };
		if (attributes) LINE_ATTRIBUTES.forEach((key) => {
			if (attributes[key] != null) result[key] = attributes[key];
		});
		return result;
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
	function toCellLines(delta, cellLineFormat) {
		const result = new Delta$1();
		delta.ops.forEach((op) => {
			if (typeof op.insert !== "string") {
				result.insert(op.insert, inlineAttributes(op.attributes));
				return;
			}
			const parts = op.insert.split("\n");
			parts.forEach((text, i) => {
				if (text) result.insert(text, inlineAttributes(op.attributes));
				if (i < parts.length - 1) result.insert("\n", lineAttributes(op.attributes, cellLineFormat));
			});
		});
		return result;
	}
	// src/quill-better-table-plus.js
	var Module = quill.default.import("core/module");
	var Delta = quill.default.import("delta");
	var BetterTablePlus = class extends Module {
		static register() {
			quill.default.register(TableCol, true);
			quill.default.register(TableColGroup, true);
			quill.default.register(TableCellLine, true);
			quill.default.register(TableCell, true);
			quill.default.register(TableRow, true);
			quill.default.register(TableBody, true);
			quill.default.register(TableContainer, true);
			quill.default.register(TableViewWrapper, true);
		}
		constructor(quill$1, options) {
			super(quill$1, options);
			this.handleRootScroll = this.handleRootScroll.bind(this);
			this.handleWrapperScroll = this.handleWrapperScroll.bind(this);
			setTableOptions(quill$1.scroll, options);
			setTableModule(quill$1.scroll, this);
			this.handleRootClick = (evt) => {
				const path = getEventComposedPath(evt);
				if (!path || path.length <= 0) return;
				const tableNode = path.filter((node) => {
					return node.tagName && node.tagName.toUpperCase() === "TABLE" && node.classList.contains("quill-better-table");
				})[0];
				if (tableNode) {
					if (this.table === tableNode) return;
					if (this.table) this.hideTableTools();
					this.showTableTools(tableNode, quill$1, options);
				} else if (this.table) this.hideTableTools();
			};
			this.quill.root.addEventListener("click", this.handleRootClick, false);
			this.handleRootContextMenu = (evt) => {
				if (!this.table) return true;
				const path = getEventComposedPath(evt);
				if (!path || path.length <= 0) return;
				const tableNode = path.filter((node) => {
					return node.tagName && node.tagName.toUpperCase() === "TABLE" && node.classList.contains("quill-better-table");
				})[0];
				const rowNode = path.filter((node) => {
					return node.tagName && node.tagName.toUpperCase() === "TR" && node.getAttribute("data-row");
				})[0];
				const cellNode = path.filter((node) => {
					return node.tagName && node.tagName.toUpperCase() === "TD" && node.getAttribute("data-row");
				})[0];
				if (!tableNode || !cellNode) return;
				evt.preventDefault();
				if (tableNode !== this.table) {
					this.hideTableTools();
					this.showTableTools(tableNode, quill$1, options);
				}
				let isTargetCellSelected = this.tableSelection.selectedTds.map((tableCell) => tableCell.domNode).includes(cellNode);
				if (this.tableSelection.selectedTds.length <= 0 || !isTargetCellSelected) this.tableSelection.setSelection(cellNode.getBoundingClientRect(), cellNode.getBoundingClientRect());
				if (this.tableOperationMenu) this.tableOperationMenu = this.tableOperationMenu.destroy();
				this.tableOperationMenu = new TableOperationMenu({
					table: tableNode,
					row: rowNode,
					cell: cellNode,
					left: evt.pageX,
					top: evt.pageY
				}, quill$1, options.operationMenu);
			};
			this.quill.root.addEventListener("contextmenu", this.handleRootContextMenu, false);
			quill$1.keyboard.addBinding({
				key: "Backspace",
				shiftKey: null,
				ctrlKey: null,
				altKey: null,
				metaKey: null
			}, { collapsed: true }, function(range, context) {
				if (context.offset !== 0 || range.index === 0) return true;
				const line = context.line;
				if (line && line.statics.blotName === "table-cell-line") return true;
				const [prev] = this.quill.getLine(range.index - 1);
				return !(prev != null && prev.statics.blotName === "table-cell-line");
			});
			const backspaceBindings = quill$1.keyboard.bindings.Backspace;
			backspaceBindings.unshift(backspaceBindings.pop());
			quill$1.clipboard.addMatcher("td", matchTableCell);
			quill$1.clipboard.addMatcher("th", matchTableHeader);
			quill$1.clipboard.addMatcher("table", matchTable);
			quill$1.clipboard.matchers = quill$1.clipboard.matchers.filter((matcher) => {
				return matcher[0] !== "tr";
			});
			const getFormat = quill$1.getFormat.bind(quill$1);
			quill$1.getFormat = (...args) => withCellList(getFormat(...args));
			const clipboard = quill$1.clipboard;
			const convert = clipboard.convert.bind(clipboard);
			clipboard.convert = (data, formats = {}) => {
				const cellLineFormat = formats[TableCellLine.blotName];
				if (!cellLineFormat) return convert(data, formats);
				const rest = Object.assign({}, formats);
				delete rest[TableCellLine.blotName];
				return toCellLines(convert(data, rest), cellLineFormat);
			};
			const dangerouslyPasteHTML = clipboard.dangerouslyPasteHTML.bind(clipboard);
			clipboard.dangerouslyPasteHTML = (index, html, source) => {
				if (typeof index === "number") {
					const cellLineFormat = quill$1.getFormat(index, 0)[TableCellLine.blotName];
					if (cellLineFormat) {
						const paste = toCellLines(convert({
							html,
							text: ""
						}), cellLineFormat);
						quill$1.updateContents(new Delta().retain(index).concat(paste), source || quill.default.sources.API);
						quill$1.setSelection(index + paste.length(), quill.default.sources.SILENT);
						return;
					}
				}
				dangerouslyPasteHTML(index, html, source);
			};
			if (options.toolbarPicker) this.toolbarPicker = new TableToolbarPicker(quill$1, this, options.toolbarPicker);
		}
		getTable(range = this.quill.getSelection()) {
			if (range == null) return [
				null,
				null,
				null,
				-1
			];
			const [cellLine, offset] = this.quill.getLine(range.index);
			if (cellLine == null || cellLine.statics.blotName !== TableCellLine.blotName) return [
				null,
				null,
				null,
				-1
			];
			const cell = cellLine.tableCell();
			const row = cell.row();
			return [
				row.table(),
				row,
				cell,
				offset
			];
		}
		insertTable(rows, columns) {
			const range = this.quill.getSelection(true);
			if (range == null) return;
			if (isInTableCell(this.quill.getLeaf(range.index)[0])) {
				console.warn(`Can not insert table into a table cell.`);
				return;
			}
			let delta = new Delta().retain(range.index);
			delta.insert("\n");
			const { defaultColumnWidth } = getTableOptions(this.quill.scroll);
			delta = new Array(columns).fill("\n").reduce((memo, text) => {
				memo.insert(text, { "table-col": { width: defaultColumnWidth } });
				return memo;
			}, delta);
			delta = new Array(rows).fill(0).reduce((memo) => {
				let tableRowId = rowId();
				return new Array(columns).fill("\n").reduce((memo, text) => {
					memo.insert(text, { "table-cell-line": {
						row: tableRowId,
						cell: cellId()
					} });
					return memo;
				}, memo);
			}, delta);
			this.quill.updateContents(delta, quill.default.sources.USER);
			this.quill.setSelection(range.index + columns + 1, quill.default.sources.API);
		}
		prepareSelection({ needCells = true } = {}) {
			const quill = this.quill;
			const range = quill.getSelection() || quill.selection && (quill.selection.lastRange || quill.selection.savedRange);
			const [table, , cell] = this.getTable(range);
			if (table && cell) {
				if (this.table !== table.domNode) {
					if (this.table) this.hideTableTools();
					this.showTableTools(table.domNode, quill, this.options);
				}
				const selectedTds = this.tableSelection.selectedTds;
				if (selectedTds.length <= 1 && !selectedTds.includes(cell)) {
					const rect = cell.domNode.getBoundingClientRect();
					this.tableSelection.setSelection(rect, rect);
				}
			}
			if (!this.table || needCells && (!this.tableSelection || this.tableSelection.selectedTds.length === 0)) {
				console.warn("better-table-plus: put the cursor in a table cell or select cells first.");
				return false;
			}
			return true;
		}
		tableInsertColumn(columnType) {
			if (!this.prepareSelection()) return;
			const tableContainer = quill.default.find(this.table);
			const tableSelection = this.tableSelection;
			const tableColumnTool = this.columnTool;
			const isRight = columnType === "right";
			const range = getSelectedColumnRange(tableContainer, tableSelection.selectedTds);
			if (range == null) return;
			const colIndex = isRight ? range.end : range.start;
			const newColumn = tableContainer.insertColumn(tableSelection.boundary, colIndex, isRight, tableSelection.quill.root.parentNode);
			tableColumnTool.updateToolCells();
			tableSelection.quill.update(quill.default.sources.USER);
			tableSelection.quill.setSelection(tableSelection.quill.getIndex(newColumn[0]), 0, quill.default.sources.SILENT);
			tableSelection.setSelection(newColumn[0].domNode.getBoundingClientRect(), newColumn[0].domNode.getBoundingClientRect());
		}
		insertColumnLeft() {
			this.tableInsertColumn("left");
		}
		insertColumnRight() {
			this.tableInsertColumn("right");
		}
		tableInsertRow(rowType) {
			if (!this.prepareSelection()) return;
			const tableContainer = quill.default.find(this.table);
			const tableSelection = this.tableSelection;
			const affectedCells = tableContainer.insertRow(tableSelection.boundary, rowType === "below", tableSelection.quill.root.parentNode);
			tableSelection.quill.update(quill.default.sources.USER);
			tableSelection.quill.setSelection(tableSelection.quill.getIndex(affectedCells[0]), 0, quill.default.sources.SILENT);
			tableSelection.setSelection(affectedCells[0].domNode.getBoundingClientRect(), affectedCells[0].domNode.getBoundingClientRect());
		}
		insertRowAbove() {
			this.tableInsertRow("above");
		}
		insertRowBelow() {
			this.tableInsertRow("below");
		}
		deleteRow() {
			if (!this.prepareSelection()) return;
			const tableContainer = quill.default.find(this.table);
			const tableSelection = this.tableSelection;
			tableContainer.deleteRow(tableSelection.boundary, tableSelection.quill.root.parentNode);
			tableSelection.quill.update(quill.default.sources.USER);
			tableSelection.clearSelection();
		}
		deleteColumn() {
			if (!this.prepareSelection()) return;
			const tableContainer = quill.default.find(this.table);
			const tableSelection = this.tableSelection;
			const tableColumnTool = this.columnTool;
			const range = getSelectedColumnRange(tableContainer, tableSelection.selectedTds);
			if (range == null) return;
			const colIndexes = [];
			for (let i = range.start; i <= range.end; i += 1) colIndexes.push(i);
			if (!tableContainer.deleteColumns(tableSelection.boundary, colIndexes, tableSelection.quill.root.parentNode)) {
				tableColumnTool.updateToolCells();
				tableSelection.quill.update(quill.default.sources.USER);
				tableSelection.clearSelection();
			}
		}
		deleteTable() {
			if (!this.prepareSelection({ needCells: false })) return;
			quill.default.find(this.table).tableDestroy();
		}
		mergeCells() {
			if (this.prepareSelection()) this.mergeSelectedCells();
		}
		mergeSelectedCells() {
			const quill$2 = this.quill;
			const tableSelection = this.tableSelection;
			const { boundary, selectedTds } = tableSelection;
			if (selectedTds.length < 2) return;
			const tableContainer = quill.default.find(this.table);
			const editorWrapper = quill$2.root.parentNode;
			const rows = tableContainer.rows();
			const rowRects = measureRelativeRects(rows, editorWrapper);
			const colToolCells = this.columnTool.colToolCells();
			const colToolCellRects = measureRelativeRects(colToolCells, editorWrapper, (cell) => cell);
			const rowspan = rows.reduce((sum, row) => {
				const rect = rowRects.get(row);
				return rect.y > boundary.y - 5 && rect.y + rect.height < boundary.y + boundary.height + 5 ? sum + 1 : sum;
			}, 0);
			const colspan = colToolCells.reduce((sum, cell) => {
				const rect = colToolCellRects.get(cell);
				return rect.x > boundary.x - 5 && rect.x + rect.width < boundary.x + boundary.width + 5 ? sum + 1 : sum;
			}, 0);
			const mergedCell = tableContainer.mergeCells(boundary, selectedTds, rowspan, colspan, editorWrapper);
			quill$2.update(quill.default.sources.USER);
			const rect = mergedCell.domNode.getBoundingClientRect();
			tableSelection.setSelection(rect, rect);
		}
		unmergeCells() {
			if (this.prepareSelection()) this.unmergeSelectedCells();
		}
		unmergeSelectedCells() {
			quill.default.find(this.table).unmergeCells(this.tableSelection.selectedTds, this.quill.root.parentNode);
			this.quill.update(quill.default.sources.USER);
			this.tableSelection.clearSelection();
		}
		showTableTools(table, quill, options) {
			this.table = table;
			this.columnTool = new TableColumnTool(table, quill, options);
			this.tableSelection = new TableSelection(table, quill, options);
			this.rootScroll = {
				left: quill.root.scrollLeft,
				top: quill.root.scrollTop
			};
			this.quill.root.addEventListener("scroll", this.handleRootScroll, { passive: true });
			this.tableWrapper = table.parentNode;
			this.tableWrapper.addEventListener("scroll", this.handleWrapperScroll, { passive: true });
		}
		handleWrapperScroll(evt) {
			if (this.columnTool) this.columnTool.domNode.scrollLeft = evt.target.scrollLeft;
			if (this.wrapperScrollFrame) return;
			this.wrapperScrollFrame = requestAnimationFrame(() => {
				this.wrapperScrollFrame = null;
				const tableSelection = this.tableSelection;
				if (tableSelection && tableSelection.selectedTds.length > 0) tableSelection.repositionHelpLines();
			});
		}
		handleRootScroll() {
			if (this.scrollFrame) return;
			this.scrollFrame = requestAnimationFrame(() => {
				this.scrollFrame = null;
				if (!this.table) return;
				const root = this.quill.root;
				const dx = root.scrollLeft - this.rootScroll.left;
				const dy = root.scrollTop - this.rootScroll.top;
				this.rootScroll = {
					left: root.scrollLeft,
					top: root.scrollTop
				};
				this.columnTool && this.columnTool.updatePosition();
				const tableSelection = this.tableSelection;
				if (tableSelection && tableSelection.selectedTds.length > 0) {
					const b = tableSelection.boundary;
					b.x -= dx;
					b.x1 -= dx;
					b.y -= dy;
					b.y1 -= dy;
					tableSelection.repositionHelpLines();
				}
			});
		}
		handleTableDetach(table) {
			if (this.table === table) this.hideTableTools();
		}
		destroy() {
			this.hideTableTools();
			if (this.toolbarPicker) this.toolbarPicker = this.toolbarPicker.destroy();
			setTableModule(this.quill.scroll, null);
			this.quill.root.removeEventListener("click", this.handleRootClick, false);
			this.quill.root.removeEventListener("contextmenu", this.handleRootContextMenu, false);
		}
		hideTableTools() {
			this.quill.root.removeEventListener("scroll", this.handleRootScroll, { passive: true });
			if (this.tableWrapper) {
				this.tableWrapper.removeEventListener("scroll", this.handleWrapperScroll, { passive: true });
				this.tableWrapper = null;
			}
			if (this.wrapperScrollFrame) {
				cancelAnimationFrame(this.wrapperScrollFrame);
				this.wrapperScrollFrame = null;
			}
			if (this.scrollFrame) {
				cancelAnimationFrame(this.scrollFrame);
				this.scrollFrame = null;
			}
			this.columnTool && this.columnTool.destroy();
			this.tableSelection && this.tableSelection.destroy();
			this.tableOperationMenu && this.tableOperationMenu.destroy();
			this.columnTool = null;
			this.tableSelection = null;
			this.tableOperationMenu = null;
			this.table = null;
		}
	};
	BetterTablePlus.keyboardBindings = {
		"table-cell-line backspace": {
			key: "Backspace",
			format: ["table-cell-line"],
			collapsed: true,
			offset: 0,
			handler(range, context) {
				const [line, offset] = this.quill.getLine(range.index);
				return !(!line.prev || line.prev.statics.blotName !== "table-cell-line");
			}
		},
		"table-cell-line delete": {
			key: "Delete",
			format: ["table-cell-line"],
			collapsed: true,
			suffix: /^$/,
			handler() {}
		},
		"table-cell-line enter": {
			key: "Enter",
			shiftKey: null,
			format: ["table-cell-line"],
			handler(range, context) {
				if (this.quill.selection && this.quill.selection.composing) return;
				const Scope = quill.default.imports.parchment.Scope;
				if (range.length > 0) this.quill.scroll.deleteAt(range.index, range.length);
				const lineFormats = Object.keys(context.format).reduce((formats, format) => {
					if (this.quill.scroll.query(format, Scope.BLOCK) && !Array.isArray(context.format[format])) formats[format] = context.format[format];
					return formats;
				}, {});
				this.quill.insertText(range.index, "\n", lineFormats["table-cell-line"], quill.default.sources.USER);
				this.quill.setSelection(range.index + 1, quill.default.sources.SILENT);
				this.quill.focus();
				Object.keys(context.format).forEach((name) => {
					if (lineFormats[name] != null) return;
					if (Array.isArray(context.format[name])) return;
					if (name === "link") return;
					this.quill.format(name, context.format[name], quill.default.sources.USER);
				});
			}
		},
		"table-cell-line up": makeTableArrowHandler(true),
		"table-cell-line down": makeTableArrowHandler(false),
		"down-to-table": {
			key: "ArrowDown",
			collapsed: true,
			handler(range, context) {
				const target = context.line.next;
				if (target && target.statics.blotName === "table-view") {
					const targetLine = target.table().rows()[0].children.head.children.head;
					this.quill.setSelection(targetLine.offset(this.quill.scroll), 0, quill.default.sources.USER);
					return false;
				}
				return true;
			}
		},
		"up-to-table": {
			key: "ArrowUp",
			collapsed: true,
			handler(range, context) {
				const target = context.line.prev;
				if (target && target.statics.blotName === "table-view") {
					const rows = target.table().rows();
					const targetLine = rows[rows.length - 1].children.head.children.head;
					this.quill.setSelection(targetLine.offset(this.quill.scroll), 0, quill.default.sources.USER);
					return false;
				}
				return true;
			}
		}
	};
	function makeTableArrowHandler(up) {
		return {
			key: up ? "ArrowUp" : "ArrowDown",
			collapsed: true,
			format: ["table-cell-line"],
			handler(range, context) {
				const key = up ? "prev" : "next";
				if (context.line[key] != null) return true;
				const cell = context.line.parent;
				const targetRow = cell.parent[key];
				if (targetRow != null && targetRow.statics.blotName === "table-row") {
					let targetCell = targetRow.children.head;
					let totalColspanOfTargetCell = parseInt(targetCell.formats().colspan, 10);
					let cur = cell;
					let totalColspanOfCur = parseInt(cur.formats().colspan, 10);
					while (cur.prev != null) {
						cur = cur.prev;
						totalColspanOfCur += parseInt(cur.formats().colspan, 10);
					}
					while (targetCell.next != null && totalColspanOfTargetCell < totalColspanOfCur) {
						targetCell = targetCell.next;
						totalColspanOfTargetCell += parseInt(targetCell.formats().colspan, 10);
					}
					const index = targetCell.offset(this.quill.scroll);
					this.quill.setSelection(index, 0, quill.default.sources.USER);
				} else {
					const targetLine = cell.table().parent[key];
					if (targetLine != null) {
						if (up) this.quill.setSelection(targetLine.offset(this.quill.scroll) + targetLine.length() - 1, 0, quill.default.sources.USER);
						else this.quill.setSelection(targetLine.offset(this.quill.scroll), 0, quill.default.sources.USER);
					}
				}
				return false;
			}
		};
	}
	function withCellList(formats) {
		const cellLine = formats && formats[TableCellLine.blotName];
		if (cellLine == null || formats.list != null) return formats;
		const lists = (Array.isArray(cellLine) ? cellLine : [cellLine]).map((value) => {
			return value && typeof value === "object" ? value.list : void 0;
		});
		if (lists.length === 0 || lists.some((list) => !list)) return formats;
		const types = lists.filter((list, i) => lists.indexOf(list) === i);
		formats.list = types.length === 1 ? types[0] : types;
		return formats;
	}
	function isTableCell(blot) {
		return blot.statics.blotName === TableCell.blotName;
	}
	function isInTableCell(current) {
		return current && current.parent ? isTableCell(current.parent) ? true : isInTableCell(current.parent) : false;
	}
	return BetterTablePlus;
});
