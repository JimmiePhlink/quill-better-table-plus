# quill-better-table-plus

<p>
  <a href="https://www.npmjs.com/package/quill-better-table-plus"><img src="https://img.shields.io/npm/v/quill-better-table-plus.svg?sanitize=true" alt="Version"></a>
  <a href="https://npmcharts.com/compare/quill-better-table-plus?minimal=true"><img src="https://img.shields.io/npm/dm/quill-better-table-plus.svg?sanitize=true" alt="Downloads"></a>
  <a href="https://www.npmjs.com/package/quill-better-table-plus"><img src="https://img.shields.io/npm/l/quill-better-table-plus.svg?sanitize=true" alt="License"></a>
</p>

中文 | [English](https://github.com/seehar/quill-better-table-plus/blob/master/README.md)

> 注意：这是对 `quill-better-table` npm 包的增强版（Plus）。原始包已经很久没有维护，这个增强版将由我来维护和更新。

# 简介

`quill-better-table-plus` 是一个增强版的 `Quill` 富文本编辑器插件，提供了更强大和灵活的表格编辑功能。它使用户能够轻松地创建、编辑和格式化表格，以及进行更复杂的表格操作。

这个包是基于原始 `quill-better-table` 包的最新可用版本进行的增强，增加了一些新功能，并修复了一些已知问题，以确保它适用于当前的环境和需求。

## 必要条件

[Quill](https://github.com/quilljs/quill) 2.x（已用 2.0.3 测试）。不支持 Quill 1.x。

### React

`react-quill` 2.x 内置的是 Quill **1.3.7**，因此无法使用本模块，创建编辑器时会报
`TypeError: Cannot read properties of undefined (reading 'pop')`。请改用基于 Quill 2 的
[`react-quill-new`](https://www.npmjs.com/package/react-quill-new)，并在它导出的 `Quill` 上注册本模块：

```javascript
import ReactQuill, { Quill } from 'react-quill-new'
import QuillBetterTablePlus from 'quill-better-table-plus'

Quill.register({ 'modules/better-table-plus': QuillBetterTablePlus }, true)
```

## 在线 Demo

[quill-better-table-plus Codepen Demo](https://codepen.io/seehar/pen/yLQopvq)

# 安装

你可以通过 npm 安装 `quill-better-table-plus`：

```shell
npm install quill-better-table-plus
```

# 使用

导入 `Quill` 和样式依赖项

```html

<script src="https://cdn.jsdelivr.net/npm/quill@2.0.3/dist/quill.js" type="text/javascript"></script>
```

```html

<link href="https://cdn.jsdelivr.net/npm/quill@2.0.3/dist/quill.snow.css" rel="stylesheet">
<link href="https://unpkg.com/quill-better-table-plus/dist/quill-better-table-plus.css" rel="stylesheet">
```

## 纯 JavaScript（script 标签）

不需要打包工具。UMD 构建会定义全局变量 `quillBetterTablePlus`（首字母小写）。

```html
<script src="https://cdn.jsdelivr.net/npm/quill@2.0.3/dist/quill.js"></script>
<script src="https://unpkg.com/quill-better-table-plus/dist/quill-better-table-plus.js"></script>
<script>
  Quill.register({ 'modules/better-table-plus': quillBetterTablePlus }, true)

  const quill = new Quill('#editor-wrapper', {
    theme: 'snow',
    modules: {
      table: false,
      'better-table-plus': { operationMenu: {} },
      keyboard: { bindings: quillBetterTablePlus.keyboardBindings }
    }
  })
</script>
```

## ES6

```javascript
import QuillBetterTablePlus from 'quill-better-table-plus'

Quill.register({
  'modules/better-table-plus': QuillBetterTablePlus
}, true)

window.onload = () => {
  const quill = new Quill('#editor-wrapper', {
    theme: 'snow',
    modules: {
      table: false,  // disable table module
      'better-table-plus': {
        operationMenu: {
          items: {
            unmergeCells: {
              text: 'Another unmerge cells name'
            }
          }
        }
      },
      keyboard: {
        bindings: QuillBetterTablePlus.keyboardBindings
      }
    }
  })

  document.body.querySelector('#insert-table')
    .onclick = () => {
    let tableModule = quill.getModule('better-table-plus')
    tableModule.insertTable(3, 3)
  }
}
```

## 配置项

| 配置项 | 默认值 | 说明 |
|---|---|---|
| `operationMenu` | `{}` | 右键菜单，至少传 `{}`。 |
| `defaultColumnWidth` | `100` | 新列的宽度（像素）：`insertTable`、插入列，以及单元格没有宽度的粘贴表格。 |
| `fullWidth` | `true` | `true`：列宽以百分比保存，表格铺满编辑器。`false`：列保持像素宽度，表格宽度等于各列之和。 |

## 粘贴表格

从 Word、Outlook、Excel 或网页粘贴的表格会保留列宽：优先读取 `<col>`，没有时读取单元格的 `width` 样式或属性。

## 获取 HTML

表格在 Delta 中以行格式（`table-col`、`table-cell-line`）保存，`quill-delta-to-html` 等通用渲染器无法识别。
请使用 `quill.getSemanticHTML()` 获取包含表格的 HTML。

# 未来功能

我们计划在未来的版本中添加以下功能来进一步增强 `quill-better-table-plus`：

- [ ] **适配多种 `table` 格式**：支持多种直接复制粘贴的带样式的 `table` 数据，并且解析和渲染更优秀
- [ ] **暴露更多的 `api`**：提供更多的 `api` 供开发者使用，以便快速应用不同的功能、外观和风格。
- [ ] **`Typescript` 支持**

我们正在努力开发这些功能，并将在未来的版本中逐步推出。敬请期待！

如果你有任何其他功能建议或想法，欢迎在 issue 中提出，我们非常乐意听取你的反馈和贡献。

# 社区

欢迎贡献代码和提交问题。如果你发现任何 bug，或者有任何改进建议，请创建一个 issue 或提交一个 pull 请求。

> 开发注意：node 版本：`12.x`, 比如：`12.22.12`

# 许可证

[MIT License](https://rmm5t.mit-license.org/)
