import React, { useState } from 'react';
import { useTheme } from '../theme';
import { CodeBlock } from './CodeBlock';

interface ComponentDemoProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  code: string;
}

export const ComponentDemo: React.FC<ComponentDemoProps> = ({
  title,
  description,
  children,
  code,
}) => {
  const { colors, typography, spacing } = useTheme();
  const [showCode, setShowCode] = useState(false);

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.lg,
    marginBottom: spacing.xl * 2,
  };

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.sm,
  };

  const titleStyle: React.CSSProperties = {
    color: colors.fg,
    fontSize: typography.fontSizeLarge,
    fontWeight: 'bold',
    margin: 0,
    letterSpacing: 0.5,
  };

  const descriptionStyle: React.CSSProperties = {
    color: colors.dimFg,
    fontSize: typography.fontSizeDefault,
    margin: 0,
  };

  const previewStyle: React.CSSProperties = {
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.altBg,
    padding: spacing.lg,
    borderRadius: 0,
    minHeight: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const toggleButtonStyle: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    padding: `0 ${spacing.lg}px`,
    height: 22,
    border: `1px solid ${colors.border}`,
    borderRadius: 0,
    backgroundColor: colors.statusBg,
    color: colors.cyan,
    cursor: 'pointer',
    alignSelf: 'flex-start',
    transition: 'all 0.1s ease',
    display: 'flex',
    alignItems: 'center',
    gap: spacing.md,
  };

  const [isActive, setIsActive] = React.useState(false);

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h2 style={titleStyle}>{title}</h2>
        {description && <p style={descriptionStyle}>{description}</p>}
      </div>

      <div style={previewStyle}>
        {children}
      </div>

      <button
        style={{
          ...toggleButtonStyle,
          backgroundColor: isActive ? colors.activeBg : colors.statusBg,
        }}
        onClick={() => setShowCode(!showCode)}
        onMouseDown={() => setIsActive(true)}
        onMouseUp={() => setIsActive(false)}
        onMouseLeave={() => setIsActive(false)}
      >
        {showCode ? '[Hide Code]' : '[Show Code]'}
      </button>

      {showCode && (
        <CodeBlock code={code} language="typescript" />
      )}
    </div>
  );
};
