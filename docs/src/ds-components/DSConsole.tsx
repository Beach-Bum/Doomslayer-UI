import React from 'react';
import { useTheme } from '../theme';

interface ConsoleLine {
  message: string;
  color?: string;
}

interface DSConsoleProps {
  lines: ConsoleLine[];
}

export function DSConsole({ lines }: DSConsoleProps) {
  const { colors, typography } = useTheme();
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [lines]);

  const containerStyle: React.CSSProperties = {
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.bg,
    padding: 8,
    height: 200,
    overflow: 'auto',
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
  };

  const lineStyle = (color?: string): React.CSSProperties => ({
    color: color || colors.fg,
    lineHeight: 1.6,
    margin: 0,
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
  });

  return (
    <div ref={containerRef} style={containerStyle}>
      {lines.map((line, idx) => (
        <div key={idx} style={lineStyle(line.color)}>
          {line.message}
        </div>
      ))}
    </div>
  );
}
