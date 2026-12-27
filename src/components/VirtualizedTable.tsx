import React, { useMemo } from "react";
import { FixedSizeList as List, ListChildComponentProps } from "react-window";
import { TableColumn, TableRowData, LocaleConfig, ThemeConfig } from "../types";
import { getNestedValue } from "../hooks";
import styles from "../styles/VirtualizedTable.module.css";

export interface VirtualizedTableProps<T extends TableRowData = TableRowData> {
  data: T[];
  columns: TableColumn<T>[];
  rowHeight: number;
  height: number;
  locale: LocaleConfig;
  theme: ThemeConfig;
  testId?: string;
}

interface RowData<T> {
  items: T[];
  columns: TableColumn<T>[];
}

function Row<T extends TableRowData>({
  index,
  style,
  data,
}: ListChildComponentProps<RowData<T>>) {
  const { items, columns } = data;
  const record = items[index];

  return (
    <div style={style} className={styles.virtualRow}>
      {columns.map((column) => {
        const value = column.dataIndex
          ? typeof column.dataIndex === "function"
            ? column.dataIndex(record, index)
            : getNestedValue(record, column.dataIndex)
          : record[column.key];

        return (
          <div
            key={column.key}
            className={styles.virtualCell}
            style={{
              width: column.width || "auto",
              textAlign: column.align || "left",
            }}
          >
            {column.render
              ? column.render(value, record, index)
              : String(value || "")}
          </div>
        );
      })}
    </div>
  );
}

export function VirtualizedTable<T extends TableRowData = TableRowData>({
  data,
  columns,
  rowHeight,
  height,
  locale,
  theme,
  testId = "virtualized-table",
}: VirtualizedTableProps<T>) {
  const itemData = useMemo(
    () => ({
      items: data,
      columns: columns.filter((col) => !col.hidden),
    }),
    [data, columns]
  );

  if (data.length === 0) {
    return (
      <div
        className={styles.virtualizedEmptyState}
        data-testid={`${testId}-empty`}
      >
        <p>{locale.noData}</p>
      </div>
    );
  }

  return (
    <div
      className={styles.virtualizedContainer}
      style={{
        borderColor: theme.borderColor,
        borderRadius: theme.borderRadius,
        boxShadow: theme.boxShadow,
        fontFamily: theme.fontFamily,
      }}
      data-testid={testId}
    >
      {/* Header */}
      <div className={styles.virtualizedHeader}>
        {itemData.columns.map((column) => (
          <div
            key={column.key}
            className={styles.virtualHeaderCell}
            style={{
              width: column.width || "auto",
              textAlign: column.align || "left",
              backgroundColor: theme.headerBg,
            }}
          >
            {column.title}
          </div>
        ))}
      </div>

      {/* Virtual List */}
      <List<RowData<T>>
        height={height}
        width="100%"
        itemCount={data.length}
        itemSize={rowHeight}
        itemData={itemData}
        className={styles.virtualizedList}
      >
        {Row}
      </List>
    </div>
  );
}
