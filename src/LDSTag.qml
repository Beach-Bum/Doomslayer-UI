import QtQuick 2.15

Rectangle {
    property string text: ""
    property color  tagColor: LDSTheme.cyan

    implicitWidth:  label.implicitWidth + LDSTheme.spacingMd + 2
    implicitHeight: LDSTheme.headerHeight
    radius: 0
    color: "transparent"
    border.color: LDSTheme.border
    border.width: 1

    Text {
        id: label
        anchors.centerIn: parent
        text: parent.text
        color: parent.tagColor
        font.family: LDSTheme.fontFamily
        font.pixelSize: LDSTheme.fontSizeSmall
    }
}
