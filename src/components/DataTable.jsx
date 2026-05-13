import { useState } from 'react';
import { useTheme } from '../theme/ThemeProvider.jsx';

/**
 * DataTable — a small, theme-aware table.
 *
 * Props:
 *   columns: [{ key, label, align?, format? }]
 *   rows:    array of objects with keys matching column keys
 */
export function DataTable({ columns, rows }) {
  const { theme } = useTheme();
  const [hoverIdx, setHoverIdx] = useState(null);

  return (
    <div style={{ overflowX: 'auto' }}>
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontFamily: theme.font.family.sans,
          fontSize: theme.font.size.sm,
        }}
      >
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{
                  textAlign: col.align ?? 'left',
                  padding: `${theme.space.md} ${theme.space.lg}`,
                  color: theme.text.tertiary,
                  fontWeight: theme.font.weight.medium,
                  fontSize: theme.font.size.xs,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  borderBottom: `1px solid ${theme.border.default}`,
                }}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
              style={{
                background: hoverIdx === i ? theme.bg.surfaceHover : 'transparent',
                transition: 'background 120ms ease',
              }}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  style={{
                    textAlign: col.align ?? 'left',
                    padding: `${theme.space.md} ${theme.space.lg}`,
                    color: theme.text.primary,
                    borderBottom: `1px solid ${theme.border.subtle}`,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {col.format ? col.format(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
