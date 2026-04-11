import React from 'react';
import { useTheme } from '../theme';

interface DSButtonProps {
  text: string;
  primary?: boolean;
  danger?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export function DSButton({
  text,
  primary = false,
  danger = false,
  disabled = false,
  onClick,
}: DSButtonProps) {
  const { colors, typography, metrics } = useTheme();

  let borderColor = colors.border;
  let textColor = colors.dimFg;

  if (danger) {
    borderColor = colors.red;
    textColor = colors.red;
  } else if (primary) {
    borderColor = colors.blue;
    textColor = colors.blue;
  }

  const baseStyle: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    height: metrics.buttonHeight,
    padding: '0 4px',
    border: `1px solid ${borderColor}`,
    borderRadius: 0,
    backgroundColor: 'transparent',
    color: textColor,
    cursor: disabled ? 'default' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    pointerEvents: disabled ? 'none' : 'auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    whiteSpace: 'nowrap',
    transition: 'all 0.1s ease',
  };

  const [isActive, setIsActive] = React.useState(false);

  const hoverStyle: React.CSSProperties = isActive
    ? {
        ...baseStyle,
        backgroundColor: colors.activeBg,
      }
    : baseStyle;

  return (
    <button
      style={hoverStyle}
      onClick={onClick}
      onMouseDown={() => setIsActive(true)}
      onMouseUp={() => setIsActive(false)}
      onMouseLeave={() => setIsActive(false)}
      disabled={disabled}
    >
      [{text}]
    </button>
  );
}
