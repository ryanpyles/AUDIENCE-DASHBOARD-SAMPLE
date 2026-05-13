import { useTheme } from '../theme/ThemeProvider.jsx';

export function Card({ children, padding = 'lg', style, ...rest }) {
  const { theme } = useTheme();
  return (
    <div
      style={{
        background: theme.bg.surface,
        border: `1px solid ${theme.border.subtle}`,
        borderRadius: theme.radius.lg,
        padding: theme.space[padding],
        boxShadow: theme.shadow.card,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
