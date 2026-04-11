import React from 'react';
import { useTheme } from '../theme';

interface DSTextAreaProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  readOnly?: boolean;
}

export function DSTextArea({
  value,
  onChange,
  placeholder = '',
  readOnly = false,
}: DSTextAreaProps) {
  const { colors, typography } = useTheme();
  const [isFocused, setIsFocused] = React.useState(false);

  const borderColor = isFocused ? colors.blue : colors.border;

  const style: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    height: 60,
    width: '100%',
    padding: 4,
    border: `1px solid ${borderColor}`,
    borderRadius: 0,
    backgroundColor: colors.bg,
    color: colors.fg,
    boxSizing: 'border-box',
    resize: 'none',
    overflow: 'auto',
    transition: 'all 0.1s ease',
  };

  return (
    <textarea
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
