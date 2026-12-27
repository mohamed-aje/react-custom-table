import { useCallback, useMemo, useState } from "react";
import type { ActionConfig, TableColumn, TableRowData } from "../../src/types";
import Table from "../../src/components/Table";
import type { Meta, StoryObj } from "@storybook/react-vite";

const members: TableRowData[] = [
  {
    id: 101,
    name: "Avery Chen",
    department: "Engineering",
    email: "avery.chen@example.com",
    status: "Active",
  },
  {
    id: 102,
    name: "Jordan Lee",
    department: "Design",
    email: "jordan.lee@example.com",
    status: "Active",
  },
  {
    id: 103,
    name: "Morgan Patel",
    department: "Operations",
    email: "morgan.patel@example.com",
    status: "On leave",
  },
  {
    id: 104,
    name: "Riley Brooks",
    department: "Engineering",
    email: "riley.brooks@example.com",
    status: "Active",
  },
  {
    id: 105,
    name: "Casey Nguyen",
    department: "Finance",
    email: "casey.nguyen@example.com",
    status: "Active",
  },
  {
    id: 106,
    name: "Taylor Reed",
    department: "Design",
    email: "taylor.reed@example.com",
    status: "On leave",
  },
  {
    id: 107,
    name: "Cameron Diaz",
    department: "Operations",
    email: "cameron.diaz@example.com",
    status: "Active",
  },
  {
    id: 108,
    name: "Quinn Shah",
    department: "Engineering",
    email: "quinn.shah@example.com",
    status: "Active",
  },
  {
    id: 109,
    name: "Jamie Park",
    department: "Finance",
    email: "jamie.park@example.com",
    status: "Active",
  },
  {
    id: 110,
    name: "Drew Wilson",
    department: "Design",
    email: "drew.wilson@example.com",
    status: "Active",
  },
  {
    id: 111,
    name: "Skyler Adams",
    department: "Operations",
    email: "skyler.adams@example.com",
    status: "On leave",
  },
  {
    id: 112,
    name: "Robin Flores",
    department: "Engineering",
    email: "robin.flores@example.com",
    status: "Active",
  },
];

const memberColumns: TableColumn[] = [
  { key: "id", title: "ID", dataIndex: "id", width: 80, sortable: true },
  {
    key: "name",
    title: "Name",
    dataIndex: "name",
    sortable: true,
    filterable: true,
  },
  {
    key: "department",
    title: "Department",
    dataIndex: "department",
    sortable: true,
    filterable: true,
    filterType: "select",
    filterOptions: [
      { label: "Design", value: "Design" },
      { label: "Engineering", value: "Engineering" },
      { label: "Finance", value: "Finance" },
      { label: "Operations", value: "Operations" },
    ],
  },
  { key: "email", title: "Email", dataIndex: "email", copyable: true },
  {
    key: "status",
    title: "Status",
    dataIndex: "status",
    filterable: true,
    filterType: "select",
    filterOptions: [
      { label: "Active", value: "Active" },
      { label: "On leave", value: "On leave" },
    ],
    render: (value) => {
      const active = value === "Active";
      return (
        <span
          style={{
            background: active ? "#ecfdf3" : "#fff7ed",
            borderRadius: 999,
            color: active ? "#067647" : "#b54708",
            display: "inline-block",
            fontSize: 12,
            fontWeight: 600,
            padding: "3px 9px",
          }}
        >
          {String(value)}
        </span>
      );
    },
  },
];

const requests: TableRowData[] = [
  {
    id: "REQ-2408",
    subject: "Update billing address",
    owner: "Avery Chen",
    priority: "Normal",
  },
  {
    id: "REQ-2407",
    subject: "Add team member",
    owner: "Jordan Lee",
    priority: "High",
  },
  {
    id: "REQ-2406",
    subject: "Review access request",
    owner: "Morgan Patel",
    priority: "Normal",
  },
  {
    id: "REQ-2405",
    subject: "Replace laptop",
    owner: "Riley Brooks",
    priority: "Low",
  },
];

const requestColumns: TableColumn[] = [
  { key: "id", title: "Request", dataIndex: "id", sortable: true },
  { key: "subject", title: "Subject", dataIndex: "subject", sortable: true },
  { key: "owner", title: "Owner", dataIndex: "owner" },
  { key: "priority", title: "Priority", dataIndex: "priority" },
];

