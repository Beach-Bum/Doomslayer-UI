import React from 'react';
import { useTheme } from '../theme';
import { ComponentDemo, PropsTable, CodeBlock } from '../components';
import { DSSectionTitle, DSKeyValueRow } from '../ds-components';

export function SectionTitlePage() {
  const { colors, spacing } = useTheme();

  const sectionDemoStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.xl,
  };

  const sectionContentStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.md,
    marginTop: spacing.md,
  };

  const titleProps = [
    {
      name: 'text',
      type: 'string',
      description: 'The section heading text',
    },
    {
      name: 'small',
      type: 'boolean',
      default: 'false',
      description: 'If true, uses smaller font size for subsection titles. Use for nested section grouping',
    },
  ];

  const qmlCode = `import Logos.Doomslayer 1.0

DSSectionTitle {
  text: "Agent Configuration"
}

// Small subsection title
DSSectionTitle {
  text: "Advanced Settings"
  small: true
}

DSSectionTitle {
  text: "Deployment History"
}`;

  return (
    <>
      <ComponentDemo
        title="Title Sizes"
        description="Both regular and small section title variants with content groups"
        code={`<div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
  <div>
    <DSSectionTitle text="Agent Configuration" />
    <div style={{ marginTop: '12px' }}>
      <DSKeyValueRow label="Agent ID" value="agent_abc123" />
      <DSKeyValueRow label="Status" value="active" />
    </div>
  </div>

  <div>
    <DSSectionTitle text="Advanced Settings" small />
    <div style={{ marginTop: '12px' }}>
      <DSKeyValueRow label="Timeout" value="30s" />
      <DSKeyValueRow label="Max Retries" value="3" />
    </div>
  </div>
</div>`}
      >
        <div style={sectionDemoStyle}>
          <div>
            <DSSectionTitle text="Agent Configuration" />
            <div style={sectionContentStyle}>
              <DSKeyValueRow label="Agent ID" value="agent_abc123xyz789" />
              <DSKeyValueRow label="Status" value="active" />
              <DSKeyValueRow label="Memory" value="2.4 GB" />
            </div>
          </div>

          <div>
            <DSSectionTitle text="Advanced Settings" small />
            <div style={sectionContentStyle}>
              <DSKeyValueRow label="Timeout" value="30s" />
              <DSKeyValueRow label="Max Retries" value="3" />
              <DSKeyValueRow label="Cache TTL" value="3600s" />
            </div>
          </div>
        </div>
      </ComponentDemo>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Usage Guidelines</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6 }}>
        <p><strong>Use regular size for main sections</strong> - configuration, settings, deployment, history.</p>
        <p><strong>Use small for subsections</strong> - nested groups within a main section (e.g., "Performance Metrics" under "Agent Configuration").</p>
        <p><strong>Maintain visual hierarchy</strong> - large titles for major sections, small for subsections. Never skip sizes.</p>
        <p><strong>Space sections appropriately</strong> - more gap above a section than below to visually associate content.</p>
        <p><strong>Keep titles concise</strong> - 1-3 words maximum. Users scan titles quickly; avoid long descriptions.</p>
        <p>The <strong>decorative characters</strong> (├─ and ─) align with the terminal/retro aesthetic. They're functional art.</p>
        <p>Use <strong>consistent capitalization</strong> - title case for main sections, lowercase for subsections (optional).</p>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Props</h3>
      <PropsTable props={titleProps} />

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>QML Usage</h3>
      <CodeBlock code={qmlCode} language="qml" />
    </>
  );
}
