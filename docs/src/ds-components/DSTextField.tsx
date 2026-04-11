import React from 'react';
import { useTheme } from '../theme';

interface DSTextFieldProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  readOnly?: boolean;
}

export function DSTextField({
  value,
  onChange,
  placeholder = '',
  readOnly = false,
}: DSTextFieldProps) {
  const { colors, typography, metrics } = useTheme();
  const [isFocused, setIsFocused] = React.useState(false);

  const borderColor = isFocused ? colors.blue : colors.border;

  const style: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    height: metrics.inputHeight,
    width: '100%',
    padding: '0 4px',
    border: `1px solid ${borderColor}`,
    borderRadius: 0,
    backgroundColor: colors.bg,
    color: colors.fg,
    boxSizing: 'border-box',
    transition: 'all 0.1s ease',
  };

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      placeholder={placeholder}
      readOnly={readOnly}
      style={{
        ...style,
        color: readOnly ? colors.dimFg : colors.fg,
      }}
    />
  );
}
