import QtQuick 2.15
import QtQuick.Controls 2.15
import QtQuick.Layouts 1.15

// Usage:
//   LDSTable {
//       columns: [ {title:"NAME", width:180, role:"name", color: LDSTheme.yellow},
//                  {title:"ID",   width:200, role:"id",   color: LDSTheme.cyan} ]
//       model: myListModel
//   }
Item {
    id: root
    property var columns: []
    property alias model: listView.model

    implicitHeight: LDSTheme.headerHeight + 1 + (listView.count * LDSTheme.rowHeight)

    ColumnLayout {
        anchors.fill: parent
        spacing: 0

        // Header
        Rectangle {
            Layout.fillWidth: true
            height: LDSTheme.headerHeight
            color: LDSTheme.statusBg

            Row {
                anchors.fill: parent
                anchors.leftMargin: LDSTheme.spacingSm + 2
                spacing: 0

                Repeater {
                    model: root.columns
                    delegate: Text {
                        text: modelData.title
                        color: LDSTheme.dimFg
                        font.family: LDSTheme.fontFamily
                        font.pixelSize: LDSTheme.fontSizeSmall
                        font.bold: true
                        width: modelData.width || 100
                        anchors.verticalCenter: parent.verticalCenter
                    }
                }
            }
        }

        Rectangle { Layout.fillWidth: true; height: 1; color: LDSTheme.border }

        // Rows
        ListView {
            id: listView
            Layout.fillWidth: true
            Layout.fillHeight: true
            spacing: 0
            clip: true
            ScrollBar.vertical: ScrollBar { policy: ScrollBar.AsNeeded }

            delegate: Rectangle {
                width: listView.width
                height: LDSTheme.rowHeight
                color: rowMa.containsMouse ? LDSTheme.statusBg : index % 2 === 0 ? LDSTheme.bg : LDSTheme.altBg

                MouseArea { id: rowMa; anchors.fill: parent; hoverEnabled: true }

                Row {
                    anchors.fill: parent
                    anchors.leftMargin: LDSTheme.spacingSm + 2
                    spacing: 0

                    Repeater {
                        model: root.columns
                        delegate: Text {
                            text: {
                                var val = listView.model.get(index)
                                return val ? (val[modelData.role] || "") : ""
                            }
                            color: modelData.color || LDSTheme.fg
                            font.family: LDSTheme.fontFamily
                            font.pixelSize: LDSTheme.fontSizeDefault
                            font.bold: modelData.bold || false
                            width: modelData.width || 100
                            elide: Text.ElideRight
                            anchors.verticalCenter: parent.verticalCenter
                        }
                    }
                }
            }
        }
    }
}
