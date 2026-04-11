import React from 'react';
import { useTheme } from '../theme';
import { ComponentDemo, PropsTable, CodeBlock } from '../components';
import { DSBadge } from '../ds-components';

export function BadgePage() {
  const { colors, spacing } = useTheme();

  const badgeDemoStyle: React.CSSProperties = {
    display: 'flex',
    gap: spacing.lg,
    alignItems: 'center',
    flexWrap: 'wrap',
  };

  const badgeProps = [
    {
      name: 'count',
      type: 'number',
      description: 'Numeric value displayed in the badge',
    },
    {
      name: 'variant',
      type: "'default' | 'success' | 'warning' | 'error'",
      default: "'default'",
      description: "Visual style variant. 'success' uses cyan, 'warning' uses yellow, 'error' uses red",
    },
  ];

  const qmlCode = `import Logos.Doomslayer 1.0

// Default variant (neutral)
DSBadge {
  count: 42
}

// Success variant (cyan)
DSBadge {
  count: 12
  variant: "success"
}

// Warning variant (yellow)
DSBadge {
  count: 3
  variant: "warning"
}

// Error variant (red)
DSBadge {
  count: 1
  variant: "error"
}`;

  return (
    <>
      <ComponentDemo
        title="Badge Variants"
        description="Badges with different variants and numeric values"
        code={`<div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
  <div>
    <span>Default: </span>
    <DSBadge count={42} />
  </div>
  <div>
    <span>Success: </span>
    <DSBadge count={12} variant="success" />
  </div>
  <div>
    <span>Warning: </span>
    <DSBadge count={3} variant="warning" />
  </div>
  <div>
    <span>Error: </span>
    <DSBadge count={1} variant="error" />
  </div>
</div>`}
      >
        <div style={badgeDemoStyle}>
          <div>
            <span>Default: </span>
            <DSBadge count={42} />
          </div>
          <div>
            <span>Success: </span>
            <DSBadge count={12} variant="success" />
          </div>
          <div>
            <span>Warning: </span>
            <DSBadge count={3} variant="warning" />
          </div>
          <div>
            <span>Error: </span>
            <DSBadge count={1} variant="error" />
          </div>
        </div>
      </ComponentDemo>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Usage Guidelines</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6 }}>
        <p><strong>Use badges for numeric data</strong> - notification counts, unread messages, pending items.</p>
        <p><strong>Pair badges with labels</strong> for clarity. "3 pending" is clearer than just "3".</p>
        <p><strong>Use variants semantically</strong>: success for positive indicators, warning for caution, error for critical counts.</p>
        <p>Keep numbers <strong>readable but compact</strong> - badges work best with 1-3 digit numbers.</p>
        <p>Consider <strong>visual hierarchy</strong> - badges should be secondary to their context, not dominant.</p>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Props</h3>
      <PropsTable props={badgeProps} />

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>QML Usage</h3>
      <CodeBlock code={qmlCode} language="qml" />
    </>
  );
}
