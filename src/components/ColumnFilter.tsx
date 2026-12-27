import React, { useState } from "react";
import { MdClose, MdCheck } from "react-icons/md";
import { TableColumn, LocaleConfig } from "../types";
import styles from "../styles/ColumnFilter.module.css";

export interface ColumnFilterProps<T = any> {
  column: TableColumn<T>;
  value: any;
  onChange: (value: any) => void;
  onClear: () => void;
  locale: LocaleConfig;
}

export const ColumnFilter: React.FC<ColumnFilterProps> = ({
  column,
  value,
  onChange,
  onClear,
  locale,
}) => {
  const [localValue, setLocalValue] = useState(value || "");
  const [dateRange, setDateRange] = useState<[string, string]>(
    Array.isArray(value) && value.length === 2
      ? (value as [string, string])
      : ["", ""]
  );

  const handleApply = () => {
    if (column.filterType === "dateRange") {
      onChange(dateRange.every((date) => date) ? dateRange : null);
    } else {
      onChange(localValue || null);
    }
  };

  const handleClear = () => {
    setLocalValue("");
    setDateRange(["", ""]);
    onClear();
  };

  const renderFilterInput = () => {
    switch (column.filterType) {
      case "select":
        return (
          <select
            aria-label={`Filter ${column.title}`}
            value={localValue}
            onChange={(e) => setLocalValue(e.target.value)}
            className={styles.filterSelect}
          >
            <option value="">{locale.clearFilter}</option>
            {column.filterOptions?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case "number":
        return (
          <input
            type="number"
            aria-label={`Filter ${column.title}`}
            value={localValue}
            onChange={(e) => setLocalValue(e.target.value)}
            placeholder={locale.filterPlaceholder}
            className={styles.filterInput}
          />
        );

      case "dateRange":
        return (
          <div className={styles.dateRangeContainer}>
            <input
              type="date"
              aria-label={`${column.title} start date filter`}
              value={dateRange[0]}
              onChange={(e) => setDateRange([e.target.value, dateRange[1]])}
              className={styles.dateInput}
            />
            <span className={styles.dateSeparator}>to</span>
            <input
              type="date"
              aria-label={`${column.title} end date filter`}
              value={dateRange[1]}
              onChange={(e) => setDateRange([dateRange[0], e.target.value])}
              className={styles.dateInput}
            />
          </div>
        );

      default:
        return (
          <input
            type="text"
            aria-label={`Filter ${column.title}`}
            value={localValue}
            onChange={(e) => setLocalValue(e.target.value)}
            placeholder={`${locale.filterPlaceholder} ${column.title.toLowerCase()}...`}
            className={styles.filterInput}
          />
        );
    }
  };

  return (
    <div
      className={styles.filterContainer}
      onClick={(e) => e.stopPropagation()}
    >
      <div className={styles.filterContent}>
        {renderFilterInput()}

        <div className={styles.filterActions}>
          <button
            type="button"
            aria-label={`Apply ${column.title} filter`}
            onClick={handleApply}
            className={styles.applyButton}
            title="Apply Filter"
          >
            <MdCheck size={18} />
          </button>
          <button
            type="button"
            aria-label={`Clear ${column.title} filter`}
            onClick={handleClear}
            className={styles.clearButton}
            title={locale.clearFilter}
          >
            <MdClose size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
