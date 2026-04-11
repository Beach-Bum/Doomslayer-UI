import QtQuick 2.15
import QtQuick.Layouts 1.15

RowLayout {
    property real   value:      0.0
    property string prefixText: ""
    property string suffixText: ""

    spacing: LDSTheme.spacingSm + 2

    Text {
        text: prefixText
        color: LDSTheme.dimFg
        font.family: LDSTheme.fontFamily
        font.pixelSize: LDSTheme.fontSizeDefault
        visible: prefixText !== ""
    }

    Text {
        text: {
            var filled = Math.round(value * 20)
            var empty  = 20 - filled
            return "\u2588".repeat(filled) + "\u2591".repeat(empty)
        }
        color: value > 0.9 ? LDSTheme.cyan : value > 0.75 ? LDSTheme.yellow : LDSTheme.red
        font.family: LDSTheme.fontFamily
        font.pixelSize: LDSTheme.fontSizeSmall
        Layout.fillWidth: true
    }

    Text {
        text: (value * 100).toFixed(1) + "%"
        font.family: LDSTheme.fontFamily
        font.pixelSize: LDSTheme.fontSizeDefault
        font.bold: true
        color: value > 0.9 ? LDSTheme.cyan : value > 0.75 ? LDSTheme.yellow : LDSTheme.red
        Layout.minimumWidth: 42
        horizontalAlignment: Text.AlignRight
    }

    Text {
        text: suffixText
        font.family: LDSTheme.fontFamily
        font.pixelSize: LDSTheme.fontSizeDefault
        color: LDSTheme.blue
        visible: suffixText !== ""
    }
}
