# Changelog

All notable changes to this project will be documented in this file.

## [6.0.0] - 25/12/2026

### Added

- Local zero-extra-dependency Pug compiler plugin (`scripts/pug-plugin.js`) and loader (`scripts/pug-loader.js`) using `pug` and Webpack 5 native APIs.
- New general-purpose boilerplate demo views (`src/view/pages/index.pug` and `src/view/pages/components.pug`) with light/dark mode support.

### Changed

- Reorganized compiled output under `dist/assets/` (`css`, `fonts`, `img`, `js`) and `dist/assets/plugins/<plugin>/` (including self-contained font folders for `bootstrapicons` and `fontawesome`).
- Replaced the old blog layout and removed `sidebar.pug` and `post.pug`.
- Migrated Sass stylesheets (`src/scss/app.scss`, `src/plugins/fontawesome/fontawesome.scss`, `src/plugins/bootstrapicons/bootstrapicons.scss`) from `@import` to `@use`.
- Fixed `webpack-dev-server` port to `8080` instead of a random port.

### Updated

- Upgraded dependencies: Webpack `5.114.4`, Babel `8`, Bootstrap `5.3.9`, Font Awesome `7.3.1`, Bootstrap Icons `1.13.2`, Sass `^1.99.0`, PostCSS `^8.5.35`, and loaders/plugins.
- Updated `README.md` and `LICENSE` (2021 - 2026).

### Removed

- Removed `pirulug-pug-loader` and `html-webpack-plugin` in favor of local scripts in `scripts/`.
- Removed unused dependencies: `@babel/polyfill`, `@babel/plugin-syntax-dynamic-import`, `@babel/register`, `babel-eslint`, `eslint`, `file-loader`, and `url-loader`.

## [5.0.0] - 02/07/2024

### Updated

- Dependencies have been updated.
- pirulug-delete-empty-files-webpack-plugin
- pirulug-prettify-webpack-plugin
- pirulug-pug-loader

## [4.0.3] - 18/05/2023

### Updated

- Dependencies have been updated.

## [4.0.2] - 14/10/2022

### Removed

- `node-sass` has been removed.

### Added

- `sass` has been added.
- Bootstrap has been updated to version 5.3.0-alpha1.
- Other updates and improvements.

## [4.0.1] - 14/10/2022

### Added

- HTML beautification has been added.

## [4.0.0] - 24/09/2022

### Removed

- `filemanager-webpack-plugin` has been removed.

### Updated

- Webpack has been upgraded to version 5.74.0.
- Bootstrap has been upgraded to version 5.2.0.
- `js-beautify` has been added.
- Dependencies have been updated.

<!-- Links to versions -->
[6.0.0]: #600---25122026
[5.0.0]: #500---02-07-2024
[4.0.3]: #403---18-05-2023
[4.0.2]: #402---14-10-2022
[4.0.1]: #401---14-10-2022
[4.0.0]: #400---24-09-2022
