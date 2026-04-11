import React from 'react';
import { useTheme } from '../theme';
import { ComponentDemo, PropsTable, CodeBlock } from '../components';
import { DSTag } from '../ds-components';

export function TagPage() {
  const { colors, spacing } = useTheme();

  const tagDemoStyle: React.CSSProperties = {
    display: 'flex',
    gap: spacing.lg,
    alignItems: 'center',
    flexWrap: 'wrap',
  };

  const tagProps = [
    {
      name: 'text',
      type: 'string',
      description: 'The text content of the tag',
    },
    {
      name: 'color',
      type: 'string',
      default: 'colors.cyan',
      description: 'The border and text color. Use colors from theme (cyan, blue, yellow, red, magenta)',
    },
  ];

  const qmlCode = `import Logos.Doomslayer 1.0

// Cyan tag (default)
DSTag {
  text: "inference"
}

// Blue tag
DSTag {
  text: "research"
  color: Doomslayer.colors.blue
}

// Yellow warning tag
DSTag {
  text: "warning"
  color: Doomslayer.colors.yellow
}

// Red error tag
DSTag {
  text: "error"
  color: Doomslayer.colors.red
}`;

  return (
    <>
      <ComponentDemo
        title="Tag Color Variants"
        description="Tags with different colors representing different semantic meanings"
        code={`<div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
  <DSTag text="inference" color={colors.cyan} />
  <DSTag text="research" color={colors.blue} />
  <DSTag text="warning" color={colors.yellow} />
  <DSTag text="error" color={colors.red} />
  <DSTag text="custom" color={colors.magenta} />
</div>`}
      >
        <div style={tagDemoStyle}>
          <DSTag text="inference" />
          <DSTag text="research" color={colors.blue} />
          <DSTag text="warning" color={colors.yellow} />
          <DSTag text="error" color={colors.red} />
          <DSTag text="custom" color={colors.magenta} />
        </div>
      </ComponentDemo>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Usage Guidelines</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6 }}>
        <p><strong>Keep tags short</strong> - aim for 1-2 words. Long text in tags becomes unreadable and breaks layout.</p>
        <p><strong>Use consistent colors</strong> across your application. Cyan for defaults, blue for primary categories, yellow for warnings, red for errors.</p>
        <p><strong>Group related tags</strong> together in lists or tables for better visual scanning.</p>
        <p>Tags should be <strong>read-only labels</strong>. If you need interactive labels, use filter buttons instead.</p>
        <p>Use tags for <strong>immutable metadata</strong> (like inference type, not user input).</p>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Props</h3>
      <PropsTable props={tagProps} />

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>QML Usage</h3>
      <CodeBlock code={qmlCode} language="qml" />
    </>
  );
}
