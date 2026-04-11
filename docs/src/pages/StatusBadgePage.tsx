import React from 'react';
import { useTheme } from '../theme';
import { ComponentDemo, PropsTable, CodeBlock } from '../components';
import { DSStatusBadge } from '../ds-components';

export function StatusBadgePage() {
  const { colors, spacing } = useTheme();

  const statusDemoStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.lg,
  };

  const statusProps = [
    {
      name: 'text',
      type: 'string',
      description: 'The status label text',
    },
    {
      name: 'variant',
      type: "'info' | 'success' | 'warning' | 'error'",
      default: "'info'",
      description: "Status type. Each variant includes an icon: · for info, ✓ for success, ! for warning, ✗ for error",
    },
  ];

  const qmlCode = `import Logos.Doomslayer 1.0

// Info status (blue, · icon)
DSStatusBadge {
  text: "Processing"
  variant: "info"
}

// Success status (cyan, ✓ icon)
DSStatusBadge {
  text: "Complete"
  variant: "success"
}

// Warning status (yellow, ! icon)
DSStatusBadge {
  text: "Needs Review"
  variant: "warning"
}

// Error status (red, ✗ icon)
DSStatusBadge {
  text: "Failed"
  variant: "error"
}`;

  return (
    <>
      <ComponentDemo
        title="Status Variants Stacked"
        description="All four status badge variants with their associated icons"
        code={`<div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <DSStatusBadge text="Processing" variant="info" />
  <DSStatusBadge text="Complete" variant="success" />
  <DSStatusBadge text="Needs Review" variant="warning" />
  <DSStatusBadge text="Failed" variant="error" />
</div>`}
      >
        <div style={statusDemoStyle}>
          <DSStatusBadge text="Processing" variant="info" />
          <DSStatusBadge text="Complete" variant="success" />
          <DSStatusBadge text="Needs Review" variant="warning" />
          <DSStatusBadge text="Failed" variant="error" />
        </div>
      </ComponentDemo>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Usage Guidelines</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6 }}>
        <p><strong>Info variant</strong> for neutral, in-progress, or informational states (processing, loading, pending).</p>
        <p><strong>Success variant</strong> for positive outcomes (complete, verified, deployed, healthy).</p>
        <p><strong>Warning variant</strong> for caution states requiring attention (needs review, stale, deprecated).</p>
        <p><strong>Error variant</strong> for failure or critical states (failed, error, offline, invalid).</p>
        <p>Status badges are ideal for <strong>object state indicators</strong> in tables, lists, and detail pages.</p>
        <p>Pair with <strong>clear, concise labels</strong> - the status text should be immediately understandable.</p>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Props</h3>
      <PropsTable props={statusProps} />

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>QML Usage</h3>
      <CodeBlock code={qmlCode} language="qml" />
    </>
  );
}
