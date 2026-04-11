import { useTheme } from '../theme';

export function BasecampPage() {
  const { colors, typography, spacing } = useTheme();

  const ghBase = 'https://raw.githubusercontent.com/Beach-Bum/Doomslayer-Basecamp/main/screenshots/';

  const screenshots = [
    {
      src: ghBase + 'basecamp-dashboard.png',
      title: 'Dashboard',
      desc: 'System overview with node health progress bars, network status, and uptime stats.',
    },
    {
      src: ghBase + 'basecamp-modules.png',
      title: 'Modules',
      desc: 'Plugin management — load/unload core modules with live CPU and memory stats.',
    },
    {
      src: ghBase + 'basecamp-settings.png',
      title: 'Settings',
      desc: 'Theme picker, network endpoints, and plugin directory config. Shown in monokai.',
    },
    {
      src: ghBase + 'basecamp-counter.png',
      title: 'Counter Plugin',
      desc: 'A QML plugin module running inside Basecamp — Logos API bridge and sandbox probes.',
    },
    {
      src: ghBase + 'basecamp-modules-solarized.png',
      title: 'Modules (Solarized)',
      desc: 'The same Modules view with the solarized theme applied at runtime.',
    },
  ];

  const pageStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.xl,
  };

  const titleStyle: React.CSSProperties = {
    color: colors.yellow,
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeTitle,
    fontWeight: 'bold',
    margin: 0,
  };

  const subtitleStyle: React.CSSProperties = {
    color: colors.dimFg,
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    margin: 0,
    lineHeight: 1.6,
  };

  const linkStyle: React.CSSProperties = {
    color: colors.blue,
    textDecoration: 'none',
  };

  const gridStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.xl * 2,
  };

  const cardStyle: React.CSSProperties = {
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.altBg,
    overflow: 'hidden',
  };

  const imgStyle: React.CSSProperties = {
    width: '100%',
    display: 'block',
    borderBottom: `1px solid ${colors.border}`,
  };

  const captionStyle: React.CSSProperties = {
    padding: `${spacing.lg}px ${spacing.lg}px`,
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.xs,
  };

  const captionTitleStyle: React.CSSProperties = {
    color: colors.yellow,
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeMedium,
    fontWeight: 'bold',
    margin: 0,
  };

  const captionDescStyle: React.CSSProperties = {
    color: colors.dimFg,
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    margin: 0,
  };

  const sectionTitleStyle: React.CSSProperties = {
    color: colors.border,
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
    margin: 0,
  };

  return (
    <div style={pageStyle}>
      <div>
        <p style={sectionTitleStyle}>{'├─ Basecamp ─'}</p>
        <h1 style={titleStyle}>Logos Basecamp</h1>
        <p style={subtitleStyle}>
          Doomslayer-UI in production — the full design system applied to{' '}
          <a
            href="https://github.com/Beach-Bum/Doomslayer-Basecamp"
            target="_blank"
            rel="noopener noreferrer"
            style={linkStyle}
          >
            Logos Basecamp
          </a>
          , a Qt/QML desktop application with a plugin-based architecture.
          Every component on this page is built from the same DSTheme singleton
          and DS* components documented in these docs.
        </p>
      </div>

      <div style={gridStyle}>
        {screenshots.map((shot) => (
          <div key={shot.src} style={cardStyle}>
            <img
              src={shot.src}
              alt={shot.title}
              style={imgStyle}
            />
            <div style={captionStyle}>
              <h3 style={captionTitleStyle}>{shot.title}</h3>
              <p style={captionDescStyle}>{shot.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
