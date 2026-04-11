import React from 'react';
import { useTheme } from '../theme';

interface DSFilterButtonProps {
  text: string;
  active?: boolean;
  onClick?: () => void;
}

export function DSFilterButton({ text, active = false, onClick }: DSFilterButtonProps) {
  const { colors, typography } = useTheme();

  const [isHovered, setIsHovered] = React.useState(false);

  const style: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    height: 20,
    padding: '0 6px',
    border: `1px solid ${active ? colors.blue : colors.border}`,
    borderRadius: 0,
    backgroundColor: isHovered || active ? colors.statusBg : 'transparent',
    color: active ? colors.yellow : colors.dimFg,
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    whiteSpace: 'nowrap',
    transition: 'all 0.1s ease',
  };

  return (
    <button
      style={style}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {text}
    </button>
  );
}
