import { getRelativeRect } from "src/utils/index";

function getColToolCellIndexByBoundary(cells, boundary, conditionFn, container) {
  const containerRect = container.getBoundingClientRect()
  return cells.reduce((findIndex, cell, index) => {
    let cellRect = getRelativeRect(cell.getBoundingClientRect(), container, containerRect)
    if (conditionFn(cellRect, boundary)) {
      findIndex = index
    }
    return findIndex
  }, false)
}

function getColToolCellIndexesByBoundary(cells, boundary, conditionFn, container) {
  const containerRect = container.getBoundingClientRect()
  return cells.reduce((findIndexes, cell, index) => {
    let cellRect = getRelativeRect(
      cell.getBoundingClientRect(),
      container,
      containerRect
    )
    if (conditionFn(cellRect, boundary)) {
      findIndexes.push(index)
    }
    return findIndexes
  }, [])
}

export {
  getColToolCellIndexByBoundary,
  getColToolCellIndexesByBoundary,
}
