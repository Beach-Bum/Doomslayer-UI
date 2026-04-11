import QtQuick 2.15

Rectangle {
    id: root
    property string text:   ""
    property bool   active: false
    signal clicked()

    implicitWidth:  label.implicitWidth + LDSTheme.spacingLg
    implicitHeight: LDSTheme.rowHeight
    radius: 0

    color:        active ? LDSTheme.activeBg : mouse.containsMouse ? LDSTheme.statusBg : "transparent"
    border.color: active ? LDSTheme.blue : LDSTheme.border
    border.width: 1

    Text {
        id: label
        anchors.centerIn: parent
        text: root.text
        font.family: LDSTheme.fontFamily
        font.pixelSize: LDSTheme.fontSizeDefault
        color: root.active ? LDSTheme.yellow : mouse.containsMouse ? LDSTheme.fg : LDSTheme.dimFg
    }

    MouseArea {
        id: mouse
        anchors.fill: parent
        hoverEnabled: true
        cursorShape: Qt.PointingHandCursor
        onClicked: root.clicked()
    }
}
