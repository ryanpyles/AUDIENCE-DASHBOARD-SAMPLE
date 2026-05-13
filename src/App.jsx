import { useState } from 'react';
import { ThemeProvider, useTheme } from './theme/ThemeProvider.jsx';
import { StudyPicker } from './components/StudyPicker.jsx';
import { Overview } from './pages/Overview.jsx';
import { Segments } from './pages/Segments.jsx';
import { Reach } from './pages/Reach.jsx';
import { studies, studyMap } from './data/studyData.generated.js';

const PAGES = [
  { id: 'overview', label: 'Overview', component: Overview },
  { id: 'segments', label: 'Segments', component: Segments },
  { id: 'reach', label: 'Reach', component: Reach },
];

function Shell() {
  const { theme, mode, toggle } = useTheme();
  const [studyId, setStudyId] = useState(studies[0].id);
  const [pageId, setPageId] = useState('overview');
  const study = studyMap[studyId];
  const PageComponent = PAGES.find((p) => p.id === pageId).component;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: theme.bg.app,
        color: theme.text.primary,
        fontFamily: theme.font.family.sans,
      }}
    >
      {/* Top bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: `${theme.space.lg} ${theme.space.xl}`,
          borderBottom: `1px solid ${theme.border.subtle}`,
          background: theme.bg.surface,
          gap: theme.space.lg,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: theme.space.xl }}>
          <div
            style={{
              fontFamily: theme.font.family.sans,
              fontSize: theme.font.size.lg,
              fontWeight: theme.font.weight.semibold,
              letterSpacing: '-0.01em',
            }}
          >
            Audience<span style={{ color: theme.accent.primary }}>·</span>Intel
          </div>
          <nav style={{ display: 'flex', gap: theme.space.xs }}>
            {PAGES.map((p) => {
              const active = p.id === pageId;
              return (
                <button
                  key={p.id}
                  onClick={() => setPageId(p.id)}
                  style={{
                    background: active ? theme.accent.primarySoft : 'transparent',
                    color: active ? theme.accent.primary : theme.text.secondary,
                    border: 'none',
                    padding: `${theme.space.sm} ${theme.space.md}`,
                    borderRadius: theme.radius.md,
                    fontFamily: theme.font.family.sans,
                    fontSize: theme.font.size.sm,
                    fontWeight: theme.font.weight.medium,
                    cursor: 'pointer',
                  }}
                >
                  {p.label}
                </button>
              );
            })}
          </nav>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: theme.space.md }}>
          <StudyPicker studies={studies} current={studyId} onChange={setStudyId} />
          <button
            onClick={toggle}
            title="Toggle theme"
            style={{
              background: 'transparent',
              color: theme.text.secondary,
              border: `1px solid ${theme.border.default}`,
              padding: `${theme.space.sm} ${theme.space.md}`,
              borderRadius: theme.radius.md,
              fontFamily: theme.font.family.mono,
              fontSize: theme.font.size.xs,
              cursor: 'pointer',
            }}
          >
            {mode === 'dark' ? 'LIGHT' : 'DARK'}
          </button>
        </div>
      </div>

      {/* Page content */}
      <main
        style={{
          padding: theme.space['2xl'],
          maxWidth: 1650,
          margin: '0 auto',
        }}
      >
        <PageComponent study={study} />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultMode="dark">
      <Shell />
    </ThemeProvider>
  );
}
