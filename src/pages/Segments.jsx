import { useTheme } from '../theme/ThemeProvider.jsx';
import { Card } from '../components/Card.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { DataTable } from '../components/DataTable.jsx';

export function Segments({ study }) {
  const { theme } = useTheme();
  const rows = study.pages.segments;

  const columns = [
    { key: 'segment', label: 'Segment' },
    {
      key: 'size',
      label: 'Size (000s)',
      align: 'right',
      format: (v) => v?.toLocaleString() ?? '—',
    },
    {
      key: 'index',
      label: 'Index',
      align: 'right',
      format: (v) => {
        if (v === null) return '—';
        const color =
          v >= 130
            ? theme.status.positive
            : v <= 90
              ? theme.status.negative
              : theme.text.primary;
        return <span style={{ color, fontWeight: theme.font.weight.medium }}>{v}</span>;
      },
    },
    {
      key: 'reach_pct',
      label: 'Reach',
      align: 'right',
      format: (v) => (v === null ? '—' : `${v.toFixed(1)}%`),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Segments"
        subtitle="Audience composition and indexing relative to general population"
      />
      <Card padding="sm">
        <DataTable columns={columns} rows={rows} />
      </Card>
    </div>
  );
}
