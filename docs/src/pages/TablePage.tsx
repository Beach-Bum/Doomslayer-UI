import { useTheme } from '../theme';
import { ComponentDemo, PropsTable, CodeBlock } from '../components';
import { DSTable } from '../ds-components';

export function TablePage() {
  const { colors, spacing } = useTheme();

  const agentData = [
    {
      name: 'InferenceAgent-v1',
      agentId: 'agent_abc123xyz789',
      service: 'inference',
      price: '0.25 USDC/request',
    },
    {
      name: 'ResearchAgent-v2',
      agentId: 'agent_def456uvw012',
      service: 'research',
      price: '0.50 USDC/request',
    },
    {
      name: 'AnalyticsAgent-v1',
      agentId: 'agent_ghi789rst345',
      service: 'analytics',
      price: '0.35 USDC/request',
    },
    {
      name: 'RouterAgent-v3',
      agentId: 'agent_jkl012xyz678',
      service: 'routing',
      price: '0.10 USDC/request',
    },
  ];

  const columns = [
    {
      title: 'Name',
      width: 30,
      role: 'name',
      bold: true,
    },
    {
      title: 'Agent ID',
      width: 35,
      role: 'agentId',
      color: colors.cyan,
    },
    {
      title: 'Service',
      width: 18,
      role: 'service',
      color: colors.blue,
    },
    {
      title: 'Price',
      width: 17,
      role: 'price',
      color: colors.yellow,
    },
  ];

  const tableProps = [
    {
      name: 'columns',
      type: 'ColumnDef[]',
      description:
        'Array of column definitions. Each has: title (string), width (percent), role (data key), and optional color, bold styling',
    },
    {
      name: 'data',
      type: 'Record<string, string>[]',
      description: 'Array of row objects. Keys must match column role values. Values are displayed as strings',
    },
  ];

  const qmlCode = `import Logos.Doomslayer 1.0

DSTable {
  columns: [
    { title: "Name", width: 30, role: "name", bold: true },
    { title: "Agent ID", width: 35, role: "agentId", color: Doomslayer.colors.cyan },
    { title: "Service", width: 18, role: "service", color: Doomslayer.colors.blue },
    { title: "Price", width: 17, role: "price", color: Doomslayer.colors.yellow }
  ]

  data: [
    { name: "InferenceAgent-v1", agentId: "agent_abc123", service: "inference", price: "0.25 USDC" },
    { name: "ResearchAgent-v2", agentId: "agent_def456", service: "research", price: "0.50 USDC" }
  ]
}`;

  return (
    <>
      <ComponentDemo
        title="Agent Directory"
        description="Table displaying agent information with color-coded columns"
        code={`const columns = [
  { title: 'Name', width: 30, role: 'name', bold: true },
  { title: 'Agent ID', width: 35, role: 'agentId', color: colors.cyan },
  { title: 'Service', width: 18, role: 'service', color: colors.blue },
  { title: 'Price', width: 17, role: 'price', color: colors.yellow }
];

const data = [
  { name: 'InferenceAgent-v1', agentId: 'agent_abc123xyz789', service: 'inference', price: '0.25 USDC' },
  // ... more rows
];

<DSTable columns={columns} data={data} />`}
      >
        <DSTable columns={columns} data={agentData} />
      </ComponentDemo>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Column Definition</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6, marginBottom: spacing.lg }}>
        <p>Each column requires:</p>
        <ul style={{ color: colors.dimFg }}>
          <li><strong>title</strong>: Display name in the header</li>
          <li><strong>width</strong>: Percentage of table width (should sum to 100%)</li>
          <li><strong>role</strong>: Key in the data object to display</li>
          <li><strong>color</strong> (optional): Text color for this column (use theme colors)</li>
          <li><strong>bold</strong> (optional): Make column text bold (good for primary keys)</li>
        </ul>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Usage Guidelines</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6 }}>
        <p><strong>Use consistent column widths</strong> - make them proportional to content volume. IDs can be narrower than descriptions.</p>
        <p><strong>Color-code semantic columns</strong> - IDs in cyan, types in blue, status/warnings in yellow, critical data in red.</p>
        <p><strong>Make primary identifiers bold</strong> - the main object name or ID should stand out for quick scanning.</p>
        <p><strong>Limit columns for scanability</strong> - 4-6 columns maximum. More than that becomes difficult to read.</p>
        <p><strong>Sort by important columns</strong> - ideally by name or ID. Users expect to find things in order.</p>
        <p><strong>Hover highlighting</strong> helps track rows across wide tables. The table does this automatically.</p>
        <p><strong>Right-align numeric columns</strong> - not yet implemented, but consider this pattern for future enhancements.</p>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Props</h3>
      <PropsTable props={tableProps} />

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>QML Usage</h3>
      <CodeBlock code={qmlCode} language="qml" />
    </>
  );
}
