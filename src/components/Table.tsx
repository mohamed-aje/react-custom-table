import React, {
  useMemo,
  useState,
  useCallback,
  useEffect,
  useRef,
} from "react";
import {
  MdArrowUpward,
  MdArrowDownward,
  MdUnfoldMore,
  MdFilterList,
  MdClear,
  MdContentCopy,
  MdFileDownload,
  MdRefresh,
  MdCheckBox,
  MdCheckBoxOutlineBlank,
  MdIndeterminateCheckBox,
} from "react-icons/md";
import { Tooltip as ReactTooltip } from "react-tooltip";

import {
  TableProps,
  TableColumn,
  TableRowData,
  FilterConfig,
  defaultLocale,
  defaultTheme,
} from "../types";
import {
  useTableSort,
  useTableFilter,
  useTablePagination,
  useTableSelection,
  useLocalStorage,
  exportUtils,
  getNestedValue,
} from "../hooks";
import { Pagination } from "./Pagination";
import { ColumnFilter } from "./ColumnFilter";
import { MobileCard } from "./MobileCard";
import { VirtualizedTable } from "./VirtualizedTable";
import styles from "../styles/Table.module.css";

function Table<T extends TableRowData = TableRowData>({
  columns,
  data = [],
  title,
  loading = false,
  loadingComponent,
  pagination = { pageSize: 10, current: 1, showSizeChanger: true },
  sortConfig: initialSortConfig = [],
  multiSort = false,
  filterConfig: initialFilterConfig = [],
  globalSearch = true,
  searchPlaceholder,
  actions = [],
  rowSelection,
  rowKey = "id",
  rowClassName,
  rowStyle,
  tableStyle,
  containerStyle,
  theme = {},
  locale = {},
  exportConfig,
  virtualization = { enabled: false, threshold: 1000 },
  responsive = { xs: 576, sm: 768, md: 992, lg: 1200, xl: 1400 },
  mobileCardView = true,
  stickyHeader = false,
  stickyColumns = false,
  resizable = false,
  reorderable = false,
  emptyState,
  permissions = { read: true, write: true, delete: true, export: true },
  onSort,
  onFilter,
  onPaginationChange,
  onRowClick,
  onRowDoubleClick,
  onRowContextMenu,
  onColumnResize,
  onColumnReorder,
  onExport,
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedBy,
  "data-testid": testId = "react-pro-table",
  ...legacyProps
}: TableProps<T> & { columnDisplayNames?: Record<string, string> }) {
  // Merge with default configurations
  const mergedLocale = { ...defaultLocale, ...locale };
  const mergedTheme = { ...defaultTheme, ...theme };
  const themeStyles = {
    "--primary-color": mergedTheme.primaryColor,
    "--primary-hover-color": mergedTheme.primaryColor,
    "--border-color": mergedTheme.borderColor,
    "--header-bg-color": mergedTheme.headerBg,
    "--row-hover-bg-color": mergedTheme.rowHoverBg,
    "--selected-row-bg-color": mergedTheme.selectedRowBg,
  } as React.CSSProperties;

  const [columnWidths, setColumnWidths] = useLocalStorage<
    Record<string, number>
  >(`table-column-widths-${testId}`, {});
  const [columnOrder, setColumnOrder] = useLocalStorage<string[]>(
    `table-column-order-${testId}`,
    columns.map((col: TableColumn<T>) => col.key)
  );
  const [copiedCell, setCopiedCell] = useState<string | null>(null);
  const [filterVisible, setFilterVisible] = useState<Record<string, boolean>>(
    {}
  );
  const [isMobile, setIsMobile] = useState(false);
  const draggedColumnKey = useRef<string | null>(null);

  const { sortedData, sortConfig, handleSort } = useTableSort(
    data,
    initialSortConfig
  );

  const {
    filteredData,
    filterConfig,
    globalSearchTerm,
    handleFilter,
    clearFilter,
    clearAllFilters,
    setGlobalSearchTerm,
  } = useTableFilter(sortedData, initialFilterConfig);

  const {
    paginatedData,
    current,
    pageSize,
    totalPages,
    total,
    handlePageChange,
    handlePageSizeChange,
    resetPagination,
  } = useTablePagination(
    filteredData,
    pagination === false ? filteredData.length : pagination?.pageSize || 10
  );

  const selection = useTableSelection(
    paginatedData,
    rowKey,
    rowSelection?.type || "checkbox"
  );

  //Legacy props support for backward compatibility
  useEffect(() => {
    if (legacyProps.columnDisplayNames) {
      console.warn(
        "columnDisplayNames is deprecated. Use column titles instead."
      );
    }
  }, [legacyProps]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < (responsive.sm || 768));
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [responsive.sm]);

  // Sync selection with rowSelection onChange callback
  useEffect(() => {
    if (rowSelection?.onChange && selection) {
      rowSelection.onChange(selection.selectedKeys, selection.selectedRows);
    }
  }, [selection?.selectedKeys, selection?.selectedRows, rowSelection]);

  useEffect(() => {
    onPaginationChange?.({ current, pageSize });
  }, [current, pageSize, onPaginationChange]);

  //Column management
  const processedColumns = useMemo(() => {
    let processed: TableColumn<T>[] = columns.map((col: TableColumn<T>) => ({
      ...col,
      width: columnWidths[col.key] || col.width,
    }));

    //Apply column order if reorderable
    if (reorderable) {
      processed = columnOrder
        .map((key: string) =>
          processed.find((col: TableColumn<T>) => col.key === key)
        )
        .filter(Boolean) as TableColumn<T>[];
    }

    return processed.filter((col: TableColumn<T>) => !col.hidden);
  }, [columns, columnWidths, columnOrder, reorderable]);

  const handleSortClick = useCallback(
    (columnKey: string) => {
      handleSort(columnKey, multiSort);
      onSort?.(sortConfig);
    },
    [handleSort, multiSort, sortConfig, onSort]
  );

  const handleFilterChange = useCallback(
    (columnKey: string, value: any, type: FilterConfig["type"]) => {
      handleFilter(columnKey, value, type);
      resetPagination();
      onFilter?.(filterConfig);
    },
    [handleFilter, resetPagination, filterConfig, onFilter]
  );

  const handleCellCopy = useCallback(async (value: any, cellKey: string) => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(String(value));
      setCopiedCell(cellKey);
      setTimeout(() => setCopiedCell(null), 2000);
    } catch (error) {
      console.warn("Failed to copy to clipboard:", error);
    }
  }, []);

  const handleExportData = useCallback(() => {
    if (!onExport) {
      // Default CSV export
      const exportColumns =
        exportConfig?.columns ||
        processedColumns.map((col: TableColumn<T>) => col.key);
      const exportHeaders = exportColumns.map((key: string) => {
        const column = processedColumns.find(
          (col: TableColumn<T>) => col.key === key
        );
        return column?.title || key;
      });

      const csvContent = exportUtils.toCSV(
        exportConfig?.transformer
          ? exportConfig.transformer(filteredData)
          : filteredData,
        exportColumns,
        exportHeaders
      );

      exportUtils.downloadCSV(
        csvContent,
        exportConfig?.filename || "table-data.csv"
      );
    } else {
      onExport?.(filteredData, exportConfig || {});
    }
  }, [onExport, exportConfig, processedColumns, filteredData]);

  const handleColumnResize = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>, column: TableColumn<T>) => {
      if (!resizable && !column.resizable) return;

      event.preventDefault();
      event.stopPropagation();

      const startX = event.clientX;
      const startWidth =
        columnWidths[column.key] ??
        event.currentTarget.parentElement?.getBoundingClientRect().width ??
        0;
      let width = startWidth;

      const handleMouseMove = (moveEvent: MouseEvent) => {
        width = Math.max(
          column.minWidth ?? 40,
          Math.min(
            column.maxWidth ?? Number.POSITIVE_INFINITY,
            startWidth + moveEvent.clientX - startX
          )
        );
        setColumnWidths((previous) => ({
          ...previous,
          [column.key]: width,
        }));
      };

      const handleMouseUp = () => {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
        onColumnResize?.(column.key, width);
      };

      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    },
    [columnWidths, onColumnResize, resizable, setColumnWidths]
  );

  // Render helpers
  const renderSortIcon = (column: TableColumn<T>) => {
    if (!column.sortable) return null;

    const sortState = sortConfig.find((config) => config.key === column.key);

    if (!sortState) {
      return <MdUnfoldMore className={styles.sortIcon} />;
    }

    return sortState.direction === "asc" ? (
      <MdArrowUpward
        className={`${styles.sortIcon} ${styles.sortIconActive}`}
      />
    ) : (
      <MdArrowDownward
        className={`${styles.sortIcon} ${styles.sortIconActive}`}
      />
    );
  };

  const renderCellContent = (
    value: any,
    record: T,
    column: TableColumn<T>,
    index: number
  ) => {
    // Custom render function
    if (column.render) {
      return column.render(value, record, index);
    }

    // Copyable cell
    if (column.copyable) {
      const cellKey = `${getRowKey(record, index)}-${column.key}`;
      const isCopied = copiedCell === cellKey;

      return (
        <div className={styles.copyableCell}>
          <span
            onClick={() => handleCellCopy(value, cellKey)}
            className={styles.copyableContent}
            data-tooltip-id={`copy-tooltip-${cellKey}`}
            data-tooltip-content={
              isCopied ? mergedLocale.copied : mergedLocale.copyTooltip
            }
          >
            {String(value || "")}
          </span>
          <MdContentCopy
            className={styles.copyIcon}
            onClick={() => handleCellCopy(value, cellKey)}
          />
          <ReactTooltip id={`copy-tooltip-${cellKey}`} />
        </div>
      );
    }

    return <span>{String(value || "")}</span>;
  };

  const renderHeaderCell = (column: TableColumn<T>) => (
    <th
      key={column.key}
      className={`${styles.tableHeader} ${stickyColumns && column.fixed ? styles.stickyColumn : ""}`}
      draggable={reorderable}
      onDragStart={() => {
        draggedColumnKey.current = column.key;
      }}
      onDragOver={(event) => {
        if (reorderable) event.preventDefault();
      }}
      onDrop={(event) => {
        event.preventDefault();
        const sourceKey = draggedColumnKey.current;
        draggedColumnKey.current = null;
        if (!reorderable || !sourceKey || sourceKey === column.key) return;

        const nextOrder = columnOrder.filter((key) =>
          processedColumns.some((item) => item.key === key)
        );
        const sourceIndex = nextOrder.indexOf(sourceKey);
        const targetIndex = nextOrder.indexOf(column.key);
        if (sourceIndex < 0 || targetIndex < 0) return;

        nextOrder.splice(sourceIndex, 1);
        nextOrder.splice(targetIndex, 0, sourceKey);
        setColumnOrder(nextOrder);
        onColumnReorder?.(
          nextOrder
            .map((key) => processedColumns.find((item) => item.key === key))
            .filter((item): item is TableColumn<T> => item !== undefined)
        );
      }}
      style={{
        width: column.width,
        minWidth: column.minWidth,
        maxWidth: column.maxWidth,
        textAlign: column.align || "left",
        ...column.headerStyle,
      }}
      onClick={() => column.sortable && handleSortClick(column.key)}
    >
      <div className={styles.headerContent}>
        <span className={styles.headerTitle}>{column.title}</span>
        {renderSortIcon(column)}
        {column.filterable && (
          <button
            type="button"
            className={styles.filterButton}
            aria-label={`Filter ${column.title}`}
            aria-expanded={Boolean(filterVisible[column.key])}
            onClick={(e) => {
              e.stopPropagation();
              setFilterVisible((prev) => ({
                ...prev,
                [column.key]: !prev[column.key],
              }));
            }}
          >
            <MdFilterList
              className={`${styles.filterIcon} ${filterConfig.some((f) => f.key === column.key) ? styles.filterIconActive : ""}`}
            />
          </button>
        )}
      </div>
      {filterVisible[column.key] && (
        <ColumnFilter
          column={column}
          value={filterConfig.find((f) => f.key === column.key)?.value}
          onChange={(value) =>
            handleFilterChange(column.key, value, column.filterType || "text")
          }
          onClear={() => clearFilter(column.key)}
          locale={mergedLocale}
        />
      )}
      {(resizable || column.resizable) && (
        <button
          type="button"
          className={styles.columnResizeHandle}
          aria-label={`Resize ${column.title} column`}
          onMouseDown={(event) => handleColumnResize(event, column)}
          onClick={(event) => event.stopPropagation()}
        />
      )}
    </th>
  );

  const renderBodyCell = (record: T, column: TableColumn<T>, index: number) => {
    const value = column.dataIndex
      ? typeof column.dataIndex === "function"
        ? column.dataIndex(record, index)
        : getNestedValue(record, column.dataIndex)
      : record[column.key];

    return (
      <td
        key={column.key}
        className={`${styles.tableCell} ${stickyColumns && column.fixed ? styles.stickyColumn : ""}`}
        style={{
          textAlign: column.align || "left",
          ...column.cellStyle,
        }}
      >
        {renderCellContent(value, record, column, index)}
      </td>
    );
  };

  const getRowKey = (record: T, index: number): string | number => {
    return typeof rowKey === "function"
      ? rowKey(record, index)
      : record[rowKey] || index;
  };

  const renderSelectionColumn = () => {
    if (!rowSelection) return null;

    return (
      <th className={styles.tableHeader}>
        {rowSelection.type === "checkbox" && (
          <div
            className={styles.checkboxContainer}
            role="checkbox"
            aria-checked={
              selection.isAllSelected
                ? "true"
                : selection.isIndeterminate
                  ? "mixed"
                  : "false"
            }
            tabIndex={0}
            onClick={() => selection.handleSelectAll(!selection.isAllSelected)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                selection.handleSelectAll(!selection.isAllSelected);
              }
            }}
          >
            {selection.isAllSelected ? (
              <MdCheckBox className={styles.checkbox} />
            ) : selection.isIndeterminate ? (
              <MdIndeterminateCheckBox className={styles.checkbox} />
            ) : (
              <MdCheckBoxOutlineBlank className={styles.checkbox} />
            )}
          </div>
        )}
      </th>
    );
  };

  const renderSelectionCell = (record: T, index: number) => {
    if (!rowSelection) return null;

    const isSelected = selection.isSelected(record, index);
    const checkboxProps = rowSelection.getCheckboxProps?.(record) || {};

    return (
      <td className={styles.tableCell}>
        <div
          className={styles.checkboxContainer}
          role="checkbox"
          aria-checked={isSelected ? "true" : "false"}
          aria-disabled={checkboxProps.disabled || false}
          tabIndex={checkboxProps.disabled ? -1 : 0}
          onClick={() =>
            !checkboxProps.disabled &&
            selection.handleSelect(record, index, !isSelected)
          }
          onKeyDown={(e) => {
            if (
              !checkboxProps.disabled &&
              (e.key === "Enter" || e.key === " ")
            ) {
              e.preventDefault();
              selection.handleSelect(record, index, !isSelected);
            }
          }}
        >
          {isSelected ? (
            <MdCheckBox
              className={`${styles.checkbox} ${checkboxProps.disabled ? styles.disabled : ""}`}
            />
          ) : (
            <MdCheckBoxOutlineBlank
              className={`${styles.checkbox} ${checkboxProps.disabled ? styles.disabled : ""}`}
            />
          )}
        </div>
      </td>
    );
  };

  // Don't render if no read permission
  if (!permissions.read) {
    return (
      <div
        className={styles.noPermission}
        data-testid={`${testId}-no-permission`}
      >
        {mergedLocale.noPermission}
      </div>
    );
  }

  // Loading state
  if (loading) {
    return (
      <div
        className={styles.loadingContainer}
        data-testid={`${testId}-loading`}
      >
        {loadingComponent || (
          <div className={styles.loadingSpinner}>
            <MdRefresh className={styles.spinner} />
            <span>{mergedLocale.loading}</span>
          </div>
        )}
      </div>
    );
  }

  // Mobile card view
  if (isMobile && mobileCardView) {
    return (
      <MobileCard
        data={paginatedData}
        columns={processedColumns}
        actions={actions}
        selection={rowSelection ? selection : undefined}
        locale={mergedLocale}
        theme={mergedTheme}
        onRowClick={onRowClick}
        testId={testId}
      />
    );
  }

  // Virtualized table for large datasets
  if (
    virtualization.enabled &&
    filteredData.length >= (virtualization.threshold || 1000)
  ) {
    return (
      <VirtualizedTable
        data={filteredData}
        columns={processedColumns}
        rowHeight={virtualization.estimatedRowHeight || 50}
        height={600}
        locale={mergedLocale}
        theme={mergedTheme}
        testId={testId}
      />
    );
  }

  const displayData = pagination === false ? filteredData : paginatedData;

  return (
    <div
      className={styles.tableContainer}
      style={{
        ...containerStyle,
        borderColor: mergedTheme.borderColor,
        borderRadius: mergedTheme.borderRadius,
        boxShadow: mergedTheme.boxShadow,
        fontFamily: mergedTheme.fontFamily,
        ...themeStyles,
      }}
      data-testid={testId}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
    >
      {/* Header Section */}
      <div className={styles.containerHeader}>
        {title && <h2 className={styles.tableTitle}>{title}</h2>}

        <div className={styles.tableControls}>
          {globalSearch && (
            <div className={styles.globalSearch}>
              <input
                type="text"
                placeholder={
                  searchPlaceholder || mergedLocale.filterPlaceholder
                }
                value={globalSearchTerm}
                onChange={(e) => setGlobalSearchTerm(e.target.value)}
                className={styles.searchInput}
                data-testid={`${testId}-global-search`}
              />
              {globalSearchTerm && (
                <MdClear
                  className={styles.clearSearchButton}
                  onClick={() => setGlobalSearchTerm("")}
                />
              )}
            </div>
          )}

          {(filterConfig.length > 0 || globalSearchTerm) && (
            <button
              className={styles.clearFiltersButton}
              onClick={clearAllFilters}
              data-testid={`${testId}-clear-filters`}
            >
              <MdClear /> Clear Filters
            </button>
          )}

          {permissions.export && (exportConfig || onExport) && (
            <button
              className={styles.exportButton}
              onClick={handleExportData}
              data-testid={`${testId}-export`}
            >
              <MdFileDownload /> {mergedLocale.exportCSV}
            </button>
          )}
        </div>
      </div>

      {/* Table Section */}
      {displayData.length > 0 ? (
        <div className={styles.tableWrapper}>
          <table
            className={`${styles.table} ${stickyHeader ? styles.stickyHeader : ""}`}
            style={tableStyle}
          >
            <thead>
              <tr>
                {renderSelectionColumn()}
                {processedColumns.map(renderHeaderCell)}
                {actions.length > 0 && (
                  <th className={styles.tableHeader}>Actions</th>
                )}
              </tr>
            </thead>
            <tbody>
              {displayData.map((record, index) => (
                <tr
                  key={getRowKey(record as T, index)}
                  className={`${styles.tableRow} ${
                    typeof rowClassName === "function"
                      ? rowClassName(record as T, index)
                      : rowClassName || ""
                  } ${selection?.isSelected(record, index) ? styles.selectedRow : ""}`}
                  style={
                    typeof rowStyle === "function"
                      ? rowStyle(record as T, index)
                      : rowStyle
                  }
                  onClick={(e) => onRowClick?.(record as T, index, e)}
                  onDoubleClick={(e) =>
                    onRowDoubleClick?.(record as T, index, e)
                  }
                  onContextMenu={(e) =>
                    onRowContextMenu?.(record as T, index, e)
                  }
                >
                  {renderSelectionCell(record as T, index)}
                  {processedColumns.map((column: TableColumn<T>) =>
                    renderBodyCell(record as T, column, index)
                  )}
                  {actions.length > 0 && (
                    <td className={styles.tableCell}>
                      <div className={styles.actionsContainer}>
                        {actions.map((action) => (
                          <button
                            key={action.key}
                            className={`${styles.actionButton} ${styles[`actionButton${action.type || "default"}`]}`}
                            onClick={() => action.onClick(record, index)}
                            disabled={
                              typeof action.disabled === "function"
                                ? action.disabled(record, index)
                                : action.disabled
                            }
                            title={action.tooltip}
                            data-testid={`${testId}-action-${action.key}`}
                          >
                            {action.icon}
                            {action.label}
                          </button>
                        ))}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className={styles.emptyState} data-testid={`${testId}-empty`}>
          {emptyState || (
            <div className={styles.emptyStateContent}>
              <MdFilterList className={styles.emptyStateIcon} />
              <p>{mergedLocale.noData}</p>
            </div>
          )}
        </div>
      )}

      {/* Pagination */}
      {pagination !== false && total > (pagination.pageSize || 10) && (
        <Pagination
          current={current}
          total={total}
          pageSize={pageSize}
          totalPages={totalPages}
          onChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          showSizeChanger={pagination.showSizeChanger}
          showQuickJumper={pagination.showQuickJumper}
          showTotal={pagination.showTotal}
          locale={mergedLocale}
          testId={`${testId}-pagination`}
        />
      )}
    </div>
  );
}

export default Table;
