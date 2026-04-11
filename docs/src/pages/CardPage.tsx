import React from 'react';
import { useTheme } from '../theme';
import { ComponentDemo, PropsTable, CodeBlock } from '../components';
import { DSCard, DSTag, DSKeyValueRow, DSStatusBadge } from '../ds-components';

export function CardPage() {
  const { colors, spacing } = useTheme();

  const cardDemoStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.lg,
    maxWidth: 600,
  };

  const cardProps = [
    {
      name: 'title',
      type: 'string',
      description: 'The heading text displayed at the top of the card',
    },
    {
      name: 'children',
      type: 'React.ReactNode',
      description: 'Card content - can include text, other components, or any React elements',
    },
  ];

  const qmlCode = `import Logos.Doomslayer 1.0

DSCard {
  title: "Agent Configuration"

  DSKeyValueRow {
    label: "Agent ID"
    value: "agent_abc123"
    copyable: true
  }

  DSTag {
    text: "active"
  }
}

DSCard {
  title: "Deployment Status"

  DSStatusBadge {
    text: "Healthy"
    variant: "success"
  }

  // ... more content
}`;

  return (
    <>
      <ComponentDemo
        title="Card with Mixed Content"
        description="A card containing tags and key-value row information"
        code={`<DSCard title="Agent Configuration">
  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <div style={{ display: 'flex', gap: '8px' }}>
      <DSTag text="inference" />
      <DSTag text="active" color={colors.cyan} />
    </div>
    <DSKeyValueRow
      label="Agent ID"
      value="agent_abc123xyz789"
      copyable
    />
    <DSKeyValueRow
      label="Model"
      value="Claude-3-Opus"
    />
  </div>
</DSCard>`}
      >
        <div style={cardDemoStyle}>
          <DSCard title="Agent Configuration">
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
              <div style={{ display: 'flex', gap: spacing.md }}>
                <DSTag text="inference" />
                <DSTag text="active" />
              </div>
              <DSKeyValueRow
                label="Agent ID"
                value="agent_abc123xyz789"
                copyable
              />
              <DSKeyValueRow
                label="Model"
                value="Claude-3-Opus"
              />
            </div>
          </DSCard>

          <DSCard title="Deployment Status">
            <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
              <DSStatusBadge text="Healthy" variant="success" />
              <DSKeyValueRow
                label="Uptime"
                value="99.98%"
              />
              <DSKeyValueRow
                label="Last Deploy"
                value="2024-04-11 14:32:00 UTC"
              />
            </div>
          </DSCard>
        </div>
      </ComponentDemo>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Usage Guidelines</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6 }}>
        <p><strong>Use cards for logical grouping</strong> - they visually separate related information and help organize complex layouts.</p>
        <p><strong>Keep cards focused</strong> - a card should convey one concept or entity. Don't mix unrelated information.</p>
        <p><strong>Card titles should be descriptive</strong> - they provide context for the content inside. Use clear, scannable labels.</p>
        <p><strong>Combine with other components</strong> - cards work great with tags, badges, key-value rows, and status indicators.</p>
        <p><strong>Use consistent spacing</strong> - maintain uniform padding inside cards and gaps between cards for visual harmony.</p>
        <p>Consider <strong>actionable cards</strong> - add buttons or links to take action on the content inside.</p>
        <p><strong>Cards can be clickable</strong> - make entire cards tappable to navigate to detail views if appropriate.</p>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Props</h3>
      <PropsTable props={cardProps} />

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>QML Usage</h3>
      <CodeBlock code={qmlCode} language="qml" />
    </>
  );
}
