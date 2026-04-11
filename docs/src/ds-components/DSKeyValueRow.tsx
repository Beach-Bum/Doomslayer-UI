import React from 'react';
import { useTheme } from '../theme';

interface DSKeyValueRowProps {
  label: string;
  value: string;
  copyable?: boolean;
  onCopy?: (text: string) => void;
}

export function DSKeyValueRow({ label, value, copyable = false, onCopy }: DSKeyValueRowProps) {
  const { colors, typography, metrics } = useTheme();
  const [showCopied, setShowCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setShowCopied(true);
    onCopy?.(value);
    setTimeout(() => setShowCopied(false), 1500);
  };

  const containerStyle: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    height: metrics.rowHeight,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  };

  const labelStyle: React.CSSProperties = {
    minWidth: 120,
    color: colors.dimFg,
    whiteSpace: 'nowrap',
  };

  const valueStyle: React.CSSProperties = {
    flex: 1,
    color: colors.cyan,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  };

  const copyButtonStyle: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    padding: '0 4px',
    backgroundColor: 'transparent',
    border: 'none',
    color: colors.blue,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  };

  return (
    <div style={containerStyle}>
      <span style={labelStyle}>{label}</span>
      <span style={valueStyle}>{value}</span>
      {copyable && (
        <button
          style={copyButtonStyle}
          onClick={handleCopy}
          title="Copy to clipboard"
        >
          {showCopied ? '[copied]' : '[copy]'}
        </button>
      )}
    </div>
  );
}
