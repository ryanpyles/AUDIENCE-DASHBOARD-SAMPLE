import { useTheme } from '../theme/ThemeProvider.jsx';
import { Card } from '../components/Card.jsx';
import { PageHeader } from '../components/PageHeader.jsx';

function formatValue(value, unit) {
  if (value === null) return '—';
  const formatted = Math.abs(value) >= 10 ? value.toFixed(1) : value.toFixed(2);
  return `${formatted}${unit ?? ''}`;
}

function formatDelta(delta) {
  if (delta === null || delta === 0) return '0';
  const sign = delta > 0 ? '+' : '';
  return `${sign}${delta.toFixed(1)}`;
}

export function Overview({ study }) {
  const { theme } = useTheme();
  const rows = study.pages.overview;

  return (
    <div>
      <PageHeader
        title="Overview"
        subtitle={`${study.client} · Fielded ${study.fielded}`}
      />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: theme.space.lg,
        }}
      >
        {rows.map((row) => {
          const isPositive = (row.delta ?? 0) > 0;
          const isNegative = (row.delta ?? 0) < 0;
          const deltaColor = isPositive
            ? theme.status.positive
            : isNegative
              ? theme.status.negative
              : theme.text.tertiary;

          return (
            <Card key={row.metric} padding="xl">
              <div
                style={{
                  fontFamily: theme.font.family.sans,
                  fontSize: theme.font.size.xs,
                  color: theme.text.tertiary,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  marginBottom: theme.space.sm,
                }}
              >
                {row.metric}
              </div>
              <div
                style={{
                  fontFamily: theme.font.family.sans,
                  fontSize: theme.font.size['2xl'],
                  fontWeight: theme.font.weight.semibold,
                  color: theme.text.primary,
                  lineHeight: theme.font.leading.tight,
                  letterSpacing: '-0.02em',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {formatValue(row.value, row.unit)}
              </div>
              <div
                style={{
                  marginTop: theme.space.sm,
                  fontFamily: theme.font.family.mono,
                  fontSize: theme.font.size.sm,
                  color: deltaColor,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {formatDelta(row.delta)}
                <span style={{ color: theme.text.tertiary, marginLeft: theme.space.sm }}>
                  vs. prior
                </span>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
