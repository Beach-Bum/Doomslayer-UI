import React from 'react';
import { useTheme } from '../theme';

interface DSCardProps {
  title: string;
  children: React.ReactNode;
}

export function DSCard({ title, children }: DSCardProps) {
  const { colors, typography, spacing } = useTheme();

  const containerStyle: React.CSSProperties = {
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.bg,
    padding: spacing.md,
    borderRadius: 0,
  };

  const titleStyle: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    fontWeight: 'bold',
    color: colors.fg,
    marginBottom: spacing.sm,
  };

  const contentStyle: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
  };

  return (
    <div style={containerStyle}>
      <div style={titleStyle}>{title}</div>
      <div style={contentStyle}>{children}</div>
    </div>
  );
}
