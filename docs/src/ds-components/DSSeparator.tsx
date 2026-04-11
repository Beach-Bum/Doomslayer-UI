import React from 'react';
import { useTheme } from '../theme';

interface DSSeparatorProps {
  orientation?: 'horizontal' | 'vertical';
}

export function DSSeparator({ orientation = 'horizontal' }: DSSeparatorProps) {
  const { colors } = useTheme();

  const style: React.CSSProperties =
    orientation === 'horizontal'
      ? {
          height: 1,
          backgroundColor: colors.border,
          width: '100%',
        }
      : {
          width: 1,
          backgroundColor: colors.border,
          height: '100%',
        };

  return <div style={style} />;
}
