import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './theme';
import { Layout } from './components';
import {
  GettingStartedPage,
  PlaygroundPage,
  ColorsPage,
  TypographyPage,
  SpacingPage,
  ThemingPage,
  ButtonPage,
  TagPage,
  BadgePage,
  StatusBadgePage,
  FilterButtonPage,
  TabBarPage,
  ProgressBarPage,
  KeyValueRowPage,
  TextFieldPage,
  TextAreaPage,
  CardPage,
  SectionTitlePage,
  SeparatorPage,
  TablePage,
  ConsolePage,
  BasecampPage,
} from './pages';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename="/Doomslayer-UI">
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/getting-started" replace />} />
            <Route path="getting-started" element={<GettingStartedPage />} />
            <Route path="basecamp" element={<BasecampPage />} />
            <Route path="playground" element={<PlaygroundPage />} />
            <Route path="colors" element={<ColorsPage />} />
            <Route path="typography" element={<TypographyPage />} />
            <Route path="spacing" element={<SpacingPage />} />
            <Route path="theming" element={<ThemingPage />} />
            <Route path="components/button" element={<ButtonPage />} />
            <Route path="components/tag" element={<TagPage />} />
            <Route path="components/badge" element={<BadgePage />} />
            <Route path="components/status-badge" element={<StatusBadgePage />} />
            <Route path="components/filter-button" element={<FilterButtonPage />} />
            <Route path="components/tab-bar" element={<TabBarPage />} />
            <Route path="components/progress-bar" element={<ProgressBarPage />} />
            <Route path="components/key-value-row" element={<KeyValueRowPage />} />
            <Route path="components/text-field" element={<TextFieldPage />} />
            <Route path="components/text-area" element={<TextAreaPage />} />
            <Route path="components/card" element={<CardPage />} />
            <Route path="components/section-title" element={<SectionTitlePage />} />
            <Route path="components/separator" element={<SeparatorPage />} />
            <Route path="components/table" element={<TablePage />} />
            <Route path="components/console" element={<ConsolePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
