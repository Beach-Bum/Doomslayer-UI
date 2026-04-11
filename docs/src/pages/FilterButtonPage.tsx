import React, { useState } from 'react';
import { useTheme } from '../theme';
import { ComponentDemo, PropsTable, CodeBlock } from '../components';
import { DSFilterButton } from '../ds-components';

export function FilterButtonPage() {
  const { colors, spacing } = useTheme();
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const filterDemoStyle: React.CSSProperties = {
    display: 'flex',
    gap: spacing.lg,
    flexWrap: 'wrap',
  };

  const filterProps = [
    {
      name: 'text',
      type: 'string',
      description: 'The label text displayed on the filter button',
    },
    {
      name: 'active',
      type: 'boolean',
      default: 'false',
      description: 'Whether the filter is currently selected. Active filters are highlighted',
    },
    {
      name: 'onClick',
      type: '() => void',
      description: 'Callback fired when the filter button is clicked',
    },
  ];

  const qmlCode = `import Logos.Doomslayer 1.0

DSFilterButton {
  text: "Pending"
  active: false

  onClicked: {
    // Handle filter toggle
  }
}

// Active filter
DSFilterButton {
  text: "Completed"
  active: true
}`;

  return (
    <>
      <ComponentDemo
        title="Interactive Filter Group"
        description="Click buttons to toggle which filter is active"
        code={`const [activeFilter, setActiveFilter] = useState(null);

<div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
  {['Pending', 'Completed', 'Archived', 'Failed'].map((filter) => (
    <DSFilterButton
      key={filter}
      text={filter}
      active={activeFilter === filter}
      onClick={() => setActiveFilter(activeFilter === filter ? null : filter)}
    />
  ))}
</div>`}
      >
        <div style={filterDemoStyle}>
          {['Pending', 'Completed', 'Archived', 'Failed'].map((filter) => (
            <DSFilterButton
              key={filter}
              text={filter}
              active={activeFilter === filter}
              onClick={() => setActiveFilter(activeFilter === filter ? null : filter)}
            />
          ))}
        </div>
      </ComponentDemo>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Usage Guidelines</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6 }}>
        <p><strong>Group logically related filters</strong> together on the same line or in the same section.</p>
        <p><strong>Keep filter labels concise</strong> (1-2 words). Use active voice: "Pending" not "Show Pending".</p>
        <p><strong>Support multiple selections</strong> - users often want to filter by multiple criteria simultaneously.</p>
        <p><strong>Provide visual feedback</strong> - always make the active state obvious. Use contrasting colors and backgrounds.</p>
        <p>Consider adding a <strong>"Clear All" button</strong> to reset filters when there are many active filters.</p>
        <p>Use filter buttons for <strong>discrete categories</strong> (status, type, region) rather than continuous ranges.</p>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Props</h3>
      <PropsTable props={filterProps} />

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>QML Usage</h3>
      <CodeBlock code={qmlCode} language="qml" />
    </>
  );
}
