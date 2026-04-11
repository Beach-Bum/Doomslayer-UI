import React, { useState } from 'react';
import { useTheme } from '../theme';
import { ComponentDemo, PropsTable, CodeBlock } from '../components';
import { DSTextArea } from '../ds-components';

export function TextAreaPage() {
  const { colors, spacing } = useTheme();
  const [textValue, setTextValue] = useState('');
  const [readOnlyText] = useState(
    `Agent Performance Report:
- Response time: 125ms avg
- Success rate: 98.5%
- Memory usage: 42MB
- Last updated: 2024-04-11`
  );

  const textAreaDemoStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.lg,
    maxWidth: 500,
  };

  const areaProps = [
    {
      name: 'value',
      type: 'string',
      description: 'The current text content of the textarea',
    },
    {
      name: 'onChange',
      type: '(value: string) => void',
      description: 'Callback fired whenever the textarea content changes',
    },
    {
      name: 'placeholder',
      type: 'string',
      default: "''",
      description: 'Placeholder text shown when the textarea is empty',
    },
    {
      name: 'readOnly',
      type: 'boolean',
      default: 'false',
      description: 'If true, prevents editing. Useful for displaying multi-line data',
    },
  ];

  const qmlCode = `import Logos.Doomslayer 1.0

// Editable textarea
DSTextArea {
  value: ""
  placeholder: "Enter agent description..."

  onValueChanged: function(newValue) {
    // Handle content change
  }
}

// Read-only display (logs, reports, etc.)
DSTextArea {
  value: logContent
  readOnly: true
}

// Multi-line input with validation
DSTextArea {
  value: agentPrompt
  placeholder: "Enter system prompt..."
}`;

  return (
    <>
      <ComponentDemo
        title="Editable and Read-Only Text Areas"
        description="Interactive textarea and a read-only variant displaying multi-line content"
        code={`const [textValue, setTextValue] = useState('');

<div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '500px' }}>
  <label>Agent System Prompt:</label>
  <DSTextArea
    value={textValue}
    onChange={setTextValue}
    placeholder="Enter the system prompt for this agent..."
  />

  <label style={{ marginTop: '16px' }}>Performance Report (Read-Only):</label>
  <DSTextArea
    value={reportContent}
    onChange={() => {}}
    readOnly={true}
  />
</div>`}
      >
        <div style={textAreaDemoStyle}>
          <label style={{ color: colors.fg }}>Agent System Prompt:</label>
          <DSTextArea
            value={textValue}
            onChange={setTextValue}
            placeholder="Enter the system prompt for this agent..."
          />

          <label style={{ color: colors.fg, marginTop: spacing.lg }}>Performance Report (Read-Only):</label>
          <DSTextArea
            value={readOnlyText}
            onChange={() => {}}
            readOnly={true}
          />

          {textValue && (
            <div style={{ color: colors.cyan, marginTop: spacing.md }}>
              Characters entered: {textValue.length}
            </div>
          )}
        </div>
      </ComponentDemo>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Usage Guidelines</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6 }}>
        <p><strong>Use for multi-line content</strong> - descriptions, instructions, prompts, logs. Not for short single-line input.</p>
        <p><strong>Set appropriate height</strong> - match the expected content volume. A 60px textarea suggests brief input; taller for essays.</p>
        <p><strong>Always provide a descriptive label</strong> - clarify what type of content belongs in the textarea.</p>
        <p><strong>Use read-only for logs and reports</strong> - displaying system output or historical data that users shouldn't modify.</p>
        <p><strong>Enable text wrapping</strong> - content should reflow naturally, not require horizontal scrolling.</p>
        <p>Consider <strong>character counters</strong> if there are input limits. Show both current and maximum characters.</p>
        <p>For large content, consider <strong>syntax highlighting</strong> (code), markdown rendering, or formatting support.</p>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Props</h3>
      <PropsTable props={areaProps} />

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>QML Usage</h3>
      <CodeBlock code={qmlCode} language="qml" />
    </>
  );
}
