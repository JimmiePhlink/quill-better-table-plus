declare module '@jimmiephlink/quill-better-table-plus' {
  import Quill from 'quill';

  interface TableOptions {
    /** Width in pixels of new columns (insertTable, insert column, pasted tables without widths). Default 100. */
    defaultColumnWidth?: number;
    /** true (default): columns are stored in % and tables span the editor. false: columns keep pixel widths and the table is as wide as its columns. */
    fullWidth?: boolean;
    /** Grid picker on the toolbar's `better-table-plus` button. true = 8 x 8. Off by default. */
    toolbarPicker?: boolean | { maxRows?: number; maxColumns?: number };
    operationMenu?: {
      items?: {
        insertColumnRight?: {
          text?: string;
        };
        insertColumnLeft?: {
          text?: string;
        };
        insertRowUp?: {
          text?: string;
        };
        insertRowDown?: {
          text?: string;
        };
        mergeCells?: {
          text?: string;
        };
        unmergeCells?: {
          text?: string;
        };
        deleteColumn?: {
          text?: string;
        };
        deleteRow?: {
          text?: string;
        };
        deleteTable?: {
          text?: string;
        };
      };
      background?: {
        color?: string;
      };
      color?: {
        colors?: string[];
        text?: string;
      };
    };
    selection?: {
      primaryColor?: string;
      secondaryColor?: string;
    };
  }

  interface QuillBetterTablePlus {
    new (quill: Quill, options?: TableOptions): QuillBetterTablePlus;
    insertTable(rows: number, columns: number): void;
    getTable(): any;
    deleteTable(): void;
    /*
     * The operations below work on the cell the cursor is in, or on the cells
     * selected by dragging. Outside a table they do nothing.
     */
    insertRowAbove(): void;
    insertRowBelow(): void;
    insertColumnLeft(): void;
    insertColumnRight(): void;
    deleteRow(): void;
    deleteColumn(): void;
    mergeCells(): void;
    unmergeCells(): void;
    /** Removes the module's listeners and table tools. Call before removing the editor. */
    destroy(): void;
  }

  const QuillBetterTablePlus: {
    new (quill: Quill, options?: TableOptions): QuillBetterTablePlus;
    keyboardBindings?: any;
  };

  export default QuillBetterTablePlus;
}

declare module 'quill' {
  interface QuillOptionsStatic {
    'better-table'?: import('@jimmiephlink/quill-better-table-plus').TableOptions;
  }
}
