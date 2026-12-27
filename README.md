# React Pro TableX

React Pro TableX is a configurable table component for React applications. It includes client-side sorting, search, column filters, pagination, row selection, CSV export, responsive cards, and optional row virtualization.

The package is published as [`react-pro-tablex`](https://www.npmjs.com/package/react-pro-tablex). It supports React 17, 18, and 19.

## Installation

```bash
npm install react-pro-tablex
```

## Quick start

```tsx
import Table, { type TableColumn } from "react-pro-tablex";

type Person = {
  id: number;
  name: string;
  department: string;
  email: string;
};

const columns: TableColumn<Person>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  {
    key: "department",
    title: "Department",
    dataIndex: "department",
    filterable: true,
    filterType: "select",
    filterOptions: [
      { label: "Design", value: "Design" },
      { label: "Engineering", value: "Engineering" },
    ],
  },
  { key: "email", title: "Email", dataIndex: "email", copyable: true },
];

const people: Person[] = [
  {
    id: 1,
    name: "Avery Chen",
    department: "Engineering",
    email: "avery.chen@example.com",
  },
  {
    id: 2,
    name: "Jordan Lee",
    department: "Design",
    email: "jordan.lee@example.com",
  },
];

export function PeopleTable() {
  return (
    <Table
      columns={columns}
      data={people}
      rowKey="id"
      title="People"
      globalSearch
      pagination={{ pageSize: 10 }}
    />
  );
}
```

## Features

- Sortable columns and global search.
- Text and select column filters.
- Client-side pagination, with an option to disable pagination.
- Optional row selection and row action buttons.
- CSV download and a custom export callback.
- Resizable and reorderable columns. Column widths and order are saved in local storage per table instance.
- Responsive card layout for narrow screens.
- Optional virtualization for large data arrays.
- Custom cell rendering, themes, and locale labels.

## Showcase

Run the interactive Storybook locally:

```bash
npm install
npm run demo
```

`npm run storybook` starts the same showcase. Available examples include the employee directory, row selection, row actions, pagination, responsive cards, a large virtualized dataset, loading and empty states, and a custom theme.

The repository includes a GitHub Actions workflow to deploy the showcase to GitHub Pages. Enable GitHub Actions as the Pages source in the repository settings; after deployment, the showcase is available at https://mohamed-aje.github.io/react-custom-table/.

## Common options

| Prop                       | Description                                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `columns`                  | Column definitions. Each column has a `key` and `title`; `dataIndex` can select a field or provide an accessor. |
| `data`                     | Array of row objects.                                                                                           |
| `rowKey`                   | Field name or function used to identify rows.                                                                   |
| `globalSearch`             | Enables the table-wide search input.                                                                            |
| `pagination`               | Configure page size and pagination controls, or pass `false` to show all filtered rows.                         |
| `rowSelection`             | Enable checkbox or radio selection and receive selection changes through `onChange`.                            |
| `actions`                  | Add action buttons to each row.                                                                                 |
| `exportConfig`             | Show a CSV export button and configure the filename or exported columns.                                        |
| `virtualization`           | Enable virtual rendering and configure its threshold and estimated row height.                                  |
| `resizable`, `reorderable` | Enable column resizing and drag-to-reorder behavior.                                                            |
| `theme`, `locale`          | Override table colors and interface labels.                                                                     |

Column definitions also support `sortable`, `filterable`, `filterType`, `filterOptions`, `render`, `copyable`, `width`, `minWidth`, `maxWidth`, and text alignment. See the exported `TableProps` and `TableColumn` types for the complete TypeScript API.

CSV export is enabled by providing `exportConfig` or an `onExport` callback. Set `permissions.export` to `false` to hide the export control.

## Development

Install dependencies, then run the checks:

```bash
npm ci
npm run lint
npm run type-check
npm test
npm run build
```

## License

MIT
