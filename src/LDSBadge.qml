import QtQuick 2.15

Rectangle {
    property int    count:   0
    property string variant: "default"

    implicitWidth:  label.implicitWidth + LDSTheme.spacingMd
    implicitHeight: LDSTheme.headerHeight
    radius: 0
    color: "transparent"

    border.color: {
        switch (variant) {
        case "success": return LDSTheme.cyan
        case "warning": return LDSTheme.yellow
        case "error":   return LDSTheme.red
        default:        return LDSTheme.border
        }
    }
    border.width: 1

    Text {
        id: label
        anchors.centerIn: parent
        text: count.toString()
        color: {
            switch (parent.variant) {
            case "success": return LDSTheme.cyan
            case "warning": return LDSTheme.yellow
            case "error":   return LDSTheme.red
            default:        return LDSTheme.fg
            }
        }
        font.family: LDSTheme.fontFamily
        font.pixelSize: LDSTheme.fontSizeSmall
        font.bold: true
    }
}
