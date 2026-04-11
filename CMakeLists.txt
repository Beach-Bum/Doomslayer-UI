cmake_minimum_required(VERSION 3.16)
project(LogosDesignSystem VERSION 1.0.0 LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_AUTOMOC ON)
set(CMAKE_PREFIX_PATH "/opt/homebrew/opt/qt@6" CACHE PATH "Qt prefix")

find_package(Qt6 REQUIRED COMPONENTS Core Quick Qml)

qt_add_qml_module(logos_design
    URI             LogosDesign
    VERSION         1.0
    NO_PLUGIN
    QML_FILES
        src/LDSTheme.qml
        src/LDSButton.qml
        src/LDSCard.qml
        src/LDSTag.qml
        src/LDSFilterButton.qml
        src/LDSKeyValueRow.qml
        src/LDSProgressBar.qml
        src/LDSSectionTitle.qml
        src/LDSStatusBadge.qml
        src/LDSTextField.qml
        src/LDSTextArea.qml
        src/LDSTable.qml
        src/LDSTabBar.qml
        src/LDSSeparator.qml
        src/LDSBadge.qml
        src/LDSConsole.qml
        src/LDSThemePicker.qml
    RESOURCES
        src/qmldir
)

target_link_libraries(logos_design PRIVATE Qt6::Core Qt6::Quick Qt6::Qml)
