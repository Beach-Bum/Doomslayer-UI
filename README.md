```
++------------------------------------------------------------------------------------------------------------------------++
++------------------------------------------------------------------------------------------------------------------------++
||                                                                                                                        ||
||        :::::::::   ::::::::   ::::::::    :::   :::    ::::::::  :::            :::   :::   ::: :::::::::: :::::::::   ||
||       :+:    :+: :+:    :+: :+:    :+:  :+:+: :+:+:  :+:    :+: :+:          :+: :+: :+:   :+: :+:        :+:    :+:   ||
||      +:+    +:+ +:+    +:+ +:+    +:+ +:+ +:+:+ +:+ +:+        +:+         +:+   +:+ +:+ +:+  +:+        +:+    +:+    ||
||     +#+    +:+ +#+    +:+ +#+    +:+ +#+  +:+  +#+ +#++:++#++ +#+        +#++:++#++: +#++:   +#++:++#   +#++:++#:      ||
||    +#+    +#+ +#+    +#+ +#+    +#+ +#+       +#+        +#+ +#+        +#+     +#+  +#+    +#+        +#+    +#+      ||
||   #+#    #+# #+#    #+# #+#    #+# #+#       #+# #+#    #+# #+#        #+#     #+#  #+#    #+#        #+#    #+#       ||
||  #########   ########   ########  ###       ###  ########  ########## ###     ###  ###    ########## ###    ###        ||
||                                                                                                                        ||
||                                                                                                                        ||
++------------------------------------------------------------------------------------------------------------------------++
++------------------------------------------------------------------------------------------------------------------------++
```

# Doomslayer-UI

A terminal-aesthetic design system for those who don't like shiny things.

Monospace. ANSI colors. Box-drawing borders. Zero rounded corners.
7 terminal themes. 17 components. One singleton.

**[Live Documentation](https://beach-bum.github.io/Doomslayer-UI/)** — interactive component explorer, theme playground, and API reference.

## Quick Start

```qml
import DoomslayerUI 1.0

Rectangle {
    color: DSTheme.bg

    DSButton {
        text: "Primary"
        primary: true
        onClicked: console.log("clicked")
    }
}
```

Switch themes at runtime:

```qml
DSTheme.setTheme("dracula")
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

7 terminal color themes. Switch at runtime with `DSTheme.setTheme("name")`.

| | | |
|:---:|:---:|:---:|
| ![default](screenshots/default.png) | ![solarized](screenshots/solarized.png) | ![nord](screenshots/nord.png) |
| **default** | **solarized** | **nord** |
| ![dracula](screenshots/dracula.png) | ![monokai](screenshots/monokai.png) | ![ayu-dark](screenshots/ayu-dark.png) |
| **dracula** | **monokai** | **ayu-dark** |
| ![ayu-light](screenshots/ayu-light.png) | | |
| **ayu-light** | | |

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
| `DSSectionTitle` | Box-drawing heading (`├─ Title ─`) |
| `DSCard` | Bordered container |
| `DSSeparator` | Horizontal/vertical rule |
| `DSTabBar` | Horizontal tab selector |
| `DSTable` | Column headers + alternating rows + hover |

### Controls
| Component | Description |
|-----------|-------------|
| `DSButton` | TUI button with `[brackets]` — primary, danger, disabled states |
| `DSFilterButton` | Toggle filter with active highlight |
| `DSTextField` | Single-line monospace input |
| `DSTextArea` | Multiline monospace input |

### Data Display
| Component | Description |
|-----------|-------------|
| `DSTag` | Inline tag/chip with custom color |
| `DSBadge` | Numeric counter (default/success/warning/error) |
| `DSStatusBadge` | Status line with icon (info/success/warning/error) |
| `DSProgressBar` | Block-character bar (`████░░░░`) |
| `DSKeyValueRow` | Label: value with optional copy button |
| `DSConsole` | Terminal log output |

### Meta
| Component | Description |
|-----------|-------------|
| `DSThemePicker` | Reusable theme selector widget |
| `DSTheme` | Singleton — colors, typography, spacing, metrics |

## DSTheme API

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
2. Import: `import DoomslayerUI 1.0` (compiled) or `import "path/to/src"` (standalone)
3. Use `DSTheme.*` for all colors/fonts, `DS*` components for UI

## Build (CMake)

```cmake
add_subdirectory(path/to/doomslayer-ui)
target_link_libraries(your_module PRIVATE doomslayer_ui)
```

## Structure

```
src/
  DSTheme.qml          # Singleton: 7 themes + tokens
  DSButton.qml          # 16 component files
  DSCard.qml
  ...
  qmldir                 # Module declaration
preview/
  DesignSystemPreview.qml # Component showcase
  BasecampPreview.qml     # Basecamp skin mock
docs/                      # Interactive docs site (React + Vite)
CMakeLists.txt
metadata.json
```

## Documentation Site

The [live docs](https://beach-bum.github.io/Doomslayer-UI/) are built with React + Vite + TypeScript and auto-deploy to GitHub Pages on every push to `main`.

To run locally:

```bash
cd docs
npm install
npm run dev
```

## Basecamp in Action

Logos Basecamp running the Doomslayer-UI skin — the design system in production.

| | |
|:---:|:---:|
| ![Dashboard](https://raw.githubusercontent.com/Beach-Bum/Doomslayer-Basecamp/main/screenshots/basecamp-dashboard.png) | ![Modules](https://raw.githubusercontent.com/Beach-Bum/Doomslayer-Basecamp/main/screenshots/basecamp-modules.png) |
| **Dashboard** — node health & system stats | **Modules** — plugin management |
| ![Settings](https://raw.githubusercontent.com/Beach-Bum/Doomslayer-Basecamp/main/screenshots/basecamp-settings.png) | ![Counter](https://raw.githubusercontent.com/Beach-Bum/Doomslayer-Basecamp/main/screenshots/basecamp-counter.png) |
| **Settings** — theme picker & network config | **Counter Plugin** — QML module example |
| ![Solarized](https://raw.githubusercontent.com/Beach-Bum/Doomslayer-Basecamp/main/screenshots/basecamp-modules-solarized.png) | |
| **Modules (Solarized)** — runtime theme switching | |

## See Also

- [Doomslayer-Basecamp](https://github.com/Beach-Bum/Doomslayer-Basecamp) — Logos Basecamp reskinned with Doomslayer-UI

## License

MIT
