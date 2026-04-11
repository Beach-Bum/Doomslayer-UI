import React from 'react';
import { useTheme } from '../theme';
import { ComponentDemo, PropsTable, CodeBlock } from '../components';
import { DSSeparator, DSSectionTitle, DSKeyValueRow } from '../ds-components';

export function SeparatorPage() {
  const { colors, spacing } = useTheme();

  const horizontalDemoStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.lg,
  };

  const verticalDemoStyle: React.CSSProperties = {
    display: 'flex',
    gap: spacing.lg,
    height: 100,
    alignItems: 'stretch',
  };

  const separatorProps = [
    {
      name: 'orientation',
      type: "'horizontal' | 'vertical'",
      default: "'horizontal'",
      description: 'Direction of the separator. Horizontal spans full width, vertical spans full height',
    },
  ];

  const qmlCode = `import Logos.Doomslayer 1.0

// Horizontal separator (default)
DSSeparator {
  // span full width automatically
}

// Horizontal between sections
Rectangle {
  DSSectionTitle {
    text: "Section 1"
  }
  DSSeparator { }
  DSSectionTitle {
    text: "Section 2"
  }
}

// Vertical separator in layout
Row {
  Column { /* left content */ }
  DSSeparator {
    orientation: "vertical"
  }
  Column { /* right content */ }
}`;

  return (
    <>
      <ComponentDemo
        title="Horizontal Separator"
        description="Separators between sections of content"
        code={`<div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div>
    <DSSectionTitle text="Agent Configuration" />
    <div style={{ marginTop: '12px' }}>
      <DSKeyValueRow label="Name" value="InferenceAgent-v1" />
      <DSKeyValueRow label="Model" value="Claude-3-Opus" />
    </div>
  </div>

  <DSSeparator />

  <div>
    <DSSectionTitle text="Performance Metrics" />
    <div style={{ marginTop: '12px' }}>
      <DSKeyValueRow label="Uptime" value="99.98%" />
      <DSKeyValueRow label="Avg Response" value="125ms" />
    </div>
  </div>
</div>`}
      >
        <div style={horizontalDemoStyle}>
          <div>
            <DSSectionTitle text="Agent Configuration" />
            <div style={{ marginTop: spacing.md }}>
              <DSKeyValueRow label="Name" value="InferenceAgent-v1" />
              <DSKeyValueRow label="Model" value="Claude-3-Opus" />
            </div>
          </div>

          <DSSeparator />

          <div>
            <DSSectionTitle text="Performance Metrics" />
            <div style={{ marginTop: spacing.md }}>
              <DSKeyValueRow label="Uptime" value="99.98%" />
              <DSKeyValueRow label="Avg Response" value="125ms" />
            </div>
          </div>
        </div>
      </ComponentDemo>

      <ComponentDemo
        title="Vertical Separator"
        description="Separator dividing side-by-side content"
        code={`<div style={{ display: 'flex', gap: '12px', height: '100px', alignItems: 'stretch' }}>
  <div style={{ flex: 1, paddingRight: '12px' }}>
    <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Left Column</div>
    <div>Content on the left side</div>
  </div>

  <DSSeparator orientation="vertical" />

  <div style={{ flex: 1, paddingLeft: '12px' }}>
    <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Right Column</div>
    <div>Content on the right side</div>
  </div>
</div>`}
      >
        <div style={verticalDemoStyle}>
          <div style={{ flex: 1, paddingRight: spacing.lg, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontWeight: 'bold', marginBottom: spacing.md, color: colors.fg }}>Left Panel</div>
            <div style={{ color: colors.dimFg, fontSize: 12 }}>Agent configuration and settings go here</div>
          </div>

          <DSSeparator orientation="vertical" />

          <div style={{ flex: 1, paddingLeft: spacing.lg, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontWeight: 'bold', marginBottom: spacing.md, color: colors.fg }}>Right Panel</div>
            <div style={{ color: colors.dimFg, fontSize: 12 }}>Metrics and deployment info here</div>
          </div>
        </div>
      </ComponentDemo>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Usage Guidelines</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6 }}>
        <p><strong>Use horizontal separators</strong> to divide stacked content sections on the same page.</p>
        <p><strong>Use vertical separators</strong> for side-by-side layouts, panels, or split-pane designs.</p>
        <p><strong>Be sparing with separators</strong> - don't over-use them. Too many create visual noise rather than clarity.</p>
        <p><strong>Pair with section titles</strong> - separators are most effective when used between distinct, labeled sections.</p>
        <p><strong>Consistent spacing</strong> around separators improves visual balance. Equal padding above and below.</p>
        <p>Consider <strong>subtle styling</strong> - separators should be noticeable but not dominant. They're helpers, not stars.</p>
        <p><strong>Full-width separators</strong> work better than partial-width. Spanning the full container makes visual impact clearer.</p>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Props</h3>
      <PropsTable props={separatorProps} />

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>QML Usage</h3>
      <CodeBlock code={qmlCode} language="qml" />
    </>
  );
}
