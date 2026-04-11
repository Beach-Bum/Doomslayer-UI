import QtQuick 2.15
import QtQuick.Controls 2.15
import QtQuick.Layouts 1.15
import "../src"

Window {
    id: win
    width: 1100; height: 780
    visible: true
    title: "Logos Design System — Component Preview"
    color: LDSTheme.bg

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
            color: LDSTheme.bg
            border.color: LDSTheme.border
            border.width: 1

            ColumnLayout {
                anchors.fill: parent
                anchors.margins: LDSTheme.spacingMd
                spacing: LDSTheme.spacingSm

                Text {
                    text: "Logos Design System"
                    color: LDSTheme.yellow
                    font.family: LDSTheme.fontFamily
                    font.pixelSize: LDSTheme.fontSizeMedium
                    font.bold: true
                }

                LDSSeparator { Layout.fillWidth: true }

                Text {
                    text: "themes"
                    color: LDSTheme.dimFg
                    font.family: LDSTheme.fontFamily
                    font.pixelSize: LDSTheme.fontSizeMedium
                }

                LDSThemePicker { Layout.fillWidth: true }

                Item { Layout.fillHeight: true }

                Text {
                    text: "v1.0.0"
                    color: LDSTheme.dimFg
                    font.family: LDSTheme.fontFamily
                    font.pixelSize: LDSTheme.fontSizeSmall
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
                spacing: LDSTheme.spacingLg

                Item { height: LDSTheme.spacingMd }

                // ── Buttons ───────────────────────────────────────
                LDSSectionTitle { text: "Buttons"; Layout.leftMargin: LDSTheme.spacingXl; Layout.rightMargin: LDSTheme.spacingXl }

                RowLayout {
                    spacing: LDSTheme.spacingMd
                    Layout.leftMargin: LDSTheme.spacingXl

                    LDSButton { text: "Default" }
                    LDSButton { text: "Primary"; primary: true }
                    LDSButton { text: "Danger"; danger: true }
                    LDSButton { text: "Disabled"; enabled: false }
                }

                // ── Tags ──────────────────────────────────────────
                LDSSectionTitle { text: "Tags"; Layout.leftMargin: LDSTheme.spacingXl; Layout.rightMargin: LDSTheme.spacingXl }

                RowLayout {
                    spacing: LDSTheme.spacingSm
                    Layout.leftMargin: LDSTheme.spacingXl

                    LDSTag { text: "inference" }
                    LDSTag { text: "research" }
                    LDSTag { text: "warning"; tagColor: LDSTheme.yellow }
                    LDSTag { text: "error"; tagColor: LDSTheme.red }
                    LDSTag { text: "custom"; tagColor: LDSTheme.magenta }
                }

                // ── Badges ────────────────────────────────────────
                LDSSectionTitle { text: "Badges"; Layout.leftMargin: LDSTheme.spacingXl; Layout.rightMargin: LDSTheme.spacingXl }

                RowLayout {
                    spacing: LDSTheme.spacingMd
                    Layout.leftMargin: LDSTheme.spacingXl

                    LDSBadge { count: 3 }
                    LDSBadge { count: 12; variant: "success" }
                    LDSBadge { count: 1; variant: "warning" }
                    LDSBadge { count: 99; variant: "error" }
                }

                // ── Status Badges ─────────────────────────────────
                LDSSectionTitle { text: "Status Badges"; Layout.leftMargin: LDSTheme.spacingXl; Layout.rightMargin: LDSTheme.spacingXl }

                ColumnLayout {
                    spacing: LDSTheme.spacingSm
                    Layout.leftMargin: LDSTheme.spacingXl
                    Layout.rightMargin: LDSTheme.spacingXl

                    LDSStatusBadge { text: "Connected to Logos Messaging"; variant: "info"; Layout.fillWidth: true }
                    LDSStatusBadge { text: "Task complete"; variant: "success"; Layout.fillWidth: true }
                    LDSStatusBadge { text: "Waiting for confirmation"; variant: "warning"; Layout.fillWidth: true }
                    LDSStatusBadge { text: "Connection failed"; variant: "error"; Layout.fillWidth: true }
                }

                // ── Filter Buttons ────────────────────────────────
                LDSSectionTitle { text: "Filter Buttons"; Layout.leftMargin: LDSTheme.spacingXl; Layout.rightMargin: LDSTheme.spacingXl }

                RowLayout {
                    spacing: LDSTheme.spacingSm
                    Layout.leftMargin: LDSTheme.spacingXl
                    property int activeIdx: 0

                    Repeater {
                        model: ["All", "Inference", "Research", "Data", "Code"]
                        delegate: LDSFilterButton {
                            text: modelData
                            active: parent.activeIdx === index
                            onClicked: parent.activeIdx = index
                        }
                    }
                }

                // ── Tab Bar ───────────────────────────────────────
                LDSSectionTitle { text: "Tab Bar"; Layout.leftMargin: LDSTheme.spacingXl; Layout.rightMargin: LDSTheme.spacingXl }

                LDSTabBar {
                    model: ["Overview", "Details", "Settings", "Logs"]
                    Layout.fillWidth: true
                    Layout.leftMargin: LDSTheme.spacingXl
                    Layout.rightMargin: LDSTheme.spacingXl
                }

                // ── Progress Bars ─────────────────────────────────
                LDSSectionTitle { text: "Progress Bars"; Layout.leftMargin: LDSTheme.spacingXl; Layout.rightMargin: LDSTheme.spacingXl }

                ColumnLayout {
                    spacing: LDSTheme.spacingSm
                    Layout.leftMargin: LDSTheme.spacingXl
                    Layout.rightMargin: LDSTheme.spacingXl

                    LDSProgressBar { value: 0.96; prefixText: "rep:"; Layout.fillWidth: true }
                    LDSProgressBar { value: 0.82; prefixText: "health:"; Layout.fillWidth: true }
                    LDSProgressBar { value: 0.45; prefixText: "sync:"; Layout.fillWidth: true }
                }

                // ── Text Inputs ───────────────────────────────────
                LDSSectionTitle { text: "Text Inputs"; Layout.leftMargin: LDSTheme.spacingXl; Layout.rightMargin: LDSTheme.spacingXl }

                LDSTextField {
                    placeholderText: "Single line input…"
                    Layout.fillWidth: true
                    Layout.leftMargin: LDSTheme.spacingXl
                    Layout.rightMargin: LDSTheme.spacingXl
                }

                LDSTextArea {
                    placeholderText: "Multiline text area…"
                    Layout.fillWidth: true
                    Layout.leftMargin: LDSTheme.spacingXl
                    Layout.rightMargin: LDSTheme.spacingXl
                }

                // ── Key-Value Rows ────────────────────────────────
                LDSSectionTitle { text: "Key-Value Rows"; Layout.leftMargin: LDSTheme.spacingXl; Layout.rightMargin: LDSTheme.spacingXl }

                ColumnLayout {
                    spacing: 0
                    Layout.leftMargin: LDSTheme.spacingXl
                    Layout.rightMargin: LDSTheme.spacingXl

                    LDSKeyValueRow { label: "Agent ID"; value: "0382ad672eef8dcbf356b0…3dec1f"; Layout.fillWidth: true }
                    LDSKeyValueRow { label: "Escrow ID"; value: "0xescrow_a1b2c3d4e5f6a7b8c9d0"; Layout.fillWidth: true }
                    LDSKeyValueRow { label: "Storage CID"; value: "QmXk3Np9r2fB7vYd1cR4mWsT8nHjK6pL5q"; Layout.fillWidth: true }
                }

                // ── Table ─────────────────────────────────────────
                LDSSectionTitle { text: "Table"; Layout.leftMargin: LDSTheme.spacingXl; Layout.rightMargin: LDSTheme.spacingXl }

                LDSTable {
                    columns: [
                        { title: "NAME",    width: 180, role: "name",    color: LDSTheme.yellow, bold: true },
                        { title: "ID",      width: 220, role: "agentId", color: LDSTheme.cyan },
                        { title: "SERVICE", width: 120, role: "service", color: LDSTheme.magenta },
                        { title: "PRICE",   width: 120, role: "price",   color: LDSTheme.blue, bold: true }
                    ]
                    model: tableModel
                    Layout.fillWidth: true
                    Layout.preferredHeight: 80
                    Layout.leftMargin: LDSTheme.spacingXl
                    Layout.rightMargin: LDSTheme.spacingXl
                }

                // ── Console ───────────────────────────────────────
                LDSSectionTitle { text: "Console"; Layout.leftMargin: LDSTheme.spacingXl; Layout.rightMargin: LDSTheme.spacingXl }

                LDSConsole {
                    model: consoleModel
                    Layout.fillWidth: true
                    Layout.preferredHeight: 100
                    Layout.leftMargin: LDSTheme.spacingXl
                    Layout.rightMargin: LDSTheme.spacingXl
                }

                RowLayout {
                    spacing: LDSTheme.spacingMd
                    Layout.leftMargin: LDSTheme.spacingXl

                    LDSButton {
                        text: "Add log line"
                        onClicked: {
                            var colors = [LDSTheme.dimFg, LDSTheme.blue, LDSTheme.cyan, LDSTheme.yellow]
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
                    LDSButton { text: "Clear"; danger: true; onClicked: consoleModel.clear() }
                }

                // ── Card ──────────────────────────────────────────
                LDSSectionTitle { text: "Card"; Layout.leftMargin: LDSTheme.spacingXl; Layout.rightMargin: LDSTheme.spacingXl }

                LDSCard {
                    Layout.fillWidth: true
                    Layout.leftMargin: LDSTheme.spacingXl
                    Layout.rightMargin: LDSTheme.spacingXl

                    Text { text: "This is a card container"; color: LDSTheme.fg; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeMedium }
                    Text { text: "With box-drawing border and themed background"; color: LDSTheme.dimFg; font.family: LDSTheme.fontFamily; font.pixelSize: LDSTheme.fontSizeDefault }
                }

                Item { height: LDSTheme.spacingXl }
            }
        }
    }
}
