// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "DockArray",
    platforms: [.macOS(.v13)],
    products: [
        .executable(name: "DockArray", targets: ["DockArray"])
    ],
    targets: [
        .executableTarget(
            name: "DockArray",
            path: "Sources/DockArray"
        )
    ]
)
