import React from "react";
import { TableProps, TableRowData } from "../types";
declare function Table<T extends TableRowData = TableRowData>({ columns, data, title, loading, loadingComponent, pagination, sortConfig: initialSortConfig, multiSort, filterConfig: initialFilterConfig, globalSearch, searchPlaceholder, actions, rowSelection, rowKey, rowClassName, rowStyle, tableStyle, containerStyle, theme, locale, exportConfig, virtualization, responsive, mobileCardView, stickyHeader, stickyColumns, resizable, reorderable, emptyState, permissions, onSort, onFilter, onPaginationChange, onRowClick, onRowDoubleClick, onRowContextMenu, onColumnResize, onColumnReorder, onExport, "aria-label": ariaLabel, "aria-describedby": ariaDescribedBy, "data-testid": testId, ...legacyProps }: TableProps<T> & {
    columnDisplayNames?: Record<string, string>;
}): React.JSX.Element;
export default Table;
//# sourceMappingURL=Table.d.ts.map