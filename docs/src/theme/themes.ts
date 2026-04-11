export interface ThemeColors {
  bg: string;
  fg: string;
  red: string;
  green: string;
  yellow: string;
  blue: string;
  magenta: string;
  cyan: string;
  white: string;
  dimFg: string;
  statusBg: string;
  activeBg: string;
  border: string;
  altBg: string;
}

export const themes: Record<string, ThemeColors> = {
  default: {
    bg: '#1b1d1e',
    fg: '#c5c8c6',
    red: '#cc6666',
    green: '#b5bd68',
    yellow: '#f0c674',
    blue: '#81a2be',
    magenta: '#b294bb',
    cyan: '#8abeb7',
    white: '#c5c8c6',
    dimFg: '#636363',
    statusBg: '#2a2d2e',
    activeBg: '#3a3d3e',
    border: '#4a4d4e',
    altBg: '#222425',
  },
  solarized: {
    bg: '#002b36',
    fg: '#93a1a1',
    red: '#dc322f',
    green: '#859900',
    yellow: '#b58900',
    blue: '#268bd2',
    magenta: '#d33682',
    cyan: '#2aa198',
    white: '#93a1a1',
    dimFg: '#586e75',
    statusBg: '#073642',
    activeBg: '#094959',
    border: '#2a5a6a',
    altBg: '#03303d',
  },
  nord: {
    bg: '#2e3440',
    fg: '#eceff4',
    red: '#bf616a',
    green: '#a3be8c',
    yellow: '#ebcb8b',
    blue: '#81a1c1',
    magenta: '#b48ead',
    cyan: '#88c0d0',
    white: '#eceff4',
    dimFg: '#4c566a',
    statusBg: '#3b4252',
    activeBg: '#434c5e',
    border: '#4c566a',
    altBg: '#343b49',
  },
  dracula: {
    bg: '#282a36',
    fg: '#f8f8f2',
    red: '#ff5555',
    green: '#50fa7b',
    yellow: '#f1fa8c',
    blue: '#bd93f9',
    magenta: '#ff79c6',
    cyan: '#8be9fd',
    white: '#f8f8f2',
    dimFg: '#6272a4',
    statusBg: '#343746',
    activeBg: '#44475a',
    border: '#6272a4',
    altBg: '#2e3042',
  },
  monokai: {
    bg: '#272822',
    fg: '#f8f8f2',
    red: '#f92672',
    green: '#a6e22e',
    yellow: '#e6db74',
    blue: '#66d9ef',
    magenta: '#ae81ff',
    cyan: '#a1efe4',
    white: '#f8f8f2',
    dimFg: '#75715e',
    statusBg: '#3e3d32',
    activeBg: '#49483e',
    border: '#75715e',
    altBg: '#2d2e27',
  },
  'ayu-dark': {
    bg: '#0a0e14',
    fg: '#bfbdb6',
    red: '#f07178',
    green: '#aad94c',
    yellow: '#e6b450',
    blue: '#39bae6',
    magenta: '#d2a6ff',
    cyan: '#95e6cb',
    white: '#bfbdb6',
    dimFg: '#565b66',
    statusBg: '#131721',
    activeBg: '#1a1f29',
    border: '#2d3640',
    altBg: '#0f1319',
  },
  'ayu-light': {
    bg: '#fafafa',
    fg: '#1a1a2e',
    red: '#e65050',
    green: '#4b8a08',
    yellow: '#c87d2f',
    blue: '#2d7cba',
    magenta: '#8b5fc7',
    cyan: '#3a9e80',
    white: '#1a1a2e',
    dimFg: '#6b7280',
    statusBg: '#e8e9eb',
    activeBg: '#e8e9eb',
    border: '#d4d5d6',
    altBg: '#f0f0f0',
  },
};

export const themeNames = Object.keys(themes);