const meta = {
  title: "Table/Showcase",
  component: Table,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
} satisfies Meta<typeof Table>;

type Story = StoryObj<typeof meta>;

export const Directory: Story = {
  name: "Employee directory",
  args: {
    columns: memberColumns,
    data: members,
    title: "Team directory",
    globalSearch: true,
    searchPlaceholder: "Search people...",
    pagination: { pageSize: 10, showSizeChanger: true, showTotal: true },
    exportConfig: { filename: "team-directory.csv" },
    resizable: true,
    reorderable: true,
    stickyHeader: true,
    rowKey: "id",
  },
};

function SelectionExample() {
  const [selectedCount, setSelectedCount] = useState(0);
  const onChange = useCallback((keys: (string | number)[]) => {
    setSelectedCount(keys.length);
  }, []);
  const rowSelection = useMemo(
    () => ({
      type: "checkbox" as const,
      selectedKeys: [] as (string | number)[],
      onChange,
    }),
    [onChange]
  );

  return (
    <div>
      <p aria-live="polite" style={{ color: "#475467", margin: "0 0 16px" }}>
        {selectedCount} {selectedCount === 1 ? "person" : "people"} selected
      </p>
      <Table
        columns={memberColumns.slice(0, 3)}
        data={members.slice(0, 6)}
        globalSearch={false}
        pagination={false}
        rowKey="id"
        rowSelection={rowSelection}
      />
    </div>
  );
}

export const RowSelection: Story = {
  name: "Row selection",
  render: () => <SelectionExample />,
};

function RequestActionsExample() {
  const [message, setMessage] = useState("Choose a request to review.");
  const actions = useMemo<ActionConfig[]>(
    () => [
      {
        key: "review",
        label: "Review",
        type: "primary",
        onClick: (record) =>
          setMessage(`Reviewing ${record.id}: ${record.subject}`),
      },
    ],
    []
  );

  return (
    <div>
      <p aria-live="polite" style={{ color: "#475467", margin: "0 0 16px" }}>
        {message}
      </p>
      <Table
        columns={requestColumns}
        data={requests}
        actions={actions}
        globalSearch={false}
        pagination={false}
        rowKey="id"
      />
    </div>
  );
}

export const RowActions: Story = {
  name: "Row actions",
  render: () => <RequestActionsExample />,
};

export const Pagination: Story = {
  name: "Pagination",
  args: {
    columns: memberColumns.slice(0, 4),
    data: members,
    title: "Team members",
    globalSearch: false,
    pagination: { pageSize: 4, showSizeChanger: false, showTotal: true },
    rowKey: "id",
  },
};

export const MobileCards: Story = {
  name: "Responsive cards",
  args: {
    columns: memberColumns.slice(0, 4),
    data: members.slice(0, 5),
    responsive: { sm: 1200 },
    mobileCardView: true,
    globalSearch: false,
    pagination: false,
    rowKey: "id",
  },
};

export const VirtualizedDataset: Story = {
  name: "Large dataset",
  args: {
    columns: memberColumns.slice(0, 4),
    data: Array.from({ length: 1500 }, (_, index) => ({
      id: index + 1,
      name: `Team member ${index + 1}`,
      department: ["Engineering", "Design", "Operations", "Finance"][index % 4],
      email: `member${index + 1}@example.com`,
    })),
    virtualization: {
      enabled: true,
      threshold: 100,
      estimatedRowHeight: 48,
      overscan: 5,
    },
    rowKey: "id",
  },
};

export const LoadingState: Story = {
  name: "Loading state",
  args: {
    columns: memberColumns,
    data: members,
    loading: true,
  },
};

export const EmptyState: Story = {
  name: "Empty state",
  args: {
    columns: memberColumns,
    data: [],
    title: "Team directory",
    globalSearch: false,
  },
};

export const CustomTheme: Story = {
  name: "Custom theme",
  args: {
    columns: memberColumns.slice(0, 4),
    data: members.slice(0, 5),
    title: "Team directory",
    globalSearch: false,
    pagination: false,
    theme: {
      primaryColor: "#6941c6",
      borderColor: "#d0d5dd",
      headerBg: "#f4f3ff",
      rowHoverBg: "#f9f5ff",
      selectedRowBg: "#f4ebff",
      borderRadius: "10px",
    },
  },
};

export default meta;
