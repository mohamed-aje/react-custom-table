import React from "react";
import { TableColumn, TableRowData, LocaleConfig, ThemeConfig } from "../types";
export interface VirtualizedTableProps<T extends TableRowData = TableRowData> {
    data: T[];
    columns: TableColumn<T>[];
    rowHeight: number;
    height: number;
    locale: LocaleConfig;
    theme: ThemeConfig;
    testId?: string;
}
export declare function VirtualizedTable<T extends TableRowData = TableRowData>({ data, columns, rowHeight, height, locale, theme, testId, }: VirtualizedTableProps<T>): React.JSX.Element;
//# sourceMappingURL=VirtualizedTable.d.ts.map