import React from 'react';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { nightOwl } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import { useTheme } from '../theme';

interface CodeBlockProps {
  code: string;
  language?: string;
}

export function CodeBlock({ code, language = 'typescript' }: CodeBlockProps) {
  const { colors, typography, spacing } = useTheme();

  const containerStyle: React.CSSProperties = {
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.altBg,
    padding: spacing.lg,
    borderRadius: 0,
    overflow: 'auto',
    fontSize: typography.fontSizeSmall,
    fontFamily: typography.fontFamily,
  };

  return (
    <div style={containerStyle}>
      <SyntaxHighlighter
        language={language}
        style={nightOwl}
        customStyle={{
          backgroundColor: colors.altBg,
          color: colors.fg,
          fontFamily: typography.fontFamily,
          fontSize: typography.fontSizeSmall,
          padding: 0,
          margin: 0,
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}
