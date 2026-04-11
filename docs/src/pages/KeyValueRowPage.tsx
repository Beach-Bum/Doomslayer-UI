import React, { useState } from 'react';
import { useTheme } from '../theme';
import { ComponentDemo, PropsTable, CodeBlock } from '../components';
import { DSKeyValueRow } from '../ds-components';

export function KeyValueRowPage() {
  const { colors, spacing } = useTheme();
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const kvDemoStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.md,
  };

  const kvProps = [
    {
      name: 'label',
      type: 'string',
      description: 'The label/key text displayed on the left',
    },
    {
      name: 'value',
      type: 'string',
      description: 'The value text displayed on the right, colored cyan for visibility',
    },
    {
      name: 'copyable',
      type: 'boolean',
      default: 'false',
      description: 'If true, displays a copy button that copies the value to clipboard',
    },
    {
      name: 'onCopy',
      type: '(text: string) => void',
      description: 'Optional callback fired when the copy button is clicked',
    },
  ];

  const qmlCode = `import Logos.Doomslayer 1.0

// Basic key-value row
DSKeyValueRow {
  label: "Agent ID"
  value: "agent_abc123xyz789"
}

// Copyable row
DSKeyValueRow {
  label: "Escrow Address"
  value: "0x742d35Cc6634C0532925a3b844Bc9e7595f42D1c"
  copyable: true

  onCopy: function(text) {
    console.log("Copied:", text)
  }
}

// Long value with ellipsis
DSKeyValueRow {
  label: "Storage CID"
  value: "QmPWNRF9CDFH1jK8sL9pM0qR1sT2uV3wX4yZ5aB6cD7eF8gH9i"
  copyable: true
}`;

  const handleCopy = (text: string) => {
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 1500);
  };

  return (
    <>
      <ComponentDemo
        title="Agent Data Display"
        description="Key-value rows showing agent metadata with copyable values"
        code={`<div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <DSKeyValueRow
    label="Agent ID"
    value="agent_abc123xyz789"
    copyable
    onCopy={handleCopy}
  />
  <DSKeyValueRow
    label="Escrow ID"
    value="escrow_def456uvw012"
    copyable
    onCopy={handleCopy}
  />
  <DSKeyValueRow
    label="Storage CID"
    value="QmPWNRF9CDFH1jK8sL9pM0qR1sT2uV3wX4yZ5aB6cD7eF8gH9i"
    copyable
    onCopy={handleCopy}
  />
</div>`}
      >
        <div style={kvDemoStyle}>
          <DSKeyValueRow
            label="Agent ID"
            value="agent_abc123xyz789"
            copyable
            onCopy={handleCopy}
          />
          <DSKeyValueRow
            label="Escrow ID"
            value="escrow_def456uvw012"
            copyable
            onCopy={handleCopy}
          />
          <DSKeyValueRow
            label="Storage CID"
            value="QmPWNRF9CDFH1jK8sL9pM0qR1sT2uV3wX4yZ5aB6cD7eF8gH9i"
            copyable
            onCopy={handleCopy}
          />
        </div>
      </ComponentDemo>

      {copiedText && (
        <div style={{ color: colors.cyan, marginTop: spacing.lg }}>
          Copied: {copiedText}
        </div>
      )}

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Usage Guidelines</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6 }}>
        <p><strong>Use for immutable information</strong> - key-value rows display data, they don't edit it. Use text fields for editable data.</p>
        <p><strong>Keep labels consistent</strong> - align labels to the left and vertically center them with values.</p>
        <p><strong>Use copyable for technical values</strong> - IDs, addresses, hashes, tokens. Users often need to reference these elsewhere.</p>
        <p><strong>Long values overflow gracefully</strong> - use text-overflow ellipsis and provide a copy option for accessibility.</p>
        <p><strong>Group related key-value pairs</strong> - use cards or sections to organize metadata logically.</p>
        <p>Consider <strong>line height consistency</strong> - ensure rows align vertically for scannable lists of data.</p>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Props</h3>
      <PropsTable props={kvProps} />

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>QML Usage</h3>
      <CodeBlock code={qmlCode} language="qml" />
    </>
  );
}
