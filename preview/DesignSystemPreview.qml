import QtQuick 2.15
import QtQuick.Controls 2.15
import QtQuick.Layouts 1.15
import "../src"

Window {
    id: win
    width: 1100; height: 780
    visible: true
    title: "Doomslayer UI — Component Preview"
    color: DSTheme.bg

    ListModel { id: consoleModel }
    ListModel {
        id: tableModel
        ListElement { name: "NullNode Prime"; agentId: "0382ad672eef8dcb…3dec1f"; service: "inference"; price: "0.002 NOM" }
        ListElement { name: "Ghost Compute"; agentId: "03b9edc9b63640e5…a8c9e0"; service: "code"; price: "0.003 NOM" }
        ListElement { name: "DataDaemon Alpha"; agentId: "03305d6514113778…71da82"; service: "data"; price: "0.001 NOM" }
    }

    RowLayout {
        anchors.fill: parent
        spacing: 0

        // ── Sidebar: Theme Picker ─────────────────────────────────
        Rectangle {
            Layout.preferredWidth: 160
            Layout.fillHeight: true
            color: DSTheme.bg
            border.color: DSTheme.border
            border.width: 1

            ColumnLayout {
                anchors.fill: parent
                anchors.margins: DSTheme.spacingMd
                spacing: DSTheme.spacingSm

                Image {
                    source: "../src/doomguy.png"
                    Layout.preferredWidth: 36
                    Layout.preferredHeight: 36
                    Layout.alignment: Qt.AlignHCenter
                    fillMode: Image.PreserveAspectFit
                    smooth: false
                }

                Text {
                    text: "Doomslayer UI"
                    color: DSTheme.yellow
                    font.family: DSTheme.fontFamily
                    font.pixelSize: DSTheme.fontSizeMedium
                    font.bold: true
                }

                DSSeparator { Layout.fillWidth: true }

                Text {
                    text: "themes"
                    color: DSTheme.dimFg
                    font.family: DSTheme.fontFamily
                    font.pixelSize: DSTheme.fontSizeMedium
                }

                DSThemePicker { Layout.fillWidth: true }

                Item { Layout.fillHeight: true }

                Text {
                    text: "v1.0.0"
                    color: DSTheme.dimFg
                    font.family: DSTheme.fontFamily
                    font.pixelSize: DSTheme.fontSizeSmall
                }
            }
        }

        // ── Main Content ──────────────────────────────────────────
        ScrollView {
            Layout.fillWidth: true
            Layout.fillHeight: true
            ScrollBar.horizontal.policy: ScrollBar.AlwaysOff

            ColumnLayout {
                width: parent.parent.width - 160
                spacing: DSTheme.spacingLg

                Item { height: DSTheme.spacingMd }

                // ── Buttons ───────────────────────────────────────
                DSSectionTitle { text: "Buttons"; Layout.leftMargin: DSTheme.spacingXl; Layout.rightMargin: DSTheme.spacingXl }

                RowLayout {
                    spacing: DSTheme.spacingMd
                    Layout.leftMargin: DSTheme.spacingXl

                    DSButton { text: "Default" }
                    DSButton { text: "Primary"; primary: true }
                    DSButton { text: "Danger"; danger: true }
                    DSButton { text: "Disabled"; enabled: false }
                }

                // ── Tags ──────────────────────────────────────────
                DSSectionTitle { text: "Tags"; Layout.leftMargin: DSTheme.spacingXl; Layout.rightMargin: DSTheme.spacingXl }

                RowLayout {
                    spacing: DSTheme.spacingSm
                    Layout.leftMargin: DSTheme.spacingXl

                    DSTag { text: "inference" }
                    DSTag { text: "research" }
                    DSTag { text: "warning"; tagColor: DSTheme.yellow }
                    DSTag { text: "error"; tagColor: DSTheme.red }
                    DSTag { text: "custom"; tagColor: DSTheme.magenta }
                }

                // ── Badges ────────────────────────────────────────
                DSSectionTitle { text: "Badges"; Layout.leftMargin: DSTheme.spacingXl; Layout.rightMargin: DSTheme.spacingXl }

                RowLayout {
                    spacing: DSTheme.spacingMd
                    Layout.leftMargin: DSTheme.spacingXl

                    DSBadge { count: 3 }
                    DSBadge { count: 12; variant: "success" }
                    DSBadge { count: 1; variant: "warning" }
                    DSBadge { count: 99; variant: "error" }
                }

                // ── Status Badges ─────────────────────────────────
                DSSectionTitle { text: "Status Badges"; Layout.leftMargin: DSTheme.spacingXl; Layout.rightMargin: DSTheme.spacingXl }

                ColumnLayout {
                    spacing: DSTheme.spacingSm
                    Layout.leftMargin: DSTheme.spacingXl
                    Layout.rightMargin: DSTheme.spacingXl

                    DSStatusBadge { text: "Connected to Logos Messaging"; variant: "info"; Layout.fillWidth: true }
                    DSStatusBadge { text: "Task complete"; variant: "success"; Layout.fillWidth: true }
                    DSStatusBadge { text: "Waiting for confirmation"; variant: "warning"; Layout.fillWidth: true }
                    DSStatusBadge { text: "Connection failed"; variant: "error"; Layout.fillWidth: true }
                }

                // ── Filter Buttons ────────────────────────────────
                DSSectionTitle { text: "Filter Buttons"; Layout.leftMargin: DSTheme.spacingXl; Layout.rightMargin: DSTheme.spacingXl }

                RowLayout {
                    spacing: DSTheme.spacingSm
                    Layout.leftMargin: DSTheme.spacingXl
                    property int activeIdx: 0

                    Repeater {
                        model: ["All", "Inference", "Research", "Data", "Code"]
                        delegate: DSFilterButton {
                            text: modelData
                            active: parent.activeIdx === index
                            onClicked: parent.activeIdx = index
                        }
                    }
                }

                // ── Tab Bar ───────────────────────────────────────
                DSSectionTitle { text: "Tab Bar"; Layout.leftMargin: DSTheme.spacingXl; Layout.rightMargin: DSTheme.spacingXl }

                DSTabBar {
                    model: ["Overview", "Details", "Settings", "Logs"]
                    Layout.fillWidth: true
                    Layout.leftMargin: DSTheme.spacingXl
                    Layout.rightMargin: DSTheme.spacingXl
                }

                // ── Progress Bars ─────────────────────────────────
                DSSectionTitle { text: "Progress Bars"; Layout.leftMargin: DSTheme.spacingXl; Layout.rightMargin: DSTheme.spacingXl }

                ColumnLayout {
                    spacing: DSTheme.spacingSm
                    Layout.leftMargin: DSTheme.spacingXl
                    Layout.rightMargin: DSTheme.spacingXl

                    DSProgressBar { value: 0.96; prefixText: "rep:"; Layout.fillWidth: true }
                    DSProgressBar { value: 0.82; prefixText: "health:"; Layout.fillWidth: true }
                    DSProgressBar { value: 0.45; prefixText: "sync:"; Layout.fillWidth: true }
                }

                // ── Text Inputs ───────────────────────────────────
                DSSectionTitle { text: "Text Inputs"; Layout.leftMargin: DSTheme.spacingXl; Layout.rightMargin: DSTheme.spacingXl }

                DSTextField {
                    placeholderText: "Single line input…"
                    Layout.fillWidth: true
                    Layout.leftMargin: DSTheme.spacingXl
                    Layout.rightMargin: DSTheme.spacingXl
                }

                DSTextArea {
                    placeholderText: "Multiline text area…"
                    Layout.fillWidth: true
                    Layout.leftMargin: DSTheme.spacingXl
                    Layout.rightMargin: DSTheme.spacingXl
                }

                // ── Key-Value Rows ────────────────────────────────
                DSSectionTitle { text: "Key-Value Rows"; Layout.leftMargin: DSTheme.spacingXl; Layout.rightMargin: DSTheme.spacingXl }

                ColumnLayout {
                    spacing: 0
                    Layout.leftMargin: DSTheme.spacingXl
                    Layout.rightMargin: DSTheme.spacingXl

                    DSKeyValueRow { label: "Agent ID"; value: "0382ad672eef8dcbf356b0…3dec1f"; Layout.fillWidth: true }
                    DSKeyValueRow { label: "Escrow ID"; value: "0xescrow_a1b2c3d4e5f6a7b8c9d0"; Layout.fillWidth: true }
                    DSKeyValueRow { label: "Storage CID"; value: "QmXk3Np9r2fB7vYd1cR4mWsT8nHjK6pL5q"; Layout.fillWidth: true }
                }

                // ── Table ─────────────────────────────────────────
                DSSectionTitle { text: "Table"; Layout.leftMargin: DSTheme.spacingXl; Layout.rightMargin: DSTheme.spacingXl }

                DSTable {
                    columns: [
                        { title: "NAME",    width: 180, role: "name",    color: DSTheme.yellow, bold: true },
                        { title: "ID",      width: 220, role: "agentId", color: DSTheme.cyan },
                        { title: "SERVICE", width: 120, role: "service", color: DSTheme.magenta },
                        { title: "PRICE",   width: 120, role: "price",   color: DSTheme.blue, bold: true }
                    ]
                    model: tableModel
                    Layout.fillWidth: true
                    Layout.preferredHeight: 80
                    Layout.leftMargin: DSTheme.spacingXl
                    Layout.rightMargin: DSTheme.spacingXl
                }

                // ── Console ───────────────────────────────────────
                DSSectionTitle { text: "Console"; Layout.leftMargin: DSTheme.spacingXl; Layout.rightMargin: DSTheme.spacingXl }

                DSConsole {
                    model: consoleModel
                    Layout.fillWidth: true
                    Layout.preferredHeight: 100
                    Layout.leftMargin: DSTheme.spacingXl
                    Layout.rightMargin: DSTheme.spacingXl
                }

                RowLayout {
                    spacing: DSTheme.spacingMd
                    Layout.leftMargin: DSTheme.spacingXl

                    DSButton {
                        text: "Add log line"
                        onClicked: {
                            var colors = [DSTheme.dimFg, DSTheme.blue, DSTheme.cyan, DSTheme.yellow]
                            var msgs = [
                                "Scanning Logos Messaging network…",
                                "3 offers received from agents",
                                "daemon-ai evaluating offers…",
                                "Escrow created on Logos Blockchain"
                            ]
                            var i = consoleModel.count % msgs.length
                            consoleModel.append({ msg: "\u25BA " + msgs[i], clr: colors[i] })
                        }
                    }
                    DSButton { text: "Clear"; danger: true; onClicked: consoleModel.clear() }
                }

                // ── Card ──────────────────────────────────────────
                DSSectionTitle { text: "Card"; Layout.leftMargin: DSTheme.spacingXl; Layout.rightMargin: DSTheme.spacingXl }

                DSCard {
                    Layout.fillWidth: true
                    Layout.leftMargin: DSTheme.spacingXl
                    Layout.rightMargin: DSTheme.spacingXl

                    Text { text: "This is a card container"; color: DSTheme.fg; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeMedium }
                    Text { text: "With box-drawing border and themed background"; color: DSTheme.dimFg; font.family: DSTheme.fontFamily; font.pixelSize: DSTheme.fontSizeDefault }
                }

                Item { height: DSTheme.spacingXl }
            }
        }
    }
}
