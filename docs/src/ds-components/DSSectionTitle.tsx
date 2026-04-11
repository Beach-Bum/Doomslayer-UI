import React from 'react';
import { useTheme } from '../theme';

interface DSSectionTitleProps {
  text: string;
  small?: boolean;
}

export function DSSectionTitle({ text, small = false }: DSSectionTitleProps) {
  const { colors, typography } = useTheme();

  const fontSize = small ? typography.fontSizeMedium : typography.fontSizeLarge;

  const style: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize,
    fontWeight: 'bold',
    color: colors.fg,
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  };

  const decoratorStyle: React.CSSProperties = {
    color: colors.border,
  };

  return (
    <div style={style}>
      <span style={decoratorStyle}>├─</span>
      <span>{text}</span>
      <span style={decoratorStyle}>─</span>
    </div>
  );
}
