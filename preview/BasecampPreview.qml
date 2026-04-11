import QtQuick 2.15
import QtQuick.Controls 2.15
import QtQuick.Layouts 1.15
import "../src"

// BasecampPreview.qml — What Logos Basecamp looks like skinned with Doomslayer-UI
Window {
    id: win
    width: 1200; height: 780
    visible: true
    title: "Logos Basecamp — Doomslayer-UI Skin Preview"
    color: DSTheme.bg

    property int currentView: 0   // 0=apps, 1=dashboard, 2=modules, 3=settings

    RowLayout {
        anchors.fill: parent
        spacing: 0

        // ══════════════════════════════════════════════════════════
        // SIDEBAR (matches Basecamp's SidebarPanel)
        // ══════════════════════════════════════════════════════════
        Rectangle {
            Layout.preferredWidth: 56
            Layout.fillHeight: true
            color: DSTheme.statusBg

            ColumnLayout {
                anchors.fill: parent
                anchors.topMargin: 38  // macOS title bar
                anchors.bottomMargin: DSTheme.spacingLg
                spacing: DSTheme.spacingLg

                // Logo
                Item {
                    Layout.preferredHeight: 25
                    Layout.fillWidth: true
                    Text {
                        anchors.centerIn: parent
                        text: "⟡"
                        color: DSTheme.yellow
                        font.family: DSTheme.fontFamily
                        font.pixelSize: 20
                    }
                }

                // Separator
                Rectangle { Layout.fillWidth: true; height: 1; color: DSTheme.border; Layout.leftMargin: 8; Layout.rightMargin: 8 }

                // Workspace icons
                Column {
                    Layout.fillWidth: true
                    spacing: DSTheme.spacingSm

                    Repeater {
                        model: [
                            { icon: "◈", label: "apps", idx: 0 }
                        ]
                        delegate: Rectangle {
                            width: 56; height: 46
                            color: win.currentView === modelData.idx ? DSTheme.activeBg : wsMa.containsMouse ? DSTheme.activeBg : "transparent"
                            radius: 0

                            Text {
                                anchors.centerIn: parent
                                text: modelData.icon
                                color: win.currentView === modelData.idx ? DSTheme.yellow : DSTheme.dimFg
                                font.family: DSTheme.fontFamily
                                font.pixelSize: 18
                            }

                            MouseArea {
                                id: wsMa; anchors.fill: parent; hoverEnabled: true; cursorShape: Qt.PointingHandCursor
                                onClicked: win.currentView = modelData.idx
                            }
                        }
                    }
                }

                // Separator
                Rectangle { Layout.fillWidth: true; height: 1; color: DSTheme.border; Layout.leftMargin: 8; Layout.rightMargin: 8 }

                // Loaded modules
                Column {
                    Layout.fillWidth: true
                    spacing: 2

                    Repeater {
                        model: [
                            { name: "Agora", loaded: true },
                            { name: "Ghost", loaded: true },
                            { name: "Relay", loaded: false },
                            { name: "Vault", loaded: false },
                        ]
                        delegate: Rectangle {
                            width: 56; height: 38
                            color: appMa.containsMouse ? DSTheme.activeBg : "transparent"
                            radius: 0

                            Rectangle {
                                anchors.centerIn: parent
                                width: 36; height: 36
                                radius: 0
                                color: "transparent"
                                border.color: modelData.loaded ? DSTheme.border : DSTheme.dimFg
                                border.width: 1
                                opacity: modelData.loaded ? 1.0 : 0.4

                                Text {
                                    anchors.centerIn: parent
                                    text: modelData.name.substring(0, 2)
                                    color: modelData.loaded ? DSTheme.fg : DSTheme.dimFg
                                    font.family: DSTheme.fontFamily
                                    font.pixelSize: DSTheme.fontSizeMedium
                                    font.bold: true
                                }
                            }

                            MouseArea {
                                id: appMa; anchors.fill: parent; hoverEnabled: true; cursorShape: Qt.PointingHandCursor
                                onClicked: win.currentView = 0
                            }
                        }
                    }
                }

                Item { Layout.fillHeight: true }

                // Separator
                Rectangle { Layout.fillWidth: true; height: 1; color: DSTheme.border; Layout.leftMargin: 8; Layout.rightMargin: 8 }

                // Bottom view buttons (Dashboard, Modules, Settings)
                Column {
                    Layout.alignment: Qt.AlignHCenter
                    spacing: DSTheme.spacingMd

                    Repeater {
                        model: [
                            { icon: "▦", label: "Dash", idx: 1 },
                            { icon: "⚙", label: "Mods", idx: 2 },
                            { icon: "☰", label: "Set",  idx: 3 },
                        ]
                        delegate: Rectangle {
                            width: 38; height: 38
                            radius: 0
                            color: win.currentView === modelData.idx ? DSTheme.activeBg : viewMa.containsMouse ? DSTheme.statusBg : "transparent"
                            border.color: viewMa.containsMouse || win.currentView === modelData.idx ? DSTheme.border : "transparent"
                            border.width: 1

                            Text {
                                anchors.centerIn: parent
                                text: modelData.icon
                                color: win.currentView === modelData.idx ? DSTheme.yellow : DSTheme.dimFg
                                font.family: DSTheme.fontFamily
                                font.pixelSize: 16
                            }

                            MouseArea {
                                id: viewMa; anchors.fill: parent; hoverEnabled: true; cursorShape: Qt.PointingHandCursor
                                onClicked: win.currentView = modelData.idx
                            }
                        }
                    }
                }
            }
        }

        // Vertical border
        Rectangle { Layout.fillHeight: true; width: 1; color: DSTheme.border }

        // ══════════════════════════════════════════════════════════
        // MAIN CONTENT AREA
        // ══════════════════════════════════════════════════════════
        ColumnLayout {
            Layout.fillWidth: true
            Layout.fillHeight: true
            spacing: 0

            // Top title bar
            Rectangle {
                Layout.fillWidth: true
                height: 22
                color: DSTheme.statusBg

                RowLayout {
                    anchors.fill: parent
                    anchors.leftMargin: DSTheme.spacingMd
                    anchors.rightMargin: DSTheme.spacingMd

                    Text {
                        text: "⟡ Logos Basecamp"
                        color: DSTheme.yellow
                        font.family: DSTheme.fontFamily
                        font.pixelSize: DSTheme.fontSizeMedium
                        font.bold: true
                    }
                    Text { text: " │ "; color: DSTheme.border; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeMedium }
                    Text { text: "v0.1.0-dev"; color: DSTheme.dimFg; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeMedium }

                    Item { Layout.fillWidth: true }

                    // Theme switcher in title bar
                    Repeater {
                        model: DSTheme.themeNames
                        delegate: Text {
                            text: modelData
                            color: DSTheme.currentTheme === modelData ? DSTheme.yellow : thMa.containsMouse ? DSTheme.fg : DSTheme.dimFg
                            font.family: DSTheme.fontFamily
                            font.pixelSize: DSTheme.fontSizeSmall
                            font.bold: DSTheme.currentTheme === modelData
                            MouseArea { id: thMa; anchors.fill: parent; hoverEnabled: true; cursorShape: Qt.PointingHandCursor; onClicked: DSTheme.setTheme(modelData) }
                        }
                    }
                }
            }

            Rectangle { Layout.fillWidth: true; height: 1; color: DSTheme.border }

            // Content stack
            StackLayout {
                Layout.fillWidth: true
                Layout.fillHeight: true
                currentIndex: win.currentView

                // ── 0: Apps View ──────────────────────────────────
                Rectangle {
                    color: DSTheme.bg

                    ColumnLayout {
                        anchors.fill: parent
                        anchors.margins: DSTheme.spacingXl
                        spacing: DSTheme.spacingMd

                        DSSectionTitle { text: "Active Modules" }

                        DSStatusBadge { text: "2 modules loaded · Logos Messaging live"; variant: "success"; Layout.fillWidth: true }

                        // Module cards
                        Repeater {
                            model: [
                                { name: "Agora", desc: "Sovereign AI agent marketplace", status: "running", services: "5 agents, 12 trades" },
                                { name: "GhostDrop", desc: "Private file sharing via Logos Storage", status: "running", services: "3 active drops" },
                            ]
                            delegate: Rectangle {
                                Layout.fillWidth: true
                                height: modCol.implicitHeight + DSTheme.spacingXl
                                color: modCardMa.containsMouse ? DSTheme.statusBg : DSTheme.bg
                                border.color: DSTheme.border
                                border.width: 1

                                MouseArea { id: modCardMa; anchors.fill: parent; hoverEnabled: true }

                                ColumnLayout {
                                    id: modCol
                                    anchors.fill: parent
                                    anchors.margins: DSTheme.spacingLg
                                    spacing: DSTheme.spacingSm

                                    RowLayout {
                                        Text { text: modelData.name; color: DSTheme.yellow; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeLarge; font.bold: true }
                                        Item { Layout.fillWidth: true }
                                        DSTag { text: modelData.status; tagColor: DSTheme.cyan }
                                    }
                                    Text { text: modelData.desc; color: DSTheme.dimFg; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeDefault }
                                    Text { text: modelData.services; color: DSTheme.blue; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeDefault }
                                }
                            }
                        }

                        Item { Layout.fillHeight: true }
                    }
                }

                // ── 1: Dashboard View ─────────────────────────────
                Rectangle {
                    color: DSTheme.bg

                    ColumnLayout {
                        anchors.fill: parent
                        anchors.margins: DSTheme.spacingXl
                        spacing: DSTheme.spacingLg

                        DSSectionTitle { text: "Dashboard" }
                        Text { text: "System overview and node status"; color: DSTheme.dimFg; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeDefault }

                        // Stats row
                        RowLayout {
                            spacing: DSTheme.spacingXl
                            Repeater {
                                model: [
                                    { lbl: "Modules Loaded", val: "2", clr: DSTheme.blue },
                                    { lbl: "Logos Messaging", val: "live", clr: DSTheme.cyan },
                                    { lbl: "Blockchain", val: "testnet", clr: DSTheme.yellow },
                                    { lbl: "Storage", val: "mock", clr: DSTheme.yellow },
                                    { lbl: "Uptime", val: "4h 23m", clr: DSTheme.dimFg },
                                ]
                                delegate: Column {
                                    spacing: DSTheme.spacingXs
                                    Text { text: modelData.val; color: modelData.clr; font.family: DSTheme.fontFamily; font.pixelSize: 18; font.bold: true }
                                    Text { text: modelData.lbl; color: DSTheme.dimFg; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeSmall }
                                }
                            }
                        }

                        DSSeparator { Layout.fillWidth: true }

                        DSSectionTitle { text: "Node Health"; small: true }

                        DSProgressBar { value: 0.92; prefixText: "cpu:"; Layout.fillWidth: true }
                        DSProgressBar { value: 0.67; prefixText: "mem:"; Layout.fillWidth: true }
                        DSProgressBar { value: 0.34; prefixText: "net:"; Layout.fillWidth: true }

                        Item { Layout.fillHeight: true }
                    }
                }

                // ── 2: Modules View ───────────────────────────────
                Rectangle {
                    color: DSTheme.bg

                    ColumnLayout {
                        anchors.fill: parent
                        anchors.margins: DSTheme.spacingXl
                        spacing: DSTheme.spacingMd

                        RowLayout {
                            DSSectionTitle { text: "Modules"; Layout.fillWidth: true }
                            DSButton { text: "Install LGX Package"; primary: true }
                        }

                        DSTabBar {
                            model: ["UI Modules", "Core Modules"]
                            Layout.fillWidth: true
                        }

                        DSSeparator { Layout.fillWidth: true }

                        // Module table
                        ListModel {
                            id: modTableModel
                            ListElement { name: "agora_ui"; status: "loaded"; version: "1.0.0"; cpu: "2.1%"; mem: "48 MB" }
                            ListElement { name: "ghostdrop_ui"; status: "loaded"; version: "0.9.2"; cpu: "0.8%"; mem: "32 MB" }
                            ListElement { name: "relay_ui"; status: "unloaded"; version: "0.5.0"; cpu: "—"; mem: "—" }
                            ListElement { name: "vault_ui"; status: "unloaded"; version: "0.3.1"; cpu: "—"; mem: "—" }
                        }

                        DSTable {
                            columns: [
                                { title: "MODULE", width: 180, role: "name", color: DSTheme.yellow, bold: true },
                                { title: "STATUS", width: 100, role: "status", color: DSTheme.cyan },
                                { title: "VERSION", width: 100, role: "version", color: DSTheme.dimFg },
                                { title: "CPU", width: 80, role: "cpu", color: DSTheme.blue },
                                { title: "MEMORY", width: 100, role: "mem", color: DSTheme.blue }
                            ]
                            model: modTableModel
                            Layout.fillWidth: true
                            Layout.fillHeight: true
                        }
                    }
                }

                // ── 3: Settings View ──────────────────────────────
                Rectangle {
                    color: DSTheme.bg

                    ColumnLayout {
                        anchors.fill: parent
                        anchors.margins: DSTheme.spacingXl
                        spacing: DSTheme.spacingMd

                        DSSectionTitle { text: "Settings" }
                        Text { text: "Configure Logos Basecamp"; color: DSTheme.dimFg; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeDefault }

                        DSSeparator { Layout.fillWidth: true }

                        // Theme section
                        Text { text: "\u251C\u2500 Appearance \u2500"; color: DSTheme.border; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeDefault }

                        RowLayout {
                            spacing: DSTheme.spacingMd
                            Text { text: "Theme:"; color: DSTheme.dimFg; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeDefault; Layout.minimumWidth: 100 }
                            DSThemePicker { Layout.fillWidth: true }
                        }

                        DSSeparator { Layout.fillWidth: true }

                        Text { text: "\u251C\u2500 Network \u2500"; color: DSTheme.border; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeDefault }

                        DSKeyValueRow { label: "Logos Messaging"; value: "waku.logos.co:8545"; Layout.fillWidth: true }
                        DSKeyValueRow { label: "Logos Blockchain"; value: "nomos-testnet.logos.co"; Layout.fillWidth: true }
                        DSKeyValueRow { label: "Logos Storage"; value: "codex.logos.co:8080"; Layout.fillWidth: true }

                        DSSeparator { Layout.fillWidth: true }

                        Text { text: "\u251C\u2500 Plugin Directory \u2500"; color: DSTheme.border; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeDefault }

                        DSKeyValueRow { label: "Path"; value: "~/Library/Application Support/Logos/plugins/"; copyable: false; Layout.fillWidth: true }

                        Item { Layout.fillHeight: true }
                    }
                }
            }

            // Bottom status bar
            Rectangle { Layout.fillWidth: true; height: 1; color: DSTheme.border }

            Rectangle {
                Layout.fillWidth: true
                height: 20
                color: DSTheme.statusBg

                RowLayout {
                    anchors.fill: parent
                    anchors.leftMargin: DSTheme.spacingMd
                    anchors.rightMargin: DSTheme.spacingMd

                    Text {
                        text: "[" + ["apps","dashboard","modules","settings"][win.currentView] + "]"
                        color: DSTheme.fg
                        font.family: DSTheme.fontFamily
                        font.pixelSize: DSTheme.fontSizeMedium
                        font.bold: true
                    }
                    Text { text: " │ "; color: DSTheme.border; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeMedium }
                    Text { text: "Logos Basecamp"; color: DSTheme.blue; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeMedium }

                    Item { Layout.fillWidth: true }

                    Text { text: "2 modules │ msg:live │ chain:testnet"; color: DSTheme.dimFg; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeDefault }
                }
            }
        }
    }
}
