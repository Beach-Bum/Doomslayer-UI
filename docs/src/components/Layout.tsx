import React from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { useTheme } from '../theme';
import { DSThemePicker } from '../ds-components/DSThemePicker';

const NAV_SECTIONS = [
  {
    label: 'OVERVIEW',
    items: [
      { label: 'Getting Started', path: '/getting-started' },
      { label: 'Basecamp', path: '/basecamp' },
      { label: 'Playground', path: '/playground' },
    ],
  },
  {
    label: 'FOUNDATIONS',
    items: [
      { label: 'Colors', path: '/colors' },
      { label: 'Typography', path: '/typography' },
      { label: 'Spacing', path: '/spacing' },
      { label: 'Theming', path: '/theming' },
    ],
  },
  {
    label: 'COMPONENTS',
    items: [
      { label: 'Button', path: '/components/button' },
      { label: 'Tag', path: '/components/tag' },
      { label: 'Badge', path: '/components/badge' },
      { label: 'StatusBadge', path: '/components/status-badge' },
      { label: 'FilterButton', path: '/components/filter-button' },
      { label: 'TabBar', path: '/components/tab-bar' },
      { label: 'ProgressBar', path: '/components/progress-bar' },
      { label: 'KeyValueRow', path: '/components/key-value-row' },
      { label: 'TextField', path: '/components/text-field' },
      { label: 'TextArea', path: '/components/text-area' },
      { label: 'Card', path: '/components/card' },
      { label: 'SectionTitle', path: '/components/section-title' },
      { label: 'Separator', path: '/components/separator' },
      { label: 'Table', path: '/components/table' },
      { label: 'Console', path: '/components/console' },
    ],
  },
];

export function Layout() {
  const { colors, typography, spacing } = useTheme();
  const location = useLocation();

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    height: '100vh',
    width: '100%',
    backgroundColor: colors.bg,
    color: colors.fg,
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeDefault,
  };

  const sidebarStyle: React.CSSProperties = {
    width: 240,
    backgroundColor: colors.altBg,
    borderRight: `1px solid ${colors.border}`,
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
    overflowX: 'hidden',
  };

  const sidebarHeaderStyle: React.CSSProperties = {
    padding: `${spacing.lg}px ${spacing.lg}px`,
    borderBottom: `1px solid ${colors.border}`,
    display: 'flex',
    alignItems: 'center',
    gap: spacing.md,
  };

  const logoStyle: React.CSSProperties = {
    width: 36,
    height: 36,
    imageRendering: 'pixelated',
  } as React.CSSProperties & { imageZoom?: string };

  const headerTextStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  };

  const titleStyle: React.CSSProperties = {
    color: colors.yellow,
    fontSize: typography.fontSizeDefault,
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    margin: 0,
  };

  const versionStyle: React.CSSProperties = {
    color: colors.dimFg,
    fontSize: typography.fontSizeSmall,
    margin: 0,
  };

  const navContainerStyle: React.CSSProperties = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.lg,
    padding: `${spacing.lg}px 0`,
    minHeight: 0,
    overflowY: 'auto',
  };

  const navSectionStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
  };

  const navHeaderStyle: React.CSSProperties = {
    color: colors.dimFg,
    fontSize: 9,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    padding: `0 ${spacing.lg}px ${spacing.sm}px`,
    margin: 0,
    fontWeight: 'bold',
  };

  const navItemsStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
  };

  const getNavItemStyle = (isActive: boolean): React.CSSProperties => ({
    padding: `0 ${spacing.lg}px`,
    height: 28,
    display: 'flex',
    alignItems: 'center',
    color: isActive ? colors.blue : colors.fg,
    backgroundColor: isActive ? colors.activeBg : 'transparent',
    cursor: 'pointer',
    fontSize: typography.fontSizeDefault,
    border: 'none',
    width: '100%',
    textAlign: 'left',
    fontFamily: typography.fontFamily,
    transition: 'background-color 0.1s ease',
  });

  const navItemHoverStyle: React.CSSProperties = {
    backgroundColor: colors.statusBg,
  };

  const themePickerSectionStyle: React.CSSProperties = {
    padding: `${spacing.lg}px`,
    borderTop: `1px solid ${colors.border}`,
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.md,
  };

  const contentStyle: React.CSSProperties = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
  };

  const mainContentStyle: React.CSSProperties = {
    padding: spacing.xl * 2,
    maxWidth: 900,
    margin: '0 auto',
    width: '100%',
  };

  const [hoveredPath, setHoveredPath] = React.useState<string | null>(null);

  return (
    <div style={containerStyle}>
      <aside style={sidebarStyle}>
        <div style={sidebarHeaderStyle}>
          <img
            src={import.meta.env.BASE_URL + 'doomguy.png'}
            alt="Doomguy"
            style={logoStyle}
          />
          <div style={headerTextStyle}>
            <h1 style={titleStyle}>Doomslayer UI</h1>
            <p style={versionStyle}>v1.0.0</p>
          </div>
        </div>

        <nav style={navContainerStyle}>
          {NAV_SECTIONS.map((section) => (
            <div key={section.label} style={navSectionStyle}>
              <h2 style={navHeaderStyle}>{section.label}</h2>
              <div style={navItemsStyle}>
                {section.items.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      style={
                        hoveredPath === item.path && !isActive
                          ? { ...getNavItemStyle(isActive), ...navItemHoverStyle, textDecoration: 'none' }
                          : { ...getNavItemStyle(isActive), textDecoration: 'none' }
                      }
                      onMouseEnter={() => setHoveredPath(item.path)}
                      onMouseLeave={() => setHoveredPath(null)}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div style={themePickerSectionStyle}>
          <DSThemePicker />
        </div>
      </aside>

      <div style={contentStyle}>
        <div style={mainContentStyle}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
