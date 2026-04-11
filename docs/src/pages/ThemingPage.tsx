import React, { useState } from 'react';
import { useTheme } from '../theme';
import { CodeBlock } from '../components/CodeBlock';
import { themes, themeNames } from '../theme/themes';

export function ThemingPage() {
  const { colors, typography, spacing, setTheme, currentTheme } = useTheme();
  const [selectedTheme, setSelectedTheme] = useState(currentTheme);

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

  const sectionStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.md,
  };

  const descriptionStyle: React.CSSProperties = {
    color: colors.dimFg,
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    lineHeight: 1.6,
  };

  const themeGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: spacing.lg,
    marginTop: spacing.lg,
  };

  const themeCardStyle = (isActive: boolean): React.CSSProperties => ({
    border: `2px solid ${isActive ? colors.yellow : colors.border}`,
    backgroundColor: colors.altBg,
    padding: spacing.lg,
    borderRadius: 0,
    cursor: 'pointer',
    transition: 'all 0.1s ease',
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.md,
  });

  const themeNameStyle: React.CSSProperties = {
    fontSize: typography.fontSizeDefault,
    fontWeight: 'bold',
    color: colors.fg,
    fontFamily: typography.fontFamily,
    margin: 0,
  };

  const colorPreviewStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: spacing.sm,
  };

  const colorDotStyle = (color: string): React.CSSProperties => ({
    width: 20,
    height: 20,
    backgroundColor: color,
    border: `1px solid ${colors.border}`,
    borderRadius: 0,
  });

  const codeExampleStyle: React.CSSProperties = {
    marginTop: spacing.md,
  };

  const featureListStyle: React.CSSProperties = {
    color: colors.dimFg,
    fontFamily: typography.fontFamily,
    margin: 0,
    paddingLeft: spacing.lg,
  };

  const qmlCode = `import QtQuick
import QtQuick.Controls

ApplicationWindow {
  id: root
  visible: true

  property var theme: DoomslayerTheme.default

  Rectangle {
    anchors.fill: parent
    color: theme.colors.bg

    Text {
      color: theme.colors.yellow
      font.family: theme.typography.fontFamily
      text: "Welcome to Doomslayer UI"
    }
  }
}`;

  const reactCode = `import { useTheme } from 'doomslayer-ui/theme';

function MyComponent() {
  const { colors, typography, spacing, currentTheme, setTheme } = useTheme();

  return (
    <div style={{ backgroundColor: colors.bg, color: colors.fg }}>
      <h1 style={{ color: colors.yellow }}>Current Theme: {currentTheme}</h1>
      <button onClick={() => setTheme('dracula')}>
        Switch to Dracula
      </button>
    </div>
  );
}`;

  const handleThemeChange = (themeName: string) => {
    setSelectedTheme(themeName);
    setTheme(themeName);
  };

  return (
    <div style={containerStyle}>
      <div>
        <h1 style={titleStyle}>Theming</h1>
        <p style={subtitleStyle}>
          Understand and customize the Doomslayer theme system
        </p>
      </div>

      {/* Overview */}
      <div style={sectionStyle}>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>Theme System</h2>
        <p style={descriptionStyle}>
          Doomslayer UI includes 7 carefully curated themes that provide different color schemes
          while maintaining the retro terminal aesthetic. All themes use the same token names,
          making it easy to switch between them without changing component code.
        </p>
        <ul style={featureListStyle}>
          <li>7 complete themes included</li>
          <li>Instant theme switching with useTheme hook</li>
          <li>Consistent token names across all themes</li>
          <li>Perfect contrast for accessibility</li>
          <li>Terminal-inspired color palettes</li>
        </ul>
      </div>

      {/* Theme Selector & Preview */}
      <div style={sectionStyle}>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>Select a Theme</h2>
        <div style={themeGridStyle}>
          {themeNames.map((themeName) => {
            const themeColor = themes[themeName];
            const isActive = selectedTheme === themeName;
            return (
              <div
                key={themeName}
                style={themeCardStyle(isActive)}
                onClick={() => handleThemeChange(themeName)}
              >
                <p style={themeNameStyle}>{themeName}</p>
                <div style={colorPreviewStyle}>
                  <div style={colorDotStyle(themeColor.bg)} title="Background" />
                  <div style={colorDotStyle(themeColor.fg)} title="Foreground" />
                  <div style={colorDotStyle(themeColor.red)} title="Red" />
                  <div style={colorDotStyle(themeColor.yellow)} title="Yellow" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* QML Usage */}
      <div style={sectionStyle}>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>QML Usage</h2>
        <p style={descriptionStyle}>
          In QML/Qt Quick applications, access the theme system through the DoomslayerTheme singleton.
        </p>
        <div style={codeExampleStyle}>
          <CodeBlock code={qmlCode} language="qml" />
        </div>
        <p style={descriptionStyle}>
          Available theme objects: default, solarized, nord, dracula, monokai, ayu-dark, ayu-light
        </p>
      </div>

      {/* React Usage */}
      <div style={sectionStyle}>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>React Usage</h2>
        <p style={descriptionStyle}>
          In React applications, wrap your app with ThemeProvider and use the useTheme hook
          to access colors, typography, spacing, and theme control.
        </p>
        <div style={codeExampleStyle}>
          <CodeBlock code={reactCode} language="typescript" />
        </div>
      </div>

      {/* Theme Details */}
      <div style={sectionStyle}>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>Available Themes</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: spacing.lg }}>
          <div style={{ border: `1px solid ${colors.border}`, backgroundColor: colors.altBg, padding: spacing.lg }}>
            <p style={{ ...titleStyle, fontSize: typography.fontSizeDefault, color: colors.cyan }}>Default</p>
            <p style={descriptionStyle}>
              A classic dark theme with balanced colors. Great for long coding sessions.
            </p>
          </div>

          <div style={{ border: `1px solid ${colors.border}`, backgroundColor: colors.altBg, padding: spacing.lg }}>
            <p style={{ ...titleStyle, fontSize: typography.fontSizeDefault, color: colors.green }}>Solarized</p>
            <p style={descriptionStyle}>
              Science-based color theme with excellent readability and reduced eye strain.
            </p>
          </div>

          <div style={{ border: `1px solid ${colors.border}`, backgroundColor: colors.altBg, padding: spacing.lg }}>
            <p style={{ ...titleStyle, fontSize: typography.fontSizeDefault, color: colors.blue }}>Nord</p>
            <p style={descriptionStyle}>
              Arctic, north-bluish color palette with soft, cold colors for calm interfaces.
            </p>
          </div>

          <div style={{ border: `1px solid ${colors.border}`, backgroundColor: colors.altBg, padding: spacing.lg }}>
            <p style={{ ...titleStyle, fontSize: typography.fontSizeDefault, color: colors.magenta }}>Dracula</p>
            <p style={descriptionStyle}>
              Dark theme inspired by the famous Dracula color scheme with vibrant accents.
            </p>
          </div>

          <div style={{ border: `1px solid ${colors.border}`, backgroundColor: colors.altBg, padding: spacing.lg }}>
            <p style={{ ...titleStyle, fontSize: typography.fontSizeDefault, color: colors.yellow }}>Monokai</p>
            <p style={descriptionStyle}>
              Popular code editor theme with high contrast and vibrant syntax highlighting colors.
            </p>
          </div>

          <div style={{ border: `1px solid ${colors.border}`, backgroundColor: colors.altBg, padding: spacing.lg }}>
            <p style={{ ...titleStyle, fontSize: typography.fontSizeDefault, color: colors.cyan }}>Ayu Dark</p>
            <p style={descriptionStyle}>
              Modern dark theme with balanced contrast and sophisticated color palette.
            </p>
          </div>

          <div style={{ border: `1px solid ${colors.border}`, backgroundColor: colors.altBg, padding: spacing.lg }}>
            <p style={{ ...titleStyle, fontSize: typography.fontSizeDefault, color: colors.green }}>Ayu Light</p>
            <p style={descriptionStyle}>
              Light theme for daytime use with warm, friendly colors and excellent readability.
            </p>
          </div>
        </div>
      </div>

      {/* Customization Guide */}
      <div style={sectionStyle}>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>Creating Custom Themes</h2>
        <p style={descriptionStyle}>
          To create a custom theme, define a new theme object with all required color tokens
          and register it with the theme system. All tokens must be valid hex color values.
        </p>
        <div style={codeExampleStyle}>
          <CodeBlock
            code={`const customTheme: ThemeColors = {
  bg: '#1a1a1a',
  fg: '#e0e0e0',
  red: '#ff6b6b',
  green: '#51cf66',
  yellow: '#ffd43b',
  blue: '#74c0fc',
  magenta: '#da77f2',
  cyan: '#80d8ff',
  white: '#e0e0e0',
  dimFg: '#828282',
  statusBg: '#242424',
  activeBg: '#333333',
  border: '#505050',
  altBg: '#1f1f1f',
};

registerTheme('my-theme', customTheme);`}
            language="typescript"
          />
        </div>
      </div>
    </div>
  );
}
