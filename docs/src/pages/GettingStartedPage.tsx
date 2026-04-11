import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../theme';
import { CodeBlock } from '../components/CodeBlock';

export function GettingStartedPage() {
  const { colors, typography, spacing } = useTheme();

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.xl,
    padding: spacing.xl,
  };

  const heroSectionStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: spacing.lg,
    textAlign: 'center',
    paddingBottom: spacing.xl * 2,
    borderBottom: `1px solid ${colors.border}`,
  };

  const doomguyStyle: React.CSSProperties = {
    width: 64,
    height: 64,
    imageRendering: 'pixelated' as any,
  };

  const mainTitleStyle: React.CSSProperties = {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.yellow,
    fontFamily: typography.fontFamily,
    margin: 0,
    letterSpacing: 2,
  };

  const subtitleStyle: React.CSSProperties = {
    fontSize: typography.fontSizeMedium,
    color: colors.fg,
    fontFamily: typography.fontFamily,
    margin: 0,
    maxWidth: 600,
    lineHeight: 1.6,
  };

  const descriptionStyle: React.CSSProperties = {
    fontSize: typography.fontSizeDefault,
    color: colors.dimFg,
    fontFamily: typography.fontFamily,
    margin: 0,
    maxWidth: 600,
    lineHeight: 1.6,
  };

  const sectionStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.md,
  };

  const sectionTitleStyle: React.CSSProperties = {
    fontSize: typography.fontSizeLarge,
    fontWeight: 'bold',
    color: colors.fg,
    fontFamily: typography.fontFamily,
    margin: 0,
    letterSpacing: 1,
  };

  const quickStartCodeStyle: React.CSSProperties = {
    marginTop: spacing.md,
  };

  const featureGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: spacing.lg,
    marginTop: spacing.md,
  };

  const featureItemStyle: React.CSSProperties = {
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.altBg,
    padding: spacing.lg,
    borderRadius: 0,
  };

  const featureLabelStyle: React.CSSProperties = {
    color: colors.cyan,
    fontSize: typography.fontSizeDefault,
    fontWeight: 'bold',
    margin: '0 0 4px 0',
    fontFamily: typography.fontFamily,
  };

  const featureDescStyle: React.CSSProperties = {
    color: colors.dimFg,
    fontSize: typography.fontSizeSmall,
    margin: 0,
    fontFamily: typography.fontFamily,
  };

  const linksContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: spacing.lg,
    marginTop: spacing.lg,
    flexWrap: 'wrap',
  };

  const linkButtonStyle: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    padding: '0 8px',
    height: 22,
    border: `1px solid ${colors.cyan}`,
    borderRadius: 0,
    backgroundColor: 'transparent',
    color: colors.cyan,
    cursor: 'pointer',
    transition: 'all 0.1s ease',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
  };

  const installCode = `npm install doomslayer-ui
# or
yarn add doomslayer-ui

import { ThemeProvider } from 'doomslayer-ui/theme';
import { DSButton, DSTag } from 'doomslayer-ui/components';

function App() {
  return (
    <ThemeProvider>
      <DSButton text="Click me" primary />
      <DSTag text="retro" color="#81a2be" />
    </ThemeProvider>
  );
}`;

  return (
    <div style={containerStyle}>
      {/* ASCII Banner */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: spacing.lg,
        paddingBottom: spacing.xl * 2,
        borderBottom: `1px solid ${colors.border}`,
      }}>
        <pre style={{
          fontFamily: typography.fontFamily,
          fontSize: 5.5,
          lineHeight: 1.1,
          color: colors.yellow,
          margin: 0,
          whiteSpace: 'pre',
          overflow: 'hidden',
          letterSpacing: 0.5,
          textAlign: 'center',
        }}>{`++------------------------------------------------------------------------------------------------------------------------++
++------------------------------------------------------------------------------------------------------------------------++
||                                                                                                                        ||
||        :::::::::   ::::::::   ::::::::    :::   :::    ::::::::  :::            :::   :::   ::: :::::::::: :::::::::   ||
||       :+:    :+: :+:    :+: :+:    :+:  :+:+: :+:+:  :+:    :+: :+:          :+: :+: :+:   :+: :+:        :+:    :+:   ||
||      +:+    +:+ +:+    +:+ +:+    +:+ +:+ +:+:+ +:+ +:+        +:+         +:+   +:+ +:+ +:+  +:+        +:+    +:+    ||
||     +#+    +:+ +#+    +:+ +#+    +:+ +#+  +:+  +#+ +#++:++#++ +#+        +#++:++#++: +#++:   +#++:++#   +#++:++#:      ||
||    +#+    +#+ +#+    +#+ +#+    +#+ +#+       +#+        +#+ +#+        +#+     +#+  +#+    +#+        +#+    +#+      ||
||   #+#    #+# #+#    #+# #+#    #+# #+#       #+# #+#    #+# #+#        #+#     #+#  #+#    #+#        #+#    #+#       ||
||  #########   ########   ########  ###       ###  ########  ########## ###     ###  ###    ########## ###    ###        ||
||                                                                                                                        ||
||                                                                                                                        ||
++------------------------------------------------------------------------------------------------------------------------++
++------------------------------------------------------------------------------------------------------------------------++`}</pre>
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing.lg }}>
          <img
            src={import.meta.env.BASE_URL + 'doomguy.png'}
            alt="Doomguy"
            style={doomguyStyle}
          />
          <div>
            <p style={subtitleStyle}>
              A retro terminal-aesthetic design system for the Logos Agora marketplace.
            </p>
            <p style={{ ...descriptionStyle, marginTop: 4 }}>
              Built for QML/Qt Quick applications in the Logos Basecamp ecosystem.
              7 themes. 17 components. One singleton.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Start Section */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Quick Start</h2>
        <div style={quickStartCodeStyle}>
          <CodeBlock code={installCode} language="bash" />
        </div>
      </div>

      {/* Features Section */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Features</h2>
        <div style={featureGridStyle}>
          <div style={featureItemStyle}>
            <p style={featureLabelStyle}>7 Themes</p>
            <p style={featureDescStyle}>
              Default, Solarized, Nord, Dracula, Monokai, Ayu Dark & Light
            </p>
          </div>
          <div style={featureItemStyle}>
            <p style={featureLabelStyle}>15+ Components</p>
            <p style={featureDescStyle}>
              Button, Tag, Badge, ProgressBar, TabBar, and more
            </p>
          </div>
          <div style={featureItemStyle}>
            <p style={featureLabelStyle}>Terminal Aesthetic</p>
            <p style={featureDescStyle}>
              Pixel-perfect retro design with classic monospace fonts
            </p>
          </div>
          <div style={featureItemStyle}>
            <p style={featureLabelStyle}>Fully Typed</p>
            <p style={featureDescStyle}>
              Complete TypeScript support with IntelliSense and type safety
            </p>
          </div>
          <div style={featureItemStyle}>
            <p style={featureLabelStyle}>Theme Switching</p>
            <p style={featureDescStyle}>
              Instant theme changes via useTheme hook
            </p>
          </div>
          <div style={featureItemStyle}>
            <p style={featureLabelStyle}>QML/Qt Ready</p>
            <p style={featureDescStyle}>
              Designed for Logos Basecamp integration
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Section */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Explore</h2>
        <div style={linksContainerStyle}>
          <Link to="/colors" style={linkButtonStyle}>
            [Colors]
          </Link>
          <Link to="/typography" style={linkButtonStyle}>
            [Typography]
          </Link>
          <Link to="/spacing" style={linkButtonStyle}>
            [Spacing]
          </Link>
          <Link to="/theming" style={linkButtonStyle}>
            [Theming]
          </Link>
          <Link to="/playground" style={linkButtonStyle}>
            [Playground]
          </Link>
        </div>
      </div>
    </div>
  );
}
