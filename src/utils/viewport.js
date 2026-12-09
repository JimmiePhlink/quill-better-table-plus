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
export function clipToScrollArea(nodes, container) {
  const rect = container.getBoundingClientRect()
  const top = container.scrollTop > 0 ? rect.top + container.clientTop : -Infinity
  const bottom = rect.top + container.clientTop + container.clientHeight

  // Read every rect before writing any style, so the writes don't force a
  // layout per node.
  const rects = nodes.map(node => node && node.getBoundingClientRect())
  nodes.forEach((node, i) => {
    if (!node) return
    const nodeRect = rects[i]
    if (nodeRect.width === 0 && nodeRect.height === 0) return

    const clipTop = Math.max(0, top - nodeRect.top)
    const clipBottom = Math.max(0, nodeRect.bottom - bottom)

    if (clipTop + clipBottom >= nodeRect.height) {
      node.style.visibility = 'hidden'
      node.style.clipPath = ''
    } else {
      node.style.visibility = ''
      node.style.clipPath = clipTop || clipBottom
        ? `inset(${clipTop}px 0 ${clipBottom}px 0)`
        : ''
    }
  })
}
