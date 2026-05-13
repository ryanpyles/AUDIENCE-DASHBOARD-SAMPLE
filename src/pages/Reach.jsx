import { useTheme } from '../theme/ThemeProvider.jsx';
import { Card } from '../components/Card.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { DataTable } from '../components/DataTable.jsx';

export function Reach({ study }) {
  const { theme } = useTheme();
  const rows = study.pages.reach;
  const maxImpressions = Math.max(...rows.map((r) => r.impressions ?? 0));

  const columns = [
    { key: 'channel', label: 'Channel' },
    {
      key: 'impressions',
      label: 'Impressions (M)',
      align: 'right',
      format: (v) => (v === null ? '—' : v.toFixed(1)),
    },
    {
      key: 'unique_reach',
      label: 'Unique Reach (M)',
      align: 'right',
      format: (v) => (v === null ? '—' : v.toFixed(1)),
    },
    {
      key: 'frequency',
      label: 'Freq.',
      align: 'right',
      format: (v) => (v === null ? '—' : v.toFixed(1)),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Reach"
        subtitle="Channel-level impressions and unique reach"
      />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
          gap: theme.space.lg,
        }}
      >
        <Card padding="xl">
          <div
            style={{
              fontFamily: theme.font.family.sans,
              fontSize: theme.font.size.xs,
              color: theme.text.tertiary,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: theme.space.lg,
            }}
          >
            Impressions by Channel
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: theme.space.md }}>
            {rows.map((row) => (
              <div key={row.channel}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: theme.space.xs,
                    fontFamily: theme.font.family.sans,
                    fontSize: theme.font.size.sm,
                    color: theme.text.secondary,
                  }}
                >
                  <span>{row.channel}</span>
                  <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {row.impressions?.toFixed(1)}M
                  </span>
                </div>
                <div
                  style={{
                    height: 6,
                    background: theme.border.subtle,
                    borderRadius: theme.radius.pill,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${((row.impressions ?? 0) / maxImpressions) * 100}%`,
                      height: '100%',
                      background: theme.accent.primary,
                      transition: 'width 240ms ease',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card padding="sm">
          <DataTable columns={columns} rows={rows} />
        </Card>
      </div>
    </div>
  );
}
