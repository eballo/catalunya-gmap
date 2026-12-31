# Changelog

All notable changes to this project will be documented in this file.

## [6.29.1] - 2026-12-31

### Changed
- Bump glob override to 15 to fix security alerts (#93)

## [6.29.0] - 2026-12-31

### Changed
- Bump js-yaml from 3.15.2 to 3.15.3 (#92)

## [6.28.0] - 2026-12-31

### Changed
- Bump ws from 8.23.1 to 8.23.4 (#91)

## [6.27.0] - 2026-12-31

### Changed
- Bump minimatch from 11.0.10 to 11.0.31 (#90)

## [6.26.1] - 2026-12-24

### Changed
- Start the map only on a page that has one (#89)

## [6.26.0] - 2026-12-21

### Changed
- Add test-all script for the pre-push hook (#88)

## [6.25.1] - 2026-12-20

### Changed
- fix: delete marker images that are never drawn (#87)

## [6.25.0] - 2026-12-20

### Changed
- chore: stop loading unused jQuery and Bootstrap in the demo page (#86)

## [6.24.0] - 2026-12-05

### Changed
- Update Jest to 30.5 and clear npm audit alerts (#85)

## [6.23.0] - 2026-12-05

### Changed
- Bump cross-spawn from 7.0.6 to 7.1.2 (#83)

## [6.22.0] - 2026-12-05

### Changed
- Bump terser from 5.47.1 to 5.51.4 (#84)

## [6.21.0] - 2026-12-02

### Changed
- Bump http-proxy-middleware from 4.2.0 to 4.2.2 (#82)

## [6.20.0] - 2026-11-02

### Changed
- Let the periods filter the timeline (#81)

## [6.19.0] - 2026-11-02

### Changed
- Bump qs from 6.16.0 to 6.17.1 (#79)

## [6.18.0] - 2026-11-02

### Changed
- Add the Segle a segle timeline mode (#80)

## [6.17.0] - 2026-11-01

### Changed
- Bump fast-uri from 3.1.7 to 3.1.9 (#77)

## [6.16.0] - 2026-11-01

### Changed
- Mark visited buildings with a star on the map markers (#78)

## [6.15.0] - 2026-10-21

### Changed
- Demo buttons to switch map features (#76)

## [6.14.0] - 2026-10-21

### Changed
- Bump launch-editor from 2.14.1 to 2.14.2 (#74)
- Demo data points to production instead of localhost (#75)

## [6.13.0] - 2026-10-21

### Changed
- Keep only the latest demo version in a fixed directory (#73)

## [6.12.0] - 2026-10-21

### Changed
- gmap without jQuery (#72)

## [6.11.0] - 2026-10-15

### Changed
- Sync with catalunya-omap: «Cercar» button that opens the side list (#71)

## [6.10.0] - 2026-10-15

### Changed
- Sync with catalunya-omap: «Localitza'm», folded layers and group switching (#70)

## [6.9.0] - 2026-10-13

### Changed
- Fix dev-dependency audit warnings (sprintf-js, fast-uri) (#69)

## [6.8.1] - 2026-10-10

### Changed
- Obrir el llistat ja no deixa el mapa en blanc a la pàgina de demo (#68)

## [6.8.0] - 2026-10-10

### Changed
- El gmap es posa al dia amb l'omap: mateixes funcionalitats, opcions i API (#67)

## [6.7.0] - 2026-10-08

### Changed
- Bump brace-expansion (#66)
- Bump proxy-addr from 2.0.7 to 2.0.8 (#65)
- Bump shell-quote from 1.10.0 to 1.12.0 (#64)
- Bump compression from 1.8.1 to 1.8.2 (#63)

## [6.6.0] - 2026-10-08

### Changed
- Les releases fetes amb merges seguits ja no es trepitgen (#62)
- Bump webpack-dev-middleware from 8.1.1 to 8.3.0 (#61)

## [6.5.0] - 2026-09-19

### Changed
- Send the host's map-data nonce as an X-CM-Nonce header instead of relying on the URL

## [6.4.2] - 2026-09-18

### Changed
- Bump js-yaml to 3.15.2 (GHSA-2883-xcg3-v3hh)

## [6.4.1] - 2026-09-05

### Changed
- Fix dependencies

## [6.4.0] - 2026-09-05

### Changed
- Add a manual release workflow

## [6.3.0] - 2026-08-04

### Changed
- Upgrade dependencies: security patches, sync with catalunya-map, googlemaps loader v2

## [6.2.0] - 2026-07-11

### Changed
- update versions

## [6.1.0] - 2026-07-11

### Changed
- add auto release

## [6.0.0] - 2026-05-30

### Added
- `buildPlugin` npm script: builds production bundle and copies output to the WordPress plugin directory
- `PLUGIN_PATH` env variable to configure the plugin output directory (see `.env.sample`)
- `window.cmGmapManager` global to expose the map manager instance for external integration
- Configurable `MapManager` options: `secondaryDivId`, `listId`, `listEnabled`
- `resetView()` method on `MapManager` to reset the map centre and zoom to the default Catalunya position
- Legend CSS component with colour variants per category (`militar`, `civil`, `religios`, `altres`)

### Fixed
- Null guard on `#search-llista` input before attaching event listeners
- Null guard on `infowindow` before calling `.close()`
- Llistat button initial icon now correctly reflects the `listEnabled` config value

### Changed
- Image paths simplified: removed the redundant `catalunya-gmap/gmap/` prefix from all asset URLs
- CSS cleaned up: removed commented-out rules and improved section organisation
- Improved test suite to reach 100% coverage across all source files (statements, branches, functions, lines)
- Added `scripts/deploy.js` for SFTP deployment (`npm run deploy`)
- Added `CLAUDE.md` with release checklist and development notes

### Removed
- Legacy image files under `web/images/catalunya-gmap/gmap/` (replaced by restructured paths)

> **BREAKING:** if you serve assets from a custom `SERVER_HOST`, update your image directory structure to match the new paths (e.g. `images/controls/`, `images/logo/`, `images/<type>/<category>/`).

---

## [5.0.0]

### Added
- Jest tests for the `MonumentBuilder` class
- `@googlemaps/markerclusterer` dependency (`^2.5.3`)
- GitHub Actions CI pipeline

### Changed
- Migrated build system to [webpack](https://webpack.js.org/)
- Replaced legacy Google Maps script tag with `@googlemaps/js-api-loader`
- Switched configuration to `dotenv` with separate `.env` (local) and `.env.production` files
- Improved `InfoBox` component
- Reformatted and cleaned up source code

### Fixed
- InfoWindow remaining open when the list panel is toggled

---

## [4.1.0]

### Added
- Find-user geolocation (enable/disable via config)

### Changed
- Updated screenshot

### Fixed
- Search input now removes accents before matching

---

## [4.0.0]

### Added
- New map background style
- Redesigned InfoWindow
- Catalunya logo overlay
- Zoom-to-centre control
- Text search / filter functionality

### Fixed
- Llistat button hidden correctly when map is in full-screen mode
- Empty building arrays no longer add a marker
- Double-click no longer incorrectly disables all icons

---

## [3.0.0]

### Added
- Remove/Add buttons per building type
- Unique InfoWindow (only one open at a time)
- Full-screen mode

### Changed
- Marker icon changes when the building type is hidden

---

## [2.0.0]

### Added
- Marker clustering

---

## [1.0.0]

### Added
- Initial interactive map using the catmap library
