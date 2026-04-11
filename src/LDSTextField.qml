import QtQuick 2.15

Rectangle {
    id: root
    property alias text: input.text
    property string placeholderText: ""
    property bool readOnly: false

    signal accepted()

    implicitHeight: LDSTheme.inputHeight
    color: LDSTheme.bg
    border.color: input.activeFocus ? LDSTheme.blue : LDSTheme.border
    border.width: 1
    radius: 0

    TextInput {
        id: input
        anchors.fill: parent
        anchors.margins: LDSTheme.spacingSm
        color: LDSTheme.fg
        font.family: LDSTheme.fontFamily
        font.pixelSize: LDSTheme.fontSizeMedium
        readOnly: root.readOnly
        clip: true
        onAccepted: root.accepted()

        Text {
            anchors.fill: parent
            text: root.placeholderText
            color: LDSTheme.dimFg
            font.family: LDSTheme.fontFamily
            font.pixelSize: LDSTheme.fontSizeMedium
            visible: !input.text && !input.activeFocus
        }
    }
}
