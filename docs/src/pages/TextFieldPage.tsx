import React, { useState } from 'react';
import { useTheme } from '../theme';
import { ComponentDemo, PropsTable, CodeBlock } from '../components';
import { DSTextField } from '../ds-components';

export function TextFieldPage() {
  const { colors, spacing } = useTheme();
  const [inputValue, setInputValue] = useState('');
  const [readOnlyValue] = useState('Configuration locked by administrator');

  const textFieldDemoStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.lg,
    maxWidth: 400,
  };

  const fieldProps = [
    {
      name: 'value',
      type: 'string',
      description: 'The current text value of the input',
    },
    {
      name: 'onChange',
      type: '(value: string) => void',
      description: 'Callback fired whenever the input value changes',
    },
    {
      name: 'placeholder',
      type: 'string',
      default: "''",
      description: 'Placeholder text shown when the field is empty',
    },
    {
      name: 'readOnly',
      type: 'boolean',
      default: 'false',
      description: 'If true, disables editing. Useful for displaying fixed or inherited values',
    },
  ];

  const qmlCode = `import Logos.Doomslayer 1.0

// Basic text input
DSTextField {
  value: ""
  placeholder: "Enter agent name..."

  onValueChanged: function(newValue) {
    // Handle input change
  }
}

// Read-only field (locked)
DSTextField {
  value: "Configuration locked"
  readOnly: true
}

// With validation feedback
DSTextField {
  value: userInput
  placeholder: "example@domain.com"
  // Add visual feedback based on validation
}`;

  return (
    <>
      <ComponentDemo
        title="Editable and Read-Only Fields"
        description="Interactive text input and a locked read-only variant"
        code={`const [inputValue, setInputValue] = useState('');

<div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px' }}>
  <label>Agent Configuration Name:</label>
  <DSTextField
    value={inputValue}
    onChange={setInputValue}
    placeholder="Enter configuration name..."
  />

  <label>System Setting (Read-Only):</label>
  <DSTextField
    value="Configuration locked by administrator"
    onChange={() => {}}
    readOnly={true}
  />
</div>`}
      >
        <div style={textFieldDemoStyle}>
          <label style={{ color: colors.fg }}>Agent Configuration Name:</label>
          <DSTextField
            value={inputValue}
            onChange={setInputValue}
            placeholder="Enter configuration name..."
          />

          <label style={{ color: colors.fg, marginTop: spacing.md }}>System Setting (Read-Only):</label>
          <DSTextField
            value={readOnlyValue}
            onChange={() => {}}
            readOnly={true}
          />

          {inputValue && (
            <div style={{ color: colors.cyan, marginTop: spacing.md }}>
              Current input: {inputValue}
            </div>
          )}
        </div>
      </ComponentDemo>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Usage Guidelines</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6 }}>
        <p><strong>Always provide a label</strong> - either above or adjacent to the field. Don't rely on placeholder text as the only label.</p>
        <p><strong>Use meaningful placeholders</strong> - they should hint at the expected format or content (e.g., "example@domain.com").</p>
        <p><strong>Validate on change or on blur</strong> - immediate validation helps users correct errors faster without being intrusive.</p>
        <p><strong>Read-only fields</strong> are for display, not input. Use them for inherited values, system-generated IDs, or locked settings.</p>
        <p><strong>Constrain input width</strong> to expected content - a wide field for a short ID suggests users should enter more.</p>
        <p>Consider <strong>input masking</strong> for structured data (phone numbers, dates, currency).</p>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Props</h3>
      <PropsTable props={fieldProps} />

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>QML Usage</h3>
      <CodeBlock code={qmlCode} language="qml" />
    </>
  );
}
