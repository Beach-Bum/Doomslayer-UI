import QtQuick 2.15
import QtQuick.Controls 2.15

Rectangle {
    id: root
    property alias text: area.text
    property string placeholderText: ""
    property bool readOnly: false

    implicitHeight: 60
    color: LDSTheme.bg
    border.color: area.activeFocus ? LDSTheme.blue : LDSTheme.border
    border.width: 1
    radius: 0

    TextArea {
        id: area
        anchors.fill: parent
        anchors.margins: LDSTheme.spacingSm
        color: LDSTheme.fg
        font.family: LDSTheme.fontFamily
        font.pixelSize: LDSTheme.fontSizeMedium
        placeholderText: root.placeholderText
        placeholderTextColor: LDSTheme.dimFg
        readOnly: root.readOnly
        wrapMode: TextArea.Wrap
        background: null
    }
}
