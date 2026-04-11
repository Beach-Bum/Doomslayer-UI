import React from 'react';
import { useTheme } from '../theme';

interface ColumnDef {
  title: string;
  width: number;
  role: string;
  color?: string;
  bold?: boolean;
}

interface DSTableProps {
  columns: ColumnDef[];
  data: Record<string, string>[];
}

export function DSTable({ columns, data }: DSTableProps) {
  const { colors, typography } = useTheme();
  const [hoveredRowIndex, setHoveredRowIndex] = React.useState<number | null>(null);

  const tableStyle: React.CSSProperties = {
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeSmall,
    width: '100%',
    borderCollapse: 'collapse',
    border: `1px solid ${colors.border}`,
  };

  const headerCellStyle: React.CSSProperties = {
    backgroundColor: colors.statusBg,
    color: colors.dimFg,
    fontWeight: 'bold',
    fontSize: typography.fontSizeSmall,
    padding: 4,
    textAlign: 'left',
    whiteSpace: 'nowrap',
    borderRight: `1px solid ${colors.border}`,
    borderBottom: `1px solid ${colors.border}`,
  };

  const dataCellStyle = (
    rowIndex: number,
    columnColor?: string,
    columnBold?: boolean
  ): React.CSSProperties => ({
    padding: 4,
    borderRight: `1px solid ${colors.border}`,
    borderBottom: `1px solid ${colors.border}`,
    backgroundColor:
      hoveredRowIndex === rowIndex
        ? colors.statusBg
        : rowIndex % 2 === 0
          ? colors.bg
          : colors.altBg,
    color: columnColor || colors.fg,
    fontWeight: columnBold ? 'bold' : 'normal',
  });

  return (
    <table style={tableStyle}>
      <thead>
        <tr>
          {columns.map((col, idx) => (
            <th
              key={idx}
              style={{
                ...headerCellStyle,
                width: `${col.width}%`,
              }}
            >
              {col.title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIdx) => (
          <tr
            key={rowIdx}
            onMouseEnter={() => setHoveredRowIndex(rowIdx)}
            onMouseLeave={() => setHoveredRowIndex(null)}
          >
            {columns.map((col, colIdx) => (
              <td
                key={colIdx}
                style={{
                  ...dataCellStyle(rowIdx, col.color, col.bold),
                  width: `${col.width}%`,
                }}
              >
                {row[col.role] || ''}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
