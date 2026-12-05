# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog] and this project adheres to [Semantic Versioning].

## [Unreleased]

### Changed

- Migrate to Manifest V3 to restore Chrome support (Chrome no longer runs Manifest V2 extensions)
- Require Firefox 121 or later
- Drop webextension-polyfill in favor of the native promise-based `browser` / `chrome` APIs
- Update Readability to 0.5.0
- Update Turndown to 7.2
- Update web-ext to 8

### Fixed

- Fall back to sending only the link on pages where no article can be extracted

## [1.1.0] - 2026-08-23

### Added

- Option to prepend a custom prefix to the generated subject (#2, thanks @machocam)

## [1.0.0] - 2022-09-25

### Added

- Context menu item (#1, thanks @smmr0)

### Changed

- Update Readability to 0.4.1
- Update Turndown to 7.1.1
- Switch to Clipboard API as document.execCommand is deprecated
- Temporarily dropped support for Chrome since it requires Manifest version 3

## [0.2.0] - 2020-11-10

### Added

- Support for Chrome

### Changed

- Use browser action instead of page action

## [0.1.0] - 2019-09-27

Initial release

[Keep a Changelog]: https://keepachangelog.com/en/1.0.0/
[Semantic Versioning]: https://semver.org/spec/v2.0.0.html
[Unreleased]: https://github.com/Johennes/mailto-me/compare/1.1.0...master
[1.1.0]: https://github.com/Johennes/mailto-me/compare/1.0.0...1.1.0
[1.0.0]: https://github.com/Johennes/mailto-me/compare/0.2.0...1.0.0
[0.2.0]: https://github.com/Johennes/mailto-me/compare/0.1.0...0.2.0
[0.1.0]: https://github.com/Johennes/mailto-me/releases/tag/0.1.0