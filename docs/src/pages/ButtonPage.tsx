import React, { useState } from 'react';
import { useTheme } from '../theme';
import { ComponentDemo, PropsTable, CodeBlock } from '../components';
import { DSButton } from '../ds-components';

export function ButtonPage() {
  const { colors, spacing } = useTheme();
  const [clickCount, setClickCount] = useState(0);

  const buttonDemoStyle: React.CSSProperties = {
    display: 'flex',
    gap: spacing.lg,
    alignItems: 'center',
    flexWrap: 'wrap',
  };

  const buttonProps = [
    {
      name: 'text',
      type: 'string',
      description: 'The text label displayed on the button',
    },
    {
      name: 'primary',
      type: 'boolean',
      default: 'false',
      description: 'Applies primary styling with blue border and text',
    },
    {
      name: 'danger',
      type: 'boolean',
      default: 'false',
      description: 'Applies danger styling with red border and text',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Disables the button and reduces opacity',
    },
    {
      name: 'onClick',
      type: '() => void',
      description: 'Callback function triggered when the button is clicked',
    },
  ];

  const qmlCode = `import Logos.Doomslayer 1.0

DSButton {
  text: "Click me"
  primary: true

  onClicked: {
    console.log("Button clicked")
  }
}

// Danger variant
DSButton {
  text: "Delete"
  danger: true
}

// Disabled state
DSButton {
  text: "Locked"
  disabled: true
}`;

  const buttonVariantsCode = `<div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
  <DSButton text="Default" />
  <DSButton text="Primary" primary />
  <DSButton text="Danger" danger />
  <DSButton text="Disabled" disabled />
</div>`;

  return (
    <>
      <ComponentDemo
        title="Button Variants"
        description="Four main button styles: default (neutral), primary (blue), danger (red), and disabled (grayed out)"
        code={buttonVariantsCode}
      >
        <div style={buttonDemoStyle}>
          <DSButton text="Default" />
          <DSButton text="Primary" primary />
          <DSButton text="Danger" danger />
          <DSButton text="Disabled" disabled />
        </div>
      </ComponentDemo>

      <ComponentDemo
        title="Interactive Button"
        description="Click the primary button to see the count increment"
        code={`const [clickCount, setClickCount] = useState(0);

<DSButton
  text={\`Clicked \${clickCount} times\`}
  primary
  onClick={() => setClickCount(clickCount + 1)}
/>`}
      >
        <DSButton
          text={`Clicked ${clickCount} times`}
          primary
          onClick={() => setClickCount(clickCount + 1)}
        />
      </ComponentDemo>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Usage Guidelines</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6 }}>
        <p><strong>Primary buttons</strong> should be used for the main action on a page (submit form, confirm action).</p>
        <p><strong>Danger buttons</strong> are reserved for destructive actions (delete, remove, cancel) and should require confirmation.</p>
        <p><strong>Disabled buttons</strong> indicate an action that's not currently available. Always provide context for why a button is disabled.</p>
        <p>Keep button labels concise and action-oriented (use "Delete", not "Are you sure?").</p>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Props</h3>
      <PropsTable props={buttonProps} />

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>QML Usage</h3>
      <CodeBlock code={qmlCode} language="qml" />
    </>
  );
}
