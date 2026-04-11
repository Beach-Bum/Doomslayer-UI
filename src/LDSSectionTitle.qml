import QtQuick 2.15
import QtQuick.Layouts 1.15

RowLayout {
    property string text: ""
    property bool small: false
    spacing: 0
    Layout.fillWidth: true

    Text {
        text: "\u251C\u2500 "
        color: LDSTheme.border
        font.family: LDSTheme.fontFamily
        font.pixelSize: parent.small ? LDSTheme.fontSizeMedium : LDSTheme.fontSizeLarge
    }
    Text {
        text: parent.text
        color: LDSTheme.fg
        font.family: LDSTheme.fontFamily
        font.pixelSize: parent.small ? LDSTheme.fontSizeMedium : LDSTheme.fontSizeLarge
        font.bold: true
    }
    Text {
        text: " \u2500"
        color: LDSTheme.border
        font.family: LDSTheme.fontFamily
        font.pixelSize: parent.small ? LDSTheme.fontSizeMedium : LDSTheme.fontSizeLarge
        Layout.fillWidth: true
    }
}
