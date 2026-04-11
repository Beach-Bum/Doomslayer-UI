import React, { useState } from 'react';
import { useTheme } from '../theme';
import {
  DSButton,
  DSTag,
  DSBadge,
  DSStatusBadge,
  DSProgressBar,
  DSTabBar,
} from '../ds-components';

type ComponentName = 'Button' | 'Tag' | 'Badge' | 'StatusBadge' | 'ProgressBar' | 'TabBar';

interface ComponentProps {
  [key: string]: any;
}

interface ComponentConfig {
  name: string;
  description: string;
  defaultProps: ComponentProps;
  propControls: Array<{
    key: string;
    label: string;
    type: 'text' | 'number' | 'boolean' | 'select' | 'slider';
    options?: string[];
    min?: number;
    max?: number;
  }>;
  renderer: (props: ComponentProps) => React.ReactNode;
}

export function PlaygroundPage() {
  const { colors, typography, spacing } = useTheme();

  const [selectedComponent, setSelectedComponent] = useState<ComponentName>('Button');
  const [props, setProps] = useState<ComponentProps>({
    text: 'Click me',
    primary: false,
    danger: false,
  });

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.xl,
    padding: spacing.xl,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: typography.fontSizeLarge,
    fontWeight: 'bold',
    color: colors.fg,
    fontFamily: typography.fontFamily,
    margin: 0,
    letterSpacing: 1,
  };

  const subtitleStyle: React.CSSProperties = {
    color: colors.dimFg,
    fontFamily: typography.fontFamily,
    margin: '8px 0 0 0',
    fontSize: typography.fontSizeDefault,
  };

  const playgroundGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: spacing.xl,
    minHeight: 400,
  };

  const sidebarStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.lg,
    borderRight: `1px solid ${colors.border}`,
    paddingRight: spacing.lg,
  };

  const componentListStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.sm,
  };

  const componentButtonStyle = (isActive: boolean): React.CSSProperties => ({
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    padding: '0 8px',
    height: 22,
    border: `1px solid ${isActive ? colors.yellow : colors.border}`,
    borderRadius: 0,
    backgroundColor: isActive ? colors.activeBg : 'transparent',
    color: isActive ? colors.yellow : colors.dimFg,
    cursor: 'pointer',
    transition: 'all 0.1s ease',
    textAlign: 'left',
  });

  const previewStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.lg,
  };

  const previewBoxStyle: React.CSSProperties = {
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.altBg,
    padding: spacing.lg,
    borderRadius: 0,
    minHeight: 200,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const propsFormStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.md,
  };

  const propRowStyle: React.CSSProperties = {
    display: 'flex',
    gap: spacing.md,
    alignItems: 'center',
  };

  const labelStyle: React.CSSProperties = {
    minWidth: 100,
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeSmall,
    color: colors.cyan,
    fontWeight: 'bold',
  };

  const inputStyle: React.CSSProperties = {
    flex: 1,
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    padding: '0 4px',
    height: 22,
    border: `1px solid ${colors.border}`,
    borderRadius: 0,
    backgroundColor: colors.bg,
    color: colors.fg,
  };

  const selectStyle: React.CSSProperties = {
    ...inputStyle,
  };

  const checkboxStyle: React.CSSProperties = {
    width: 16,
    height: 16,
    cursor: 'pointer',
  };

  const sliderStyle: React.CSSProperties = {
    flex: 1,
    height: 4,
    cursor: 'pointer',
  };

  const components: Record<ComponentName, ComponentConfig> = {
    Button: {
      name: 'DSButton',
      description: 'Interactive button component with variants',
      defaultProps: {
        text: 'Click me',
        primary: false,
        danger: false,
        disabled: false,
      },
      propControls: [
        { key: 'text', label: 'Text', type: 'text' },
        { key: 'primary', label: 'Primary', type: 'boolean' },
        { key: 'danger', label: 'Danger', type: 'boolean' },
        { key: 'disabled', label: 'Disabled', type: 'boolean' },
      ],
      renderer: (p) => <DSButton text={p.text || 'Click me'} primary={p.primary} danger={p.danger} disabled={p.disabled} />,
    },
    Tag: {
      name: 'DSTag',
      description: 'Lightweight tag component with color support',
      defaultProps: {
        text: 'retro',
        color: undefined,
      },
      propControls: [
        { key: 'text', label: 'Text', type: 'text' },
        { key: 'color', label: 'Color', type: 'select', options: ['cyan', 'yellow', 'green', 'red', 'magenta', 'blue'] },
      ],
      renderer: (p) => (
        <DSTag text={p.text || 'retro'} color={p.color ? colors[p.color as keyof typeof colors] : undefined} />
      ),
    },
    Badge: {
      name: 'DSBadge',
      description: 'Numeric badge with variant styles',
      defaultProps: {
        count: 5,
        variant: 'default',
      },
      propControls: [
        { key: 'count', label: 'Count', type: 'number', min: 0, max: 999 },
        { key: 'variant', label: 'Variant', type: 'select', options: ['default', 'success', 'warning', 'error'] },
      ],
      renderer: (p) => <DSBadge count={p.count ?? 5} variant={p.variant} />,
    },
    StatusBadge: {
      name: 'DSStatusBadge',
      description: 'Status indicator badge with icon',
      defaultProps: {
        text: 'Active',
        variant: 'success',
      },
      propControls: [
        { key: 'text', label: 'Text', type: 'text' },
        { key: 'variant', label: 'Variant', type: 'select', options: ['info', 'success', 'warning', 'error'] },
      ],
      renderer: (p) => <DSStatusBadge text={p.text || 'Active'} variant={p.variant} />,
    },
    ProgressBar: {
      name: 'DSProgressBar',
      description: 'Visual progress indicator with percentage',
      defaultProps: {
        value: 0.65,
        prefix: 'Loading:',
        suffix: '',
      },
      propControls: [
        { key: 'value', label: 'Value', type: 'slider', min: 0, max: 1 },
        { key: 'prefix', label: 'Prefix', type: 'text' },
        { key: 'suffix', label: 'Suffix', type: 'text' },
      ],
      renderer: (p) => <DSProgressBar value={p.value ?? 0.65} prefix={p.prefix} suffix={p.suffix} />,
    },
    TabBar: {
      name: 'DSTabBar',
      description: 'Tabbed navigation component',
      defaultProps: {
        activeIndex: 0,
        tabs: ['Overview', 'Details', 'Settings'],
      },
      propControls: [
        { key: 'activeIndex', label: 'Active Tab', type: 'number', min: 0, max: 2 },
      ],
      renderer: (p) => (
        <DSTabBar
          tabs={p.tabs}
          activeIndex={p.activeIndex}
          onTabClick={(i) => setProps({ ...props, activeIndex: i })}
        />
      ),
    },
  };

  const currentComponent = components[selectedComponent];
  const componentList = Object.keys(components) as ComponentName[];

  const handlePropChange = (key: string, value: any) => {
    setProps({ ...props, [key]: value });
  };

  return (
    <div style={containerStyle}>
      <div>
        <h1 style={titleStyle}>Playground</h1>
        <p style={subtitleStyle}>
          Explore components interactively and experiment with different props
        </p>
      </div>

      <div style={playgroundGridStyle}>
        {/* Sidebar - Component Selection & Props */}
        <div style={sidebarStyle}>
          <div>
            <p style={{ ...titleStyle, fontSize: typography.fontSizeMedium, marginBottom: spacing.md }}>
              Components
            </p>
            <div style={componentListStyle}>
              {componentList.map((comp) => (
                <button
                  key={comp}
                  style={componentButtonStyle(selectedComponent === comp)}
                  onClick={() => {
                    setSelectedComponent(comp);
                    setProps(components[comp].defaultProps);
                  }}
                >
                  {comp}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p style={{ ...titleStyle, fontSize: typography.fontSizeMedium, marginBottom: spacing.md }}>
              Props
            </p>
            <div style={propsFormStyle}>
              {currentComponent.propControls.map((control) => {
                const currentValue = props[control.key];

                if (control.type === 'text') {
                  return (
                    <div key={control.key} style={propRowStyle}>
                      <label style={labelStyle}>{control.label}</label>
                      <input
                        type="text"
                        value={currentValue || ''}
                        onChange={(e) => handlePropChange(control.key, e.target.value)}
                        style={inputStyle}
                      />
                    </div>
                  );
                }

                if (control.type === 'number') {
                  return (
                    <div key={control.key} style={propRowStyle}>
                      <label style={labelStyle}>{control.label}</label>
                      <input
                        type="number"
                        value={currentValue || 0}
                        min={control.min}
                        max={control.max}
                        onChange={(e) => handlePropChange(control.key, parseInt(e.target.value))}
                        style={inputStyle}
                      />
                    </div>
                  );
                }

                if (control.type === 'boolean') {
                  return (
                    <div key={control.key} style={propRowStyle}>
                      <label style={labelStyle}>{control.label}</label>
                      <input
                        type="checkbox"
                        checked={currentValue || false}
                        onChange={(e) => handlePropChange(control.key, e.target.checked)}
                        style={checkboxStyle}
                      />
                    </div>
                  );
                }

                if (control.type === 'select') {
                  return (
                    <div key={control.key} style={propRowStyle}>
                      <label style={labelStyle}>{control.label}</label>
                      <select
                        value={currentValue || ''}
                        onChange={(e) => handlePropChange(control.key, e.target.value)}
                        style={selectStyle}
                      >
                        <option value="">None</option>
                        {control.options?.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                }

                if (control.type === 'slider') {
                  return (
                    <div key={control.key} style={propRowStyle}>
                      <label style={labelStyle}>{control.label}</label>
                      <input
                        type="range"
                        min={control.min || 0}
                        max={control.max || 100}
                        step={control.max === 1 ? 0.01 : 1}
                        value={currentValue || 0}
                        onChange={(e) =>
                          handlePropChange(control.key, parseFloat(e.target.value))
                        }
                        style={sliderStyle}
                      />
                      <span style={{ ...labelStyle, minWidth: 40 }}>
                        {typeof currentValue === 'number' ? currentValue.toFixed(2) : currentValue}
                      </span>
                    </div>
                  );
                }

                return null;
              })}
            </div>
          </div>
        </div>

        {/* Preview - Component Display */}
        <div style={previewStyle}>
          <div>
            <p style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>
              {currentComponent.name}
            </p>
            <p style={subtitleStyle}>{currentComponent.description}</p>
          </div>

          <div style={previewBoxStyle}>
            {currentComponent.renderer(props)}
          </div>

          <div style={{ border: `1px solid ${colors.border}`, backgroundColor: colors.altBg, padding: spacing.lg }}>
            <p style={{ ...labelStyle, marginBottom: spacing.sm }}>Current Props</p>
            <pre
              style={{
                fontFamily: typography.fontFamily,
                fontSize: typography.fontSizeSmall,
                color: colors.cyan,
                margin: 0,
                overflow: 'auto',
                maxHeight: 150,
              }}
            >
              {JSON.stringify(props, null, 2)}
            </pre>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div style={{ border: `1px solid ${colors.border}`, backgroundColor: colors.altBg, padding: spacing.lg }}>
        <p style={{ ...titleStyle, fontSize: typography.fontSizeDefault, color: colors.yellow }}>
          Playground Tips
        </p>
        <ul style={{ color: colors.dimFg, fontFamily: typography.fontFamily, margin: 0, paddingLeft: spacing.lg }}>
          <li>Select a component from the left panel</li>
          <li>Adjust props in the form to see live changes</li>
          <li>Text inputs accept any string value</li>
          <li>Toggle boolean props with checkboxes</li>
          <li>Use sliders for numeric ranges</li>
          <li>Select dropdowns for predefined options</li>
        </ul>
      </div>
    </div>
  );
}
