import React from 'react';
import { useTheme } from '../theme';

export interface PropDefinition {
  name: string;
  type: string;
  default?: string;
  description: string;
}

interface PropsTableProps {
  props: PropDefinition[];
}

export function PropsTable({ props }: PropsTableProps) {
  const { colors, typography, spacing } = useTheme();

  const tableStyle: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'collapse',
    border: `1px solid ${colors.border}`,
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
  };

  const headerCellStyle: React.CSSProperties = {
    padding: `${spacing.md}px ${spacing.lg}px`,
    backgroundColor: colors.statusBg,
    color: colors.dimFg,
    textAlign: 'left',
    fontWeight: 'bold',
    borderRight: `1px solid ${colors.border}`,
    borderBottom: `1px solid ${colors.border}`,
    fontSize: 10,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  };

  const getCellStyle = (index: number, rowIndex: number): React.CSSProperties => {
    const isLastColumn = index === 3;
    return {
      padding: `${spacing.md}px ${spacing.lg}px`,
      borderRight: !isLastColumn ? `1px solid ${colors.border}` : 'none',
      borderBottom: `1px solid ${colors.border}`,
      backgroundColor: rowIndex % 2 === 0 ? colors.bg : colors.altBg,
      color: colors.fg,
    };
  };

  const nameCellStyle: React.CSSProperties = {
    color: colors.cyan,
    fontWeight: 'bold',
  };

  const typeCellStyle: React.CSSProperties = {
    color: colors.magenta,
    fontFamily: typography.fontFamily,
  };

  const defaultCellStyle: React.CSSProperties = {
    color: colors.yellow,
  };

  return (
    <table style={tableStyle}>
      <thead>
        <tr>
          <th style={headerCellStyle}>Name</th>
          <th style={headerCellStyle}>Type</th>
          <th style={headerCellStyle}>Default</th>
          <th style={headerCellStyle}>Description</th>
        </tr>
      </thead>
      <tbody>
        {props.map((prop, rowIndex) => (
          <tr key={prop.name}>
            <td style={{ ...getCellStyle(0, rowIndex), ...nameCellStyle }}>
              {prop.name}
            </td>
            <td style={{ ...getCellStyle(1, rowIndex), ...typeCellStyle }}>
              <code style={{ fontFamily: typography.fontFamily, fontSize: typography.fontSizeSmall }}>
                {prop.type}
              </code>
            </td>
            <td style={{ ...getCellStyle(2, rowIndex), ...defaultCellStyle }}>
              {prop.default || '-'}
            </td>
            <td style={getCellStyle(3, rowIndex)}>
              {prop.description}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
