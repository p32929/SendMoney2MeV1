# Changelog

What changed in SendMoney2MeV1, newest first. It has no tags or releases; the versions are the numbers in `package.json`, dated the day they were set.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed

- The project is marked as deprecated in the README, and the live page address now uses the SendMoney2MeV1 name.
- A little less space above the menu button.
- Docs: a Sponsor button (Buy Me a Coffee), a support section and a README rewritten in plain English with a new footer.

### Fixed

- The payment list loads again after its online source changed shape.

### Removed

- The unused Overmind packages.

## [0.1.1] - 2021-07-17

### Changed

- Version 2 of the page: a new layout, a menu that opens and closes, and a loading spinner while the payment list loads.
- The payment list is loaded from a new online address.

### Added

- A link to star or fork the project on GitHub.

### Fixed

- The app icons and web manifest are linked properly in the page.
- The payment list failed to load after the network helper changed.

## [0.1.0] - 2020-07-08

### Added

- First version: a React and Material-UI page that lists every way to send money, loaded from an online list.
- App icons for browsers and phone home screens.
- Docs: a README.

### Fixed

- Page width and text sizes.
