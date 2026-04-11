import { useState } from 'react';
import { useTheme } from '../theme';
import { ComponentDemo, PropsTable, CodeBlock } from '../components';
import { DSTabBar } from '../ds-components';

export function TabBarPage() {
  const { colors, spacing } = useTheme();
  const [activeTab, setActiveTab] = useState(0);

  const tabContent: Record<number, string> = {
    0: 'Overview of all agents and their current status. Manage deployments and monitor activity.',
    1: 'Configure agent behavior, parameters, and integration settings.',
    2: 'View detailed logs, metrics, and performance analytics for the selected agent.',
  };

  const tabProps = [
    {
      name: 'tabs',
      type: 'string[]',
      description: 'Array of tab label strings',
    },
    {
      name: 'activeIndex',
      type: 'number',
      description: 'Index of the currently active/selected tab',
    },
    {
      name: 'onTabClick',
      type: '(index: number) => void',
      description: 'Callback fired when a tab is clicked, receives the clicked tab index',
    },
  ];

  const qmlCode = `import Logos.Doomslayer 1.0

DSTabBar {
  tabs: ["Overview", "Settings", "Analytics"]
  activeIndex: 0

  onTabClicked: function(index) {
    console.log("Tab clicked:", index)
  }
}`;

  return (
    <>
      <ComponentDemo
        title="Interactive Tab Navigation"
        description={`Click tabs to switch views. Current tab: ${activeTab}`}
        code={`const [activeTab, setActiveTab] = useState(0);
const tabs = ['Overview', 'Settings', 'Analytics'];

<>
  <DSTabBar
    tabs={tabs}
    activeIndex={activeTab}
    onTabClick={setActiveTab}
  />
  <div style={{ marginTop: '16px', padding: '12px', border: '1px solid #888' }}>
    {tabContent[activeTab]}
  </div>
</>`}
      >
        <div>
          <DSTabBar
            tabs={['Overview', 'Settings', 'Analytics']}
            activeIndex={activeTab}
            onTabClick={setActiveTab}
          />
          <div
            style={{
              marginTop: spacing.lg,
              padding: spacing.md,
              border: `1px solid ${colors.border}`,
              color: colors.fg,
              minHeight: 60,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {tabContent[activeTab]}
          </div>
        </div>
      </ComponentDemo>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Usage Guidelines</h3>
      <div style={{ color: colors.dimFg, lineHeight: 1.6 }}>
        <p><strong>Use tabs for parallel content</strong> - content that users might want to switch between often, not sequential steps.</p>
        <p><strong>Limit to 3-5 tabs</strong> for optimal usability. If you need more, consider a different navigation pattern.</p>
        <p><strong>Avoid hiding critical content</strong> in secondary tabs. Primary information should be on the first tab.</p>
        <p><strong>Tabs are persistent</strong> - remember the active tab when users navigate away and return.</p>
        <p><strong>Label tabs clearly</strong> with short, descriptive names (1-2 words). Avoid vague labels like "More".</p>
        <p>Consider using tabs for <strong>object views</strong> (Details, History, Metadata) rather than navigation.</p>
      </div>

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>Props</h3>
      <PropsTable props={tabProps} />

      <h3 style={{ color: colors.fg, marginTop: spacing.xl }}>QML Usage</h3>
      <CodeBlock code={qmlCode} language="qml" />
    </>
  );
}
