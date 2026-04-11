import { useState } from 'react';
import { useTheme } from '../theme';
import { ComponentDemo, PropsTable, CodeBlock } from '../components';
import { DSConsole, DSButton } from '../ds-components';

export function ConsolePage() {
  const { colors, spacing } = useTheme();

  const initialLines = [
    { message: '[2024-04-11 14:32:15] Starting agent initialization...', color: colors.dimFg },
    { message: '[2024-04-11 14:32:16] Loading configuration from escrow...', color: colors.dimFg },
    { message: '[2024-04-11 14:32:17] Configuration loaded successfully', color: colors.cyan },
    { message: '[2024-04-11 14:32:18] Initializing neural runtime...', color: colors.dimFg },
    { message: '[2024-04-11 14:32:22] Runtime initialized (4.2GB allocated)', color: colors.cyan },
    { message: '[2024-04-11 14:32:23] Starting message loop...', color: colors.dimFg },
    { message: '[2024-04-11 14:32:24] Agent ready for inference requests', color: colors.cyan },
  ];

  const [lines, setLines] = useState(initialLines);

  const addLogLine = () => {
    const timestamp = new Date().toLocaleTimeString();
    const newLine = {
      message: `[${timestamp}] Inference request processed (125ms)`,
      color: colors.cyan,
    };
    setLines([...lines, newLine]);
  };

  const addWarningLine = () => {
    const timestamp = new Date().toLocaleTimeString();
    const newLine = {
      message: `[${timestamp}] WARNING: Memory usage above 80%`,
      color: colors.yellow,
    };
    setLines([...lines, newLine]);
  };

  const addErrorLine = () => {
    const timestamp = new Date().toLocaleTimeString();
    const newLine = {
      message: `[${timestamp}] ERROR: Request timeout (30s exceeded)`,
      color: colors.red,
    };
    setLines([...lines, newLine]);
  };

  const consoleProps = [
    {
      name: 'lines',
      type: 'ConsoleLine[]',
      description:
        'Array of log lines. Each line has: message (string) and optional color. Lines automatically scroll to bottom on update',
    },
  ];

  const qmlCode = `import Logos.Doomslayer 1.0

DSConsole {
  lines: [
    { message: "[14:32:15] Starting agent...", color: Doomslayer.colors.dimFg },
    { message: "[14:32:17] Agent ready", color: Doomslayer.colors.cyan },
  ]
}

// Add lines dynamically
function addLog(message) {
  var newLines = console.lines
  newLines.push({
    message: message,
    color: Doomslayer.colors.cyan
  })
  console.lines = newLines
}`;

  return (
    <>
      <ComponentDemo
        title="Interactive Log Output"
        description="Console with log lines. Click buttons to add new messages in different colors"
        code={`const [lines, setLines] = useState(initialLines);

const addLogLine = () => {
  const timestamp = new Date().toLocaleTimeString();
  setLines([...lines, {
    message: \`[\${timestamp}] Inference request processed\`,
    color: colors.cyan
  }]);
};

<div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <DSConsole lines={lines} />
  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
    <DSButton text="Add Log" primary onClick={addLogLine} />
    <DSButton text="Add Warning" onClick={addWarningLine} />
    <DSButton text="Add Error" danger onClick={addErrorLine} />
  </div>
</div>`}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.lg }}>
          <DSConsole lines={lines} />
          <div style={{ display: 'flex', gap: spacing.md, flexWrap: 'wrap' }}>
            <DSButton text="Add Log" primary onClick={addLogLine} />
            <DSButton text="Add Warning" onClick={addWarningLine} />
            <DSButton text="Add Error" danger onClick={addErrorLine} />
          </div>
        </div>
      </ComponentDemo>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Color Conventions</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6, marginBottom: spacing.lg }}>
        <ul style={{ color: colors.dimFg }}>
          <li><strong style={{ color: colors.dimFg }}>Default/Gray</strong> - informational messages, neutral events</li>
          <li><strong style={{ color: colors.cyan }}>Cyan</strong> - successful operations, completion, positive events</li>
          <li><strong style={{ color: colors.yellow }}>Yellow</strong> - warnings, performance alerts, caution messages</li>
          <li><strong style={{ color: colors.red }}>Red</strong> - errors, failures, critical issues</li>
        </ul>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Usage Guidelines</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6 }}>
        <p><strong>Include timestamps</strong> - always prefix logs with timestamps for debugging and reference.</p>
        <p><strong>Use consistent formatting</strong> - follow a pattern like [HH:MM:SS] MESSAGE or [timestamp] LEVEL: MESSAGE.</p>
        <p><strong>Color by severity</strong> - cyan for success, yellow for warnings, red for errors. This helps users scan logs quickly.</p>
        <p><strong>Auto-scroll to latest</strong> - the console automatically scrolls to show new messages. Users can scroll up to see history.</p>
        <p><strong>Keep message text concise</strong> - wrap long messages to prevent horizontal scrolling. Multi-line messages should work naturally.</p>
        <p><strong>Respect performance</strong> - rendering thousands of lines can be slow. Consider clearing old logs periodically in long-running processes.</p>
        <p><strong>Make logs searchable</strong> - store raw log text for grep/search capabilities, not just visual display.</p>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Props</h3>
      <PropsTable props={consoleProps} />

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>QML Usage</h3>
      <CodeBlock code={qmlCode} language="qml" />
    </>
  );
}
