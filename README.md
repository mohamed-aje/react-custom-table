# 📊 React Pro TableX

A **professional-grade, highly customizable** React table component with advanced features including **TypeScript support, virtualization, sorting, filtering, pagination, mobile responsiveness, and accessibility**.

[![npm version](https://badge.fury.io/js/react-pro-tablex.svg)](https://badge.fury.io/js/react-pro-tablex)
[![TypeScript](https://img.shields.io/badge/%3C%2F%3E-TypeScript-%230074c1.svg)](http://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## ✨ Features

### 🎯 Core Features

- 📊 **TypeScript Support** - Full type safety with comprehensive interfaces
- ⚡ **Virtualization** - Handle 10,000+ rows with smooth performance
- 🔄 **Advanced Sorting** - Multi-column sorting with custom sort functions
- 🔍 **Advanced Filtering** - Column-specific filters, global search, date ranges
- 📱 **Mobile Responsive** - Card view for mobile, horizontal scroll for tablets
- 🎨 **Theming System** - CSS custom properties, dark mode, custom themes
- ♿ **Accessibility** - WCAG 2.1 AA compliant with keyboard navigation
- 📄 **Pagination** - Server-side or client-side with customizable options

### 🔧 Advanced Features

- 🎛️ **Column Management** - Resizable, reorderable, hideable columns
- ✅ **Row Selection** - Single or multi-select with custom validation
- 🔗 **Action Buttons** - Customizable actions with permissions
- 📋 **Copy to Clipboard** - One-click copying for designated cells
- 📤 **Export** - CSV export with custom formatters
- 💾 **State Persistence** - LocalStorage integration for user preferences
- 🌐 **Internationalization** - Full i18n support with custom locales

---

## 📦 Installation

```bash
npm install react-pro-tablex
# or
yarn add react-pro-tablex
```

---

## 🚀 Quick Start

### Basic Usage

```tsx
import React from "react";
import { Table, TableColumn } from "react-pro-tablex";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive";
}

const columns: TableColumn<User>[] = [
  {
    key: "id",
    title: "ID",
    dataIndex: "id",
    width: 80,
    sortable: true,
  },
  {
    key: "name",
    title: "Name",
    dataIndex: "name",
    sortable: true,
    filterable: true,
    copyable: true,
  },
  {
    key: "email",
    title: "Email",
    dataIndex: "email",
    filterable: true,
    copyable: true,
  },
  {
    key: "role",
    title: "Role",
    dataIndex: "role",
    filterable: true,
    filterType: "select",
    filterOptions: [
      { label: "Admin", value: "admin" },
      { label: "User", value: "user" },
      { label: "Guest", value: "guest" },
    ],
  },
];

const data: User[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "admin",
    status: "active",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "user",
    status: "active",
  },
];

function UserTable() {
  return (
    <Table<User>
      columns={columns}
      data={data}
      title="Users Management"
      pagination={{
        pageSize: 10,
        showSizeChanger: true,
      }}
      globalSearch={true}
      searchPlaceholder="Search users..."
      actions={[
        {
          key: "edit",
          label: "Edit",
          onClick: (record) => console.log("Edit:", record),
          type: "primary",
        },
        {
          key: "delete",
          label: "Delete",
          onClick: (record) => console.log("Delete:", record),
          type: "danger",
        },
      ]}
      exportConfig={{
        filename: "users.csv",
      }}
    />
  );
}

export default UserTable;
```

---

## 🎨 API Reference

### **TableProps<T>**

| Prop                | Type                                 | Default       | Description                  |
| ------------------- | ------------------------------------ | ------------- | ---------------------------- |
| `columns`           | `TableColumn<T>[]`                   | **required**  | Column definitions           |
| `data`              | `T[]`                                | **required**  | Table data array             |
| `title`             | `string`                             | -             | Table title                  |
| `loading`           | `boolean`                            | `false`       | Loading state                |
| `pagination`        | `false \| Partial<PaginationConfig>` | -             | Pagination configuration     |
| `globalSearch`      | `boolean`                            | `false`       | Enable global search         |
| `searchPlaceholder` | `string`                             | `'Search...'` | Search input placeholder     |
| `actions`           | `ActionConfig<T>[]`                  | -             | Row action buttons           |
| `rowSelection`      | `object`                             | -             | Row selection configuration  |
| `exportConfig`      | `ExportConfig<T>`                    | -             | Export settings              |
| `theme`             | `Partial<ThemeConfig>`               | -             | Custom theme                 |
| `locale`            | `Partial<LocaleConfig>`              | -             | Internationalization         |
| `virtualization`    | `Partial<VirtualizationConfig>`      | -             | Virtualization settings      |
| `responsive`        | `boolean`                            | `true`        | Mobile responsive mode       |
| `stickyHeader`      | `boolean`                            | `false`       | Sticky table header          |
| `containerStyle`    | `CSSProperties`                      | -             | Container styles             |
| `className`         | `string`                             | -             | Custom CSS class             |
| `testId`            | `string`                             | -             | Data-testid attribute        |
| `ariaLabel`         | `string`                             | -             | ARIA label for accessibility |

### **TableColumn<T>**

| Property        | Type                                            | Description               |
| --------------- | ----------------------------------------------- | ------------------------- |
| `key`           | `string`                                        | Unique column identifier  |
| `title`         | `string`                                        | Column header text        |
| `dataIndex`     | `string \| function`                            | Data accessor             |
| `render`        | `function`                                      | Custom cell renderer      |
| `width`         | `string \| number`                              | Column width              |
| `sortable`      | `boolean`                                       | Enable sorting            |
| `sorter`        | `function`                                      | Custom sort function      |
| `filterable`    | `boolean`                                       | Enable filtering          |
| `filterType`    | `'text' \| 'select' \| 'dateRange' \| 'number'` | Filter type               |
| `filterOptions` | `{label: string, value: any}[]`                 | Options for select filter |
| `copyable`      | `boolean`                                       | Enable copy to clipboard  |
| `align`         | `'left' \| 'center' \| 'right'`                 | Text alignment            |
| `fixed`         | `'left' \| 'right'`                             | Fixed column position     |
| `hidden`        | `boolean`                                       | Hide column               |

---

## 🌍 Internationalization

Customize labels for different languages using the `locale` prop:

```tsx
<Table
  data={data}
  columns={columns}
  locale={{
    filterPlaceholder: "Filtrar...",
    noData: "No hay datos",
    loading: "Cargando...",
    itemsPerPage: "Elementos por página",
    exportCSV: "Exportar CSV",
    pagination: {
      previous: "Anterior",
      next: "Siguiente",
      page: "Página",
      total: "Total",
    },
  }}
/>
```

---

## 🎨 Theming & Styling

Customize the table appearance with CSS variables or the `theme` prop:

```tsx
<Table
  data={data}
  columns={columns}
  theme={{
    primaryColor: "#3b82f6",
    borderColor: "#e5e7eb",
    headerBg: "#f9fafb",
    rowHoverBg: "#f3f4f6",
  }}
  containerStyle={{
    borderRadius: "12px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  }}
/>
```

---

## 📤 CSV Export

Enable data export with the `exportConfig` prop:

```tsx
<Table
  data={data}
  columns={columns}
  exportConfig={{
    filename: "my-data.csv",
    columns: ["name", "email", "status"],
    includeHeader: true,
  }}
/>
```

---

## 🔥 Advanced Examples

### With Row Selection

```tsx
const [selectedKeys, setSelectedKeys] = useState<(string | number)[]>([]);

<Table
  data={data}
  columns={columns}
  rowSelection={{
    type: "checkbox",
    selectedKeys,
    onChange: (keys, rows) => {
      setSelectedKeys(keys);
      console.log("Selected:", rows);
    },
  }}
/>;
```

### With Virtualization (10,000+ Rows)

```tsx
<Table
  data={largeDataset}
  columns={columns}
  virtualization={{
    enabled: true,
    estimatedRowHeight: 48,
    overscan: 5,
  }}
/>
```

### With Custom Filters

```tsx
const columns: TableColumn<User>[] = [
  {
    key: "status",
    title: "Status",
    dataIndex: "status",
    filterable: true,
    filterType: "select",
    filterOptions: [
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" },
    ],
  },
  {
    key: "createdAt",
    title: "Created",
    dataIndex: "createdAt",
    filterable: true,
    filterType: "dateRange",
  },
];
```

---

## 💜 License

This project is licensed under the **MIT License**.

---

## 🛠️ Contributing

Pull requests and feature suggestions are welcome!  
Feel free to fork the repository and create a PR.

---

## 📩 Support & Feedback

If you encounter any issues or have questions, open an **issue** on GitHub.

🔗 **GitHub Repository:** [https://github.com/mohamed-aje/react-custom-table](https://github.com/mohamed-aje/react-custom-table)
