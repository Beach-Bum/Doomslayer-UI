import QtQuick 2.15
import QtQuick.Layouts 1.15

Rectangle {
    property string text:    ""
    property string variant: "info"

    implicitWidth:  row.implicitWidth + LDSTheme.spacingXl
    implicitHeight: LDSTheme.rowHeight
    radius: 0
    color: "transparent"

    border.color: {
        switch (variant) {
        case "success": return LDSTheme.cyan
        case "warning": return LDSTheme.yellow
        case "error":   return LDSTheme.red
        default:        return LDSTheme.blue
        }
    }
    border.width: 1

    Row {
        id: row
        anchors.centerIn: parent
        spacing: LDSTheme.spacingSm + 2

        Text {
            text: {
                switch (parent.parent.variant) {
                case "success": return "\u2713"
                case "warning": return "!"
                case "error":   return "\u2717"
                default:        return "\u00B7"
                }
            }
            font.family: LDSTheme.fontFamily
            font.pixelSize: LDSTheme.fontSizeMedium
            font.bold: true
            color: {
                switch (parent.parent.variant) {
                case "success": return LDSTheme.cyan
                case "warning": return LDSTheme.yellow
                case "error":   return LDSTheme.red
                default:        return LDSTheme.blue
                }
            }
            anchors.verticalCenter: parent.verticalCenter
        }

        Text {
            text: row.parent.text
            font.family: LDSTheme.fontFamily
            font.pixelSize: LDSTheme.fontSizeDefault
            color: LDSTheme.fg
            anchors.verticalCenter: parent.verticalCenter
        }
    }
}
