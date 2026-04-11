cmake_minimum_required(VERSION 3.16)
project(DoomslayerUISystem VERSION 1.0.0 LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_AUTOMOC ON)
set(CMAKE_PREFIX_PATH "/opt/homebrew/opt/qt@6" CACHE PATH "Qt prefix")

find_package(Qt6 REQUIRED COMPONENTS Core Quick Qml)

qt_add_qml_module(doomslayer_ui
    URI             DoomslayerUI
    VERSION         1.0
    NO_PLUGIN
    QML_FILES
        src/DSTheme.qml
        src/DSButton.qml
        src/DSCard.qml
        src/DSTag.qml
        src/DSFilterButton.qml
        src/DSKeyValueRow.qml
        src/DSProgressBar.qml
        src/DSSectionTitle.qml
        src/DSStatusBadge.qml
        src/DSTextField.qml
        src/DSTextArea.qml
        src/DSTable.qml
        src/DSTabBar.qml
        src/DSSeparator.qml
        src/DSBadge.qml
        src/DSConsole.qml
        src/DSThemePicker.qml
    RESOURCES
        src/qmldir
)

target_link_libraries(doomslayer_ui PRIVATE Qt6::Core Qt6::Quick Qt6::Qml)
