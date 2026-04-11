import { useTheme } from '../theme';

export function TypographyPage() {
  const { colors, typography, spacing } = useTheme();

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.xl,
    padding: spacing.xl,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: typography.fontSizeLarge,
    fontWeight: 'bold',
    color: colors.fg,
    fontFamily: typography.fontFamily,
    margin: 0,
    letterSpacing: 1,
  };

  const subtitleStyle: React.CSSProperties = {
    color: colors.dimFg,
    fontFamily: typography.fontFamily,
    margin: '8px 0 0 0',
    fontSize: typography.fontSizeDefault,
  };

  const sectionStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.md,
  };

  const fontFamilyCardStyle: React.CSSProperties = {
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.altBg,
    padding: spacing.lg,
    borderRadius: 0,
  };

  const cardTitleStyle: React.CSSProperties = {
    fontSize: typography.fontSizeDefault,
    fontWeight: 'bold',
    color: colors.cyan,
    fontFamily: typography.fontFamily,
    margin: '0 0 8px 0',
  };

  const cardDescStyle: React.CSSProperties = {
    color: colors.dimFg,
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeSmall,
    margin: 0,
    lineHeight: 1.5,
  };

  const sizeExampleStyle = (size: number): React.CSSProperties => ({
    fontFamily: typography.fontFamily,
    fontSize: size,
    color: colors.fg,
    margin: '12px 0',
    padding: spacing.md,
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.altBg,
    borderRadius: 0,
  });

  const sizeNameStyle: React.CSSProperties = {
    fontSize: typography.fontSizeSmall,
    color: colors.cyan,
    fontFamily: typography.fontFamily,
    margin: '8px 0 4px 0',
    fontWeight: 'bold',
  };

  const sampleText = 'The quick brown fox jumps over the lazy dog';

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: spacing.lg,
  };

  const characterGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(40px, 1fr))',
    gap: spacing.sm,
    marginTop: spacing.md,
  };

  const charBoxStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.statusBg,
    fontFamily: typography.fontFamily,
    fontSize: typography.fontSizeMedium,
    color: colors.fg,
  };

  return (
    <div style={containerStyle}>
      <div>
        <h1 style={titleStyle}>Typography</h1>
        <p style={subtitleStyle}>
          Font families, sizes, and the monospace character grid
        </p>
      </div>

      {/* Font Family Section */}
      <div style={sectionStyle}>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>Font Family</h2>
        <div style={fontFamilyCardStyle}>
          <p style={cardTitleStyle}>Primary: Menlo</p>
          <p style={cardDescStyle}>
            A clean, pixel-perfect monospace font designed for code and terminal applications.
            Fallback: Courier New. All Doomslayer components use monospace fonts for that
            retro aesthetic.
          </p>
          <p style={{ ...cardTitleStyle, marginTop: spacing.lg }}>Stack</p>
          <p style={{ ...cardDescStyle, fontFamily: '"Menlo", "Courier New", monospace' }}>
            "Menlo", "Courier New", monospace
          </p>
        </div>
      </div>

      {/* Font Size Scale */}
      <div style={sectionStyle}>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>Font Size Scale</h2>

        <div style={gridStyle}>
          {/* Small */}
          <div>
            <p style={sizeNameStyle}>Small (10px)</p>
            <div style={sizeExampleStyle(typography.fontSizeSmall)}>
              {sampleText}
            </div>
            <p style={{ ...cardDescStyle, marginTop: spacing.sm }}>
              Used for labels, secondary text, hints
            </p>
          </div>

          {/* Default */}
          <div>
            <p style={sizeNameStyle}>Default (11px)</p>
            <div style={sizeExampleStyle(typography.fontSizeDefault)}>
              {sampleText}
            </div>
            <p style={{ ...cardDescStyle, marginTop: spacing.sm }}>
              Standard body text for most UI
            </p>
          </div>

          {/* Medium */}
          <div>
            <p style={sizeNameStyle}>Medium (12px)</p>
            <div style={sizeExampleStyle(typography.fontSizeMedium)}>
              {sampleText}
            </div>
            <p style={{ ...cardDescStyle, marginTop: spacing.sm }}>
              Emphasis, subheadings, slightly larger text
            </p>
          </div>

          {/* Large */}
          <div>
            <p style={sizeNameStyle}>Large (13px)</p>
            <div style={sizeExampleStyle(typography.fontSizeLarge)}>
              {sampleText}
            </div>
            <p style={{ ...cardDescStyle, marginTop: spacing.sm }}>
              Section titles, prominent labels
            </p>
          </div>

          {/* Title */}
          <div>
            <p style={sizeNameStyle}>Title (14px)</p>
            <div style={sizeExampleStyle(typography.fontSizeTitle)}>
              {sampleText}
            </div>
            <p style={{ ...cardDescStyle, marginTop: spacing.sm }}>
              Main page headings, large titles
            </p>
          </div>
        </div>
      </div>

      {/* Monospace Character Alignment */}
      <div style={sectionStyle}>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>
          Monospace Character Grid
        </h2>
        <p style={cardDescStyle}>
          Monospace fonts align perfectly to a fixed-width grid, essential for terminal-style UIs.
          Each character occupies the same space, enabling pixel-perfect layouts.
        </p>
        <div style={characterGridStyle}>
          {'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()'.split('').map((char) => (
            <div key={char} style={charBoxStyle}>
              {char}
            </div>
          ))}
        </div>
      </div>

      {/* Line Height & Spacing */}
      <div style={sectionStyle}>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>
          Line Height & Spacing
        </h2>
        <div style={fontFamilyCardStyle}>
          <p style={cardTitleStyle}>Paragraph with 1.5 line height</p>
          <p style={{ ...cardDescStyle, lineHeight: 1.5, marginBottom: spacing.md }}>
            The quick brown fox jumps over the lazy dog. This demonstrates how line height
            affects readability in monospace fonts. A comfortable line height makes long text
            passages easier to read, especially in terminal applications.
          </p>
          <p style={cardTitleStyle}>Tight line height (1.0)</p>
          <p style={{ ...cardDescStyle, lineHeight: 1.0 }}>
            The quick brown fox jumps over the lazy dog. Tight line height saves space
            but reduces readability. Use for compact displays or data tables.
          </p>
        </div>
      </div>

      {/* Usage Guidelines */}
      <div style={sectionStyle}>
        <h2 style={{ ...titleStyle, fontSize: typography.fontSizeMedium }}>Usage Guidelines</h2>
        <div style={fontFamilyCardStyle}>
          <p style={cardTitleStyle}>Best Practices</p>
          <ul style={{ color: colors.dimFg, fontFamily: typography.fontFamily, margin: 0 }}>
            <li>Always use the typography scale for consistency</li>
            <li>Limit font size variations to 2-3 levels per page</li>
            <li>Use color contrast with dimFg and fg for hierarchy</li>
            <li>Maintain monospace alignment for clean layouts</li>
            <li>Avoid mixing font families (always use Menlo)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
