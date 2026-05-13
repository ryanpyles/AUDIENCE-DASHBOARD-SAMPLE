import { useTheme } from '../theme/ThemeProvider.jsx';

export function PageHeader({ title, subtitle }) {
  const { theme } = useTheme();
  return (
    <header
      style={{
        marginBottom: theme.space['2xl'],
        paddingBottom: theme.space.lg,
        borderBottom: `1px solid ${theme.border.subtle}`,
      }}
    >
      <h1
        style={{
          fontFamily: theme.font.family.sans,
          fontSize: theme.font.size['2xl'],
          fontWeight: theme.font.weight.semibold,
          color: theme.text.primary,
          margin: 0,
          letterSpacing: '-0.01em',
          lineHeight: theme.font.leading.tight,
        }}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          style={{
            fontFamily: theme.font.family.sans,
            fontSize: theme.font.size.md,
            color: theme.text.secondary,
            margin: 0,
            marginTop: theme.space.xs,
          }}
        >
          {subtitle}
        </p>
      )}
    </header>
  );
}
