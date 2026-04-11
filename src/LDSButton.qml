import QtQuick 2.15
import QtQuick.Layouts 1.15

Rectangle {
    id: root
    property string text: ""
    property bool   primary: false
    property bool   danger:  false
    property bool   enabled: true
    signal clicked()

    implicitWidth:  label.implicitWidth + LDSTheme.spacingXl + 4
    implicitHeight: LDSTheme.buttonHeight
    radius: 0
    opacity: root.enabled ? 1.0 : 0.4

    color: {
        if (!root.enabled)       return "transparent"
        if (mouse.pressed)       return LDSTheme.activeBg
        if (mouse.containsMouse) return LDSTheme.statusBg
        return "transparent"
    }
    border.color: primary ? LDSTheme.blue : danger ? LDSTheme.red : LDSTheme.border
    border.width: 1

    Text {
        id: label
        anchors.centerIn: parent
        text: "[" + root.text + "]"
        color: root.primary ? LDSTheme.blue : root.danger ? LDSTheme.red : LDSTheme.fg
        font.family: LDSTheme.fontFamily
        font.pixelSize: LDSTheme.fontSizeMedium
    }

    MouseArea {
        id: mouse
        anchors.fill: parent
        hoverEnabled: true
        cursorShape: root.enabled ? Qt.PointingHandCursor : Qt.ArrowCursor
        enabled: root.enabled
        onClicked: root.clicked()
    }
}
