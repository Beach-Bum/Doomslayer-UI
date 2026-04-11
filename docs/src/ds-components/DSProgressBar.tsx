import React from 'react';
import { useTheme } from '../theme';

interface DSProgressBarProps {
  value: number;
  prefix?: string;
  suffix?: string;
}

export function DSProgressBar({ value, prefix = '', suffix = '' }: DSProgressBarProps) {
  const { colors, typography } = useTheme();

  const clamped = Math.max(0, Math.min(1, value));
  const filledChars = Math.floor(clamped * 20);
  const emptyChars = 20 - filledChars;

  let barColor = colors.red;
  if (clamped > 0.75) {
    barColor = colors.yellow;
  }
  if (clamped > 0.9) {
    barColor = colors.cyan;
  }

  const filled = '█'.repeat(filledChars);
  const empty = '▒'.repeat(emptyChars);
  const percentage = Math.round(clamped * 100);

  const containerStyle: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  };

  const barStyle: React.CSSProperties = {
    color: barColor,
    whiteSpace: 'pre',
    letterSpacing: 0,
  };

  const percentStyle: React.CSSProperties = {
    color: colors.dimFg,
    minWidth: 30,
    textAlign: 'right',
  };

  return (
    <div style={containerStyle}>
      {prefix && <span>{prefix}</span>}
      <span style={barStyle}>
        {filled}
        {empty}
      </span>
      <span style={percentStyle}>{percentage}%</span>
      {suffix && <span>{suffix}</span>}
    </div>
  );
}
