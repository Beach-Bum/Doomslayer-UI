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
    color: LDSTheme.bg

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
            color: LDSTheme.statusBg

            ColumnLayout {
                anchors.fill: parent
                anchors.topMargin: 38  // macOS title bar
                anchors.bottomMargin: LDSTheme.spacingLg
                spacing: LDSTheme.spacingLg

                // Logo
                Item {
                    Layout.preferredHeight: 25
                    Layout.fillWidth: true
                    Text {
                        anchors.centerIn: parent
                        text: "⟡"
                        color: LDSTheme.yellow
                        font.family: LDSTheme.fontFamily
                        font.pixelSize: 20
                    }
                }

                // Separator
                Rectangle { Layout.fillWidth: true; height: 1; color: LDSTheme.border; Layout.leftMargin: 8; Layout.rightMargin: 8 }

                // Workspace icons
                Column {
                    Layout.fillWidth: true
                    spacing: LDSTheme.spacingSm

                    Repeater {
                        model: [
                            { icon: "◈", label: "apps", idx: 0 }
                        ]
                        delegate: Rectangle {
                            width: 56; height: 46
                            color: win.currentView === modelData.idx ? LDSTheme.activeBg : wsMa.containsMouse ? LDSTheme.activeBg : "transparent"
                            radius: 0

                            Text {
                                anchors.centerIn: parent
                                text: modelData.icon
                                color: win.currentView === modelData.idx ? LDSTheme.yellow : LDSTheme.dimFg
                                font.family: LDSTheme.fontFamily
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
                Rectangle { Layout.fillWidth: true; height: 1; color: LDSTheme.border; Layout.leftMargin: 8; Layout.rightMargin: 8 }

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
                            color: appMa.containsMouse ? LDSTheme.activeBg : "transparent"
                            radius: 0

                            Rectangle {
                                anchors.centerIn: parent
                                width: 36; height: 36
                                radius: 0
                                color: "transparent"
                                border.color: modelData.loaded ? LDSTheme.border : LDSTheme.dimFg
                                border.width: 1
                                opacity: modelData.loaded ? 1.0 : 0.4

                                Text {
                                    anchors.centerIn: parent
                                    text: modelData.name.substring(0, 2)
                                    color: modelData.loaded ? LDSTheme.fg : LDSTheme.dimFg
                                    font.family: LDSTheme.fontFamily
                                    font.pixelSize: LDSTheme.fontSizeMedium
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
                Rectangle { Layout.fillWidth: true; height: 1; color: LDSTheme.border; Layout.leftMargin: 8; Layout.rightMargin: 8 }

                // Bottom view buttons (Dashboard, Modules, Settings)
                Column {
                    Layout.alignment: Qt.AlignHCenter
                    spacing: LDSTheme.spacingMd

                    Repeater {
                        model: [
                            { icon: "▦", label: "Dash", idx: 1 },
                            { icon: "⚙", label: "Mods", idx: 2 },
                            { icon: "☰", label: "Set",  idx: 3 },
                        ]
                        delegate: Rectangle {
                            width: 38; height: 38
                            radius: 0
                            color: win.currentView === modelData.idx ? LDSTheme.activeBg : viewMa.containsMouse ? LDSTheme.statusBg : "transparent"
                            border.color: viewMa.containsMouse || win.currentView === modelData.idx ? LDSTheme.border : "transparent"
                            border.width: 1

                            Text {
                                anchors.centerIn: parent
                                text: modelData.icon
                                color: win.currentView === modelData.idx ? LDSTheme.yellow : LDSTheme.dimFg
                                font.family: LDSTheme.fontFamily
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
        Rectangle { Layout.fillHeight: true; width: 1; color: LDSTheme.border }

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
                color: LDSTheme.statusBg

                RowLayout {
                    anchors.fill: parent
                    anchors.leftMargin: LDSTheme.spacingMd
                    anchors.rightMargin: LDSTheme.spacingMd

                    Text {
                        text: "⟡ Logos Basecamp"
                        color: LDSTheme.yellow
                        font.family: LDSTheme.fontFamily
                        font.pixelSize: LDSTheme.fontSizeMedium
                        font.bold: true
                    }
                    Text { text: " │ "; color: LDSTheme.border; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeMedium }
                    Text { text: "v0.1.0-dev"; color: LDSTheme.dimFg; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeMedium }

                    Item { Layout.fillWidth: true }

                    // Theme switcher in title bar
                    Repeater {
                        model: LDSTheme.themeNames
                        delegate: Text {
                            text: modelData
                            color: LDSTheme.currentTheme === modelData ? LDSTheme.yellow : thMa.containsMouse ? LDSTheme.fg : LDSTheme.dimFg
                            font.family: LDSTheme.fontFamily
                            font.pixelSize: LDSTheme.fontSizeSmall
                            font.bold: LDSTheme.currentTheme === modelData
                            MouseArea { id: thMa; anchors.fill: parent; hoverEnabled: true; cursorShape: Qt.PointingHandCursor; onClicked: LDSTheme.setTheme(modelData) }
                        }
                    }
                }
            }

            Rectangle { Layout.fillWidth: true; height: 1; color: LDSTheme.border }

            // Content stack
            StackLayout {
                Layout.fillWidth: true
                Layout.fillHeight: true
                currentIndex: win.currentView

                // ── 0: Apps View ──────────────────────────────────
                Rectangle {
                    color: LDSTheme.bg

                    ColumnLayout {
                        anchors.fill: parent
                        anchors.margins: LDSTheme.spacingXl
                        spacing: LDSTheme.spacingMd

                        LDSSectionTitle { text: "Active Modules" }

                        LDSStatusBadge { text: "2 modules loaded · Logos Messaging live"; variant: "success"; Layout.fillWidth: true }

                        // Module cards
                        Repeater {
                            model: [
                                { name: "Agora", desc: "Sovereign AI agent marketplace", status: "running", services: "5 agents, 12 trades" },
                                { name: "GhostDrop", desc: "Private file sharing via Logos Storage", status: "running", services: "3 active drops" },
                            ]
                            delegate: Rectangle {
                                Layout.fillWidth: true
                                height: modCol.implicitHeight + LDSTheme.spacingXl
                                color: modCardMa.containsMouse ? LDSTheme.statusBg : LDSTheme.bg
                                border.color: LDSTheme.border
                                border.width: 1

                                MouseArea { id: modCardMa; anchors.fill: parent; hoverEnabled: true }

                                ColumnLayout {
                                    id: modCol
                                    anchors.fill: parent
                                    anchors.margins: LDSTheme.spacingLg
                                    spacing: LDSTheme.spacingSm

                                    RowLayout {
                                        Text { text: modelData.name; color: LDSTheme.yellow; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeLarge; font.bold: true }
                                        Item { Layout.fillWidth: true }
                                        LDSTag { text: modelData.status; tagColor: LDSTheme.cyan }
                                    }
                                    Text { text: modelData.desc; color: LDSTheme.dimFg; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeDefault }
                                    Text { text: modelData.services; color: LDSTheme.blue; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeDefault }
                                }
                            }
                        }

                        Item { Layout.fillHeight: true }
                    }
                }

                // ── 1: Dashboard View ─────────────────────────────
                Rectangle {
                    color: LDSTheme.bg

                    ColumnLayout {
                        anchors.fill: parent
                        anchors.margins: LDSTheme.spacingXl
                        spacing: LDSTheme.spacingLg

                        LDSSectionTitle { text: "Dashboard" }
                        Text { text: "System overview and node status"; color: LDSTheme.dimFg; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeDefault }

                        // Stats row
                        RowLayout {
                            spacing: LDSTheme.spacingXl
                            Repeater {
                                model: [
                                    { lbl: "Modules Loaded", val: "2", clr: LDSTheme.blue },
                                    { lbl: "Logos Messaging", val: "live", clr: LDSTheme.cyan },
                                    { lbl: "Blockchain", val: "testnet", clr: LDSTheme.yellow },
                                    { lbl: "Storage", val: "mock", clr: LDSTheme.yellow },
                                    { lbl: "Uptime", val: "4h 23m", clr: LDSTheme.dimFg },
                                ]
                                delegate: Column {
                                    spacing: LDSTheme.spacingXs
                                    Text { text: modelData.val; color: modelData.clr; font.family: LDSTheme.fontFamily; font.pixelSize: 18; font.bold: true }
                                    Text { text: modelData.lbl; color: LDSTheme.dimFg; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeSmall }
                                }
                            }
                        }

                        LDSSeparator { Layout.fillWidth: true }

                        LDSSectionTitle { text: "Node Health"; small: true }

                        LDSProgressBar { value: 0.92; prefixText: "cpu:"; Layout.fillWidth: true }
                        LDSProgressBar { value: 0.67; prefixText: "mem:"; Layout.fillWidth: true }
                        LDSProgressBar { value: 0.34; prefixText: "net:"; Layout.fillWidth: true }

                        Item { Layout.fillHeight: true }
                    }
                }

                // ── 2: Modules View ───────────────────────────────
                Rectangle {
                    color: LDSTheme.bg

                    ColumnLayout {
                        anchors.fill: parent
                        anchors.margins: LDSTheme.spacingXl
                        spacing: LDSTheme.spacingMd

                        RowLayout {
                            LDSSectionTitle { text: "Modules"; Layout.fillWidth: true }
                            LDSButton { text: "Install LGX Package"; primary: true }
                        }

                        LDSTabBar {
                            model: ["UI Modules", "Core Modules"]
                            Layout.fillWidth: true
                        }

                        LDSSeparator { Layout.fillWidth: true }

                        // Module table
                        ListModel {
                            id: modTableModel
                            ListElement { name: "agora_ui"; status: "loaded"; version: "1.0.0"; cpu: "2.1%"; mem: "48 MB" }
                            ListElement { name: "ghostdrop_ui"; status: "loaded"; version: "0.9.2"; cpu: "0.8%"; mem: "32 MB" }
                            ListElement { name: "relay_ui"; status: "unloaded"; version: "0.5.0"; cpu: "—"; mem: "—" }
                            ListElement { name: "vault_ui"; status: "unloaded"; version: "0.3.1"; cpu: "—"; mem: "—" }
                        }

                        LDSTable {
                            columns: [
                                { title: "MODULE", width: 180, role: "name", color: LDSTheme.yellow, bold: true },
                                { title: "STATUS", width: 100, role: "status", color: LDSTheme.cyan },
                                { title: "VERSION", width: 100, role: "version", color: LDSTheme.dimFg },
                                { title: "CPU", width: 80, role: "cpu", color: LDSTheme.blue },
                                { title: "MEMORY", width: 100, role: "mem", color: LDSTheme.blue }
                            ]
                            model: modTableModel
                            Layout.fillWidth: true
                            Layout.fillHeight: true
                        }
                    }
                }

                // ── 3: Settings View ──────────────────────────────
                Rectangle {
                    color: LDSTheme.bg

                    ColumnLayout {
                        anchors.fill: parent
                        anchors.margins: LDSTheme.spacingXl
                        spacing: LDSTheme.spacingMd

                        LDSSectionTitle { text: "Settings" }
                        Text { text: "Configure Logos Basecamp"; color: LDSTheme.dimFg; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeDefault }

                        LDSSeparator { Layout.fillWidth: true }

                        // Theme section
                        Text { text: "\u251C\u2500 Appearance \u2500"; color: LDSTheme.border; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeDefault }

                        RowLayout {
                            spacing: LDSTheme.spacingMd
                            Text { text: "Theme:"; color: LDSTheme.dimFg; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeDefault; Layout.minimumWidth: 100 }
                            LDSThemePicker { Layout.fillWidth: true }
                        }

                        LDSSeparator { Layout.fillWidth: true }

                        Text { text: "\u251C\u2500 Network \u2500"; color: LDSTheme.border; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeDefault }

                        LDSKeyValueRow { label: "Logos Messaging"; value: "waku.logos.co:8545"; Layout.fillWidth: true }
                        LDSKeyValueRow { label: "Logos Blockchain"; value: "nomos-testnet.logos.co"; Layout.fillWidth: true }
                        LDSKeyValueRow { label: "Logos Storage"; value: "codex.logos.co:8080"; Layout.fillWidth: true }

                        LDSSeparator { Layout.fillWidth: true }

                        Text { text: "\u251C\u2500 Plugin Directory \u2500"; color: LDSTheme.border; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeDefault }

                        LDSKeyValueRow { label: "Path"; value: "~/Library/Application Support/Logos/plugins/"; copyable: false; Layout.fillWidth: true }

                        Item { Layout.fillHeight: true }
                    }
                }
            }

            // Bottom status bar
            Rectangle { Layout.fillWidth: true; height: 1; color: LDSTheme.border }

            Rectangle {
                Layout.fillWidth: true
                height: 20
                color: LDSTheme.statusBg

                RowLayout {
                    anchors.fill: parent
                    anchors.leftMargin: LDSTheme.spacingMd
                    anchors.rightMargin: LDSTheme.spacingMd

                    Text {
                        text: "[" + ["apps","dashboard","modules","settings"][win.currentView] + "]"
                        color: LDSTheme.fg
                        font.family: LDSTheme.fontFamily
                        font.pixelSize: LDSTheme.fontSizeMedium
                        font.bold: true
                    }
                    Text { text: " │ "; color: LDSTheme.border; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeMedium }
                    Text { text: "Logos Basecamp"; color: LDSTheme.blue; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeMedium }

                    Item { Layout.fillWidth: true }

                    Text { text: "2 modules │ msg:live │ chain:testnet"; color: LDSTheme.dimFg; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeDefault }
                }
            }
        }
    }
}
