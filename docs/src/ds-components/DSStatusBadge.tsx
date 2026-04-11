import React from 'react';
import { useTheme } from '../theme';

interface DSStatusBadgeProps {
  text: string;
  variant?: 'info' | 'success' | 'warning' | 'error';
}

export function DSStatusBadge({ text, variant = 'info' }: DSStatusBadgeProps) {
  const { colors, typography } = useTheme();

  let badgeColor = colors.blue;
  let icon = '·';

  if (variant === 'success') {
    badgeColor = colors.cyan;
    icon = '✓';
  } else if (variant === 'warning') {
    badgeColor = colors.yellow;
    icon = '!';
  } else if (variant === 'error') {
    badgeColor = colors.red;
    icon = '✗';
  }

  const style: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    height: 20,
    padding: '0 6px',
    border: `1px solid ${badgeColor}`,
    borderRadius: 0,
    backgroundColor: 'transparent',
    color: badgeColor,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    whiteSpace: 'nowrap',
  };

  return (
    <span style={style}>
      <span>{icon}</span>
      <span>{text}</span>
    </span>
  );
}
