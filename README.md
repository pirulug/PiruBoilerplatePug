<p align="center">
  <br>
  <img width="500" src="src/img/logo.png" alt="PiruBoilerplatePug">
  <br>
  <br>
</p>

# PiruBoilerplatePug

**PiruBoilerplatePug** is a lightweight, modern boilerplate for building static HTML templates with **Webpack 5**, **Pug**, **Sass (`@use`)**, and **Bootstrap 5**.

## Features

- **Webpack 5** build pipeline for development, watch mode, live dev server, and optimized production builds.
- **Local Pug compilation** (`scripts/pug-plugin.js` & `scripts/pug-loader.js`) with automatic dependency tracking for layouts, includes, and partials — no `html-webpack-plugin` or external Pug loader required.
- **Modern Sass (`@use`)** with Autoprefixer, Bootstrap 5, and zero deprecation warnings.
- **Built-in Dark / Light / Auto theme switcher** using Bootstrap 5 color modes.
- **Modular plugin bundling** into `dist/assets/plugins/<plugin>/`, with self-contained icon font folders for Font Awesome 7 and Bootstrap Icons.
- **Clean formatted output** via Prettier and automatic cleanup of empty build files.

## Requirements

- **Node.js** `>= 22.11.0`
- **pnpm** (recommended) or **npm**

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/pirulug/PiruBoilerplatePug.git
cd PiruBoilerplatePug
```

2. Install dependencies:

```bash
pnpm install
```

3. Start the local development server on `http://localhost:8080`:

```bash
pnpm start
```

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm start` | Starts `webpack-dev-server` on port `8080` with live reload |
| `pnpm run dev` | Compiles the project in `development` mode with source maps |
| `pnpm run watch` | Watches source files and recompiles on every change |
| `pnpm run build` | Builds and minifies the project for `production` into `dist/` |

## Project Structure

```text
PiruBoilerplatePug/
├── scripts/
│   ├── pug-loader.js          # Local Webpack Pug loader
│   └── pug-plugin.js          # Compiles src/view/pages/*.pug into dist/*.html
├── src/
│   ├── fonts/                 # Custom project fonts
│   ├── img/                   # Images (copied to dist/assets/img/)
│   ├── js/
│   │   ├── modules/
│   │   │   ├── bootstrap.js
│   │   │   └── darkLigthMode.js
│   │   └── app.js             # Main JS entry point
│   ├── plugins/               # Optional standalone plugins
│   │   ├── bootstrapicons/
│   │   ├── custom/
│   │   ├── feathericons/
│   │   ├── fontawesome/
│   │   └── prism/
│   ├── scss/                  # Modular Sass architecture (@use)
│   │   ├── base/
│   │   ├── components/
│   │   ├── hacks/
│   │   ├── layout/
│   │   ├── pages/
│   │   ├── utilities/
│   │   └── app.scss
│   └── view/                  # Pug templates
│       ├── config/
│       │   └── config.pug
│       ├── includes/
│       │   ├── dark-ligth.pug
│       │   ├── footer.pug
│       │   ├── header.pug
│       │   └── navbar.pug
│       ├── layouts/
│       │   └── layout.pug
│       └── pages/
│           ├── components.pug
│           └── index.pug
├── postcss.config.js
├── webpack.config.js
└── package.json
```

## Build Output (`dist/`)

```text
dist/
├── index.html
├── components.html
└── assets/
    ├── css/
    │   └── app.css
    ├── fonts/
    ├── img/
    │   └── logo.png
    ├── js/
    │   └── app.js
    └── plugins/
        ├── bootstrapicons/
        │   ├── bootstrapicons.css
        │   └── fonts/
        ├── feathericons/
        │   └── feathericons.js
        ├── fontawesome/
        │   ├── fontawesome.css
        │   └── fonts/
        └── prism/
            ├── prism.css
            └── prism.js
```

## Adding Pages & Styles

- **New page**: Create a `.pug` file inside `src/view/pages/` extending `../layouts/layout`. `PugPagesPlugin` automatically compiles it to `dist/<name>.html`.
- **New Sass partial**: Add it under `src/scss/` and load it with `@use` in `src/scss/app.scss`.
- **New plugin**: Add an entry in `webpack.config.js` and register its name in `pluginEntries` so it builds into `dist/assets/plugins/<name>/`.

## License

MIT © [Pirulug](LICENSE)
