import React from 'react';
import { useTheme } from '../theme';

interface DSBadgeProps {
  count: number;
  variant?: 'default' | 'success' | 'warning' | 'error';
}

export function DSBadge({ count, variant = 'default' }: DSBadgeProps) {
  const { colors, typography } = useTheme();

  let badgeColor = colors.fg;

  if (variant === 'success') {
    badgeColor = colors.cyan;
  } else if (variant === 'warning') {
    badgeColor = colors.yellow;
  } else if (variant === 'error') {
    badgeColor = colors.red;
  }

  const style: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeSmall,
    fontWeight: 'bold',
    height: 18,
    padding: '0 4px',
    border: `1px solid ${badgeColor}`,
    borderRadius: 0,
    backgroundColor: 'transparent',
    color: badgeColor,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    whiteSpace: 'nowrap',
  };

  return <span style={style}>{count}</span>;
}
