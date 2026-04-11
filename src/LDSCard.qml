import QtQuick 2.15

Rectangle {
    default property alias content: inner.data
    property string title: ""

    color:        LDSTheme.bg
    border.color: LDSTheme.border
    border.width: 1
    radius:       0

    Column {
        id: inner
        anchors.fill: parent
        anchors.margins: LDSTheme.spacingMd
        spacing: LDSTheme.spacingSm
    }
}
