# Doomslayer-UI

TUI-style QML design system for [Logos Basecamp](https://github.com/logos-co/logos-basecamp) modules.

Monospace. ANSI colors. Box-drawing borders. Zero rounded corners.
7 terminal themes. 17 components. One singleton.

## Quick Start

```qml
import LogosDesign 1.0

Rectangle {
    color: LDSTheme.bg

    LDSButton {
        text: "Primary"
        primary: true
        onClicked: console.log("clicked")
    }
}
```

Switch themes at runtime:

```qml
LDSTheme.setTheme("dracula")
```

## Preview

Run the component showcase:

```bash
qml preview/DesignSystemPreview.qml
```

Run the Basecamp skin preview:

```bash
qml preview/BasecampPreview.qml
```

## Themes

| Theme | Background | Style |
|-------|-----------|-------|
| **default** | `#1b1d1e` | WeeChat classic dark |
| **solarized** | `#002b36` | Solarized Dark |
| **nord** | `#2e3440` | Arctic blue |
| **dracula** | `#282a36` | Vibrant dark |
| **monokai** | `#272822` | Sublime-style |
| **ayu-dark** | `#0a0e14` | Deep midnight |
| **ayu-light** | `#fafafa` | Clean light mode |

## Components

### Layout & Structure
| Component | Description |
|-----------|-------------|
| `LDSSectionTitle` | Box-drawing heading (`├─ Title ─`) |
| `LDSCard` | Bordered container |
| `LDSSeparator` | Horizontal/vertical rule |
| `LDSTabBar` | Horizontal tab selector |
| `LDSTable` | Column headers + alternating rows + hover |

### Controls
| Component | Description |
|-----------|-------------|
| `LDSButton` | TUI button with `[brackets]` — primary, danger, disabled states |
| `LDSFilterButton` | Toggle filter with active highlight |
| `LDSTextField` | Single-line monospace input |
| `LDSTextArea` | Multiline monospace input |

### Data Display
| Component | Description |
|-----------|-------------|
| `LDSTag` | Inline tag/chip with custom color |
| `LDSBadge` | Numeric counter (default/success/warning/error) |
| `LDSStatusBadge` | Status line with icon (info/success/warning/error) |
| `LDSProgressBar` | Block-character bar (`████░░░░`) |
| `LDSKeyValueRow` | Label: value with optional copy button |
| `LDSConsole` | Terminal log output |

### Meta
| Component | Description |
|-----------|-------------|
| `LDSThemePicker` | Reusable theme selector widget |
| `LDSTheme` | Singleton — colors, typography, spacing, metrics |

## LDSTheme API

### Colors
`bg` `fg` `red` `green` `yellow` `blue` `magenta` `cyan` `white` `dimFg` `statusBg` `activeBg` `border` `altBg`

### Semantic Colors
`error` `success` `warning` `primary` `accent`

### Typography
`fontFamily` ("Menlo") `fontSizeSmall` (10) `fontSizeDefault` (11) `fontSizeMedium` (12) `fontSizeLarge` (13) `fontSizeTitle` (14)

### Spacing
`spacingXs` (2) `spacingSm` (4) `spacingMd` (8) `spacingLg` (12) `spacingXl` (16)

### Metrics
`rowHeight` (20) `buttonHeight` (22) `inputHeight` (22) `headerHeight` (18)

## Use in a Logos Basecamp Module

1. Copy `src/` into your module (or link as a CMake dependency)
2. Import: `import LogosDesign 1.0` (compiled) or `import "path/to/src"` (standalone)
3. Use `LDSTheme.*` for all colors/fonts, `LDS*` components for UI

## Build (CMake)

```cmake
add_subdirectory(path/to/logos-design-system)
target_link_libraries(your_module PRIVATE logos_design)
```

## Structure

```
src/
  LDSTheme.qml          # Singleton: 7 themes + tokens
  LDSButton.qml          # 16 component files
  LDSCard.qml
  ...
  qmldir                 # Module declaration
preview/
  DesignSystemPreview.qml # Component showcase
  BasecampPreview.qml     # Basecamp skin mock
CMakeLists.txt
metadata.json
```

## License

MIT
