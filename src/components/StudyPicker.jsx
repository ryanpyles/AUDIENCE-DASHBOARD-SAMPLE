import { useTheme } from '../theme/ThemeProvider.jsx';

export function StudyPicker({ studies, current, onChange }) {
  const { theme } = useTheme();
  return (
    <select
      value={current}
      onChange={(e) => onChange(e.target.value)}
      style={{
        appearance: 'none',
        background: theme.bg.surface,
        color: theme.text.primary,
        border: `1px solid ${theme.border.default}`,
        borderRadius: theme.radius.md,
        padding: `${theme.space.sm} ${theme.space.lg}`,
        fontFamily: theme.font.family.sans,
        fontSize: theme.font.size.sm,
        fontWeight: theme.font.weight.medium,
        cursor: 'pointer',
        outline: 'none',
      }}
    >
      {studies.map((s) => (
        <option key={s.id} value={s.id} style={{ background: theme.bg.surface }}>
          {s.name}
        </option>
      ))}
    </select>
  );
}
