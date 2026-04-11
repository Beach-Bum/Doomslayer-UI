import React from 'react';
import { useTheme } from '../theme';
import { ComponentDemo, PropsTable, CodeBlock } from '../components';
import { DSProgressBar } from '../ds-components';

export function ProgressBarPage() {
  const { colors, spacing } = useTheme();

  const progressDemoStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.lg,
  };

  const progressProps = [
    {
      name: 'value',
      type: 'number',
      description: 'Progress as a decimal between 0 and 1 (e.g., 0.75 for 75%)',
    },
    {
      name: 'prefix',
      type: 'string',
      default: "''",
      description: 'Optional label text displayed before the progress bar',
    },
    {
      name: 'suffix',
      type: 'string',
      default: "''",
      description: 'Optional label text displayed after the progress bar and percentage',
    },
  ];

  const qmlCode = `import Logos.Doomslayer 1.0

// Basic progress bar
DSProgressBar {
  value: 0.75
}

// With prefix/suffix labels
DSProgressBar {
  value: 0.96
  prefix: "Memory"
  suffix: "Used"
}

// Low progress (red)
DSProgressBar {
  value: 0.15
  prefix: "Battery"
}

// High progress (cyan)
DSProgressBar {
  value: 0.99
  prefix: "Download"
}`;

  return (
    <>
      <ComponentDemo
        title="Progress States"
        description="Three progress bars at different fill levels with color transitions"
        code={`<div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <DSProgressBar value={0.96} prefix="Processing" suffix="Complete" />
  <DSProgressBar value={0.82} prefix="Indexing" />
  <DSProgressBar value={0.45} prefix="Training" />
</div>`}
      >
        <div style={progressDemoStyle}>
          <DSProgressBar value={0.96} prefix="Processing" suffix="Complete" />
          <DSProgressBar value={0.82} prefix="Indexing" />
          <DSProgressBar value={0.45} prefix="Training" />
        </div>
      </ComponentDemo>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Color Coding</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6, marginBottom: spacing.lg }}>
        <p>Progress bars use three colors based on fill percentage:</p>
        <ul style={{ color: colors.dimFg }}>
          <li><strong style={{ color: colors.red }}>Red</strong> - 0-75%: Low progress, early stages</li>
          <li><strong style={{ color: colors.yellow }}>Yellow</strong> - 75-90%: Good progress, approaching completion</li>
          <li><strong style={{ color: colors.cyan }}>Cyan</strong> - 90-100%: Near complete or finished</li>
        </ul>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Usage Guidelines</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6 }}>
        <p><strong>Always show the percentage</strong> - the numeric value provides concrete feedback alongside the visual indicator.</p>
        <p><strong>Use prefix/suffix for context</strong> - always label what the progress represents (Memory, Download, Processing).</p>
        <p><strong>Show minimum and maximum</strong> - users should understand the range (0% to 100%, or specific units).</p>
        <p>Progress bars are <strong>read-only indicators</strong> - they don't accept user input, only display state.</p>
        <p>Consider <strong>animation for continuous processes</strong> - smooth filling provides better user experience for long operations.</p>
        <p>Use <strong>realistic estimates</strong> - never claim 100% until truly complete. Users resent incomplete "finished" progress.</p>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Props</h3>
      <PropsTable props={progressProps} />

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>QML Usage</h3>
      <CodeBlock code={qmlCode} language="qml" />
    </>
  );
}
