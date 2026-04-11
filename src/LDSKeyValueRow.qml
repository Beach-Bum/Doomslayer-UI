import QtQuick 2.15
import QtQuick.Layouts 1.15

Rectangle {
    property string label: ""
    property string value: ""
    property bool   copyable: true
    signal copyRequested(string text)

    implicitHeight: LDSTheme.rowHeight
    color: "transparent"
    radius: 0

    RowLayout {
        anchors.fill: parent
        anchors.leftMargin: LDSTheme.spacingSm
        anchors.rightMargin: LDSTheme.spacingSm
        spacing: LDSTheme.spacingMd

        Text {
            text: parent.parent.label + ":"
            color: LDSTheme.dimFg
            font.family: LDSTheme.fontFamily
            font.pixelSize: LDSTheme.fontSizeDefault
            Layout.minimumWidth: 120
        }

        Text {
            text: parent.parent.value
            color: LDSTheme.cyan
            font.family: LDSTheme.fontFamily
            font.pixelSize: LDSTheme.fontSizeDefault
            wrapMode: Text.WrapAnywhere
            Layout.fillWidth: true
            elide: Text.ElideMiddle
        }

        Text {
            text: "[copy]"
            visible: parent.parent.copyable
            color: copyMouse.containsMouse ? LDSTheme.blue : LDSTheme.dimFg
            font.family: LDSTheme.fontFamily
            font.pixelSize: LDSTheme.fontSizeSmall
            MouseArea {
                id: copyMouse
                anchors.fill: parent
                hoverEnabled: true
                cursorShape: Qt.PointingHandCursor
                onClicked: parent.parent.parent.parent.parent.copyRequested(parent.parent.parent.parent.parent.value)
            }
        }
    }
}
