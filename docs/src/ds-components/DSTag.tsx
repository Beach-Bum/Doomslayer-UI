import React from 'react';
import { useTheme } from '../theme';

interface DSTagProps {
  text: string;
  color?: string;
}

export function DSTag({ text, color }: DSTagProps) {
  const { colors, typography } = useTheme();

  const tagColor = color || colors.cyan;

  const style: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeSmall,
    height: 18,
    padding: '0 4px',
    border: `1px solid ${tagColor}`,
    borderRadius: 0,
    backgroundColor: 'transparent',
    color: tagColor,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    whiteSpace: 'nowrap',
  };

  return <span style={style}>{text}</span>;
}
