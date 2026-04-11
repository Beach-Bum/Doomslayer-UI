import React from 'react';
import { useTheme } from '../theme';

interface DSTabBarProps {
  tabs: string[];
  activeIndex: number;
  onTabClick: (index: number) => void;
}

export function DSTabBar({ tabs, activeIndex, onTabClick }: DSTabBarProps) {
  const { colors, typography, metrics } = useTheme();

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    height: metrics.buttonHeight,
    border: `1px solid ${colors.border}`,
    borderRadius: 0,
    backgroundColor: colors.bg,
    overflow: 'hidden',
  };

  return (
    <div style={containerStyle}>
      {tabs.map((tab, index) => {
        const isActive = index === activeIndex;

        const tabStyle: React.CSSProperties = {
          fontFamily: typography.fontFamily,
          fontSize: typography.fontSizeDefault,
          flex: 1,
          border: index > 0 ? `1px solid ${colors.border}` : 'none',
          borderLeft: index > 0 ? `1px solid ${colors.border}` : 'none',
          backgroundColor: isActive ? colors.activeBg : 'transparent',
          color: isActive ? colors.yellow : colors.dimFg,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.1s ease',
        };

        return (
          <button
            key={index}
            style={tabStyle}
            onClick={() => onTabClick(index)}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
