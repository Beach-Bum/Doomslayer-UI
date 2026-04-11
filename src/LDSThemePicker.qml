import QtQuick 2.15
import QtQuick.Layouts 1.15

ColumnLayout {
    spacing: 0

    Repeater {
        model: LDSTheme.themeNames
        delegate: Rectangle {
            Layout.fillWidth: true
            height: LDSTheme.headerHeight
            color: LDSTheme.currentTheme === modelData ? LDSTheme.activeBg : themeMa.containsMouse ? LDSTheme.statusBg : "transparent"

            Row {
                anchors.fill: parent
                anchors.leftMargin: LDSTheme.spacingSm
                spacing: LDSTheme.spacingSm + 2

                Text {
                    text: LDSTheme.currentTheme === modelData ? "\u2713" : " "
                    color: LDSTheme.cyan
                    font.family: LDSTheme.fontFamily
                    font.pixelSize: LDSTheme.fontSizeDefault
                    width: 12
                    anchors.verticalCenter: parent.verticalCenter
                }
                Text {
                    text: modelData
                    color: LDSTheme.currentTheme === modelData ? LDSTheme.fg : LDSTheme.blue
                    font.family: LDSTheme.fontFamily
                    font.pixelSize: LDSTheme.fontSizeDefault
                    anchors.verticalCenter: parent.verticalCenter
                }
            }

            MouseArea {
                id: themeMa
                anchors.fill: parent
                hoverEnabled: true
                cursorShape: Qt.PointingHandCursor
                onClicked: LDSTheme.setTheme(modelData)
            }
        }
    }
}
