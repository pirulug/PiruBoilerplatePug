const Webpack = require("webpack");
const Path = require("path");
const PugPagesPlugin = require("./scripts/pug-plugin");

const PrettifyWebpackPlugin = require("pirulug-prettify-webpack-plugin");

const TerserPlugin = require("terser-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");

const DeleteEmptyFilesPlugin = require("pirulug-delete-empty-files-webpack-plugin");

const opts = {
  rootDir: process.cwd(),
  devBuild: process.env.NODE_ENV !== "production",
};

const pluginEntries = new Set([
  "prism",
  "custom",
  "bootstrapicons",
  "fontawesome",
  "feathericons",
]);

module.exports = {
  entry: {
    app: "./src/js/app.js",
    prism: "./src/plugins/prism/prism.js",
    custom: "./src/plugins/custom/custom.js",
    bootstrapicons: "./src/plugins/bootstrapicons/bootstrapicons.js",
    fontawesome: "./src/plugins/fontawesome/fontawesome.js",
    feathericons: "./src/plugins/feathericons/feathericons.js",
  },
  mode: process.env.NODE_ENV === "production" ? "production" : "development",
  // devtool: process.env.NODE_ENV === "production" ? "source-map" : "inline-source-map",
  devtool: process.env.NODE_ENV === "development" ? "source-map" : false,
  output: {
    path: Path.join(opts.rootDir, "dist"),
    pathinfo: opts.devBuild,
    filename: (pathData) =>
      pluginEntries.has(pathData.chunk.name)
        ? "assets/plugins/[name]/[name].js"
        : "assets/js/[name].js",
    chunkFilename: (pathData) =>
      pluginEntries.has(pathData.chunk.name)
        ? "assets/plugins/[name]/[name].js"
        : "assets/js/[name].js",
  },
  performance: { hints: false },
  optimization: {
    minimizer: [
      new TerserPlugin({
        parallel: true,
        terserOptions: {
          ecma: 7,
        },
        extractComments: false,
      }),
      new CssMinimizerPlugin({
        minimizerOptions: {
          preset: ["default", { discardComments: { removeAll: false } }],
        },
      }),
    ],
    runtimeChunk: false,
  },
  plugins: [
    // DELETE
    new CleanWebpackPlugin(),
    // Extract css files to seperate bundle
    new MiniCssExtractPlugin({
      filename: (pathData) =>
        pluginEntries.has(pathData.chunk.name)
          ? "assets/plugins/[name]/[name].css"
          : "assets/css/[name].css",
      chunkFilename: (pathData) =>
        pluginEntries.has(pathData.chunk.name)
          ? "assets/plugins/[name]/[name].css"
          : "assets/css/[name].css",
    }),
    // Copy fonts and images to dist
    new CopyWebpackPlugin({
      patterns: [
        { from: "src/fonts", to: "assets/fonts" },
        { from: "src/img", to: "assets/img" },
      ],
    }),
    // Compilar paginas de .pug
    new PugPagesPlugin({
      pagesDir: Path.resolve(__dirname, "src/view/pages"),
      pretty: true,
    }),
    // Beautify
    new PrettifyWebpackPlugin({
      printWidth: 100,
      tabWidth: 2,
      useTabs: false,
      singleQuote: true,
      htmlWhitespaceSensitivity: "ignore",
      endOfLine: "auto",
      htmlWhitespaceSensitivity: "css",
      jsxBracketSameLine: false,
      htmlWhitespaceSensitivity: "ignore",
      proseWrap: "always",
    }),
    //
    new DeleteEmptyFilesPlugin(__dirname, "dist"),
  ],
  module: {
    rules: [
      // Babel-loader
      {
        test: /\.js$/,
        exclude: /(node_modules)/,
        use: {
          loader: "babel-loader",
          options: {
            cacheDirectory: true,
          },
        },
      },
      // Css-loader & sass-loader
      {
        test: /\.(sa|sc|c)ss$/,
        use: [
          MiniCssExtractPlugin.loader,
          "css-loader",
          "postcss-loader",
          {
            loader: "sass-loader",
            options: {
              sassOptions: {
                quietDeps: true,
              },
            },
          },
        ],
      },
      // Load fonts
      {
        test: /\.(woff(2)?|ttf|eot|svg)(\?v=\d+\.\d+\.\d+)?$/,
        type: "asset/resource",
        generator: {
          filename: (pathData) => {
            const file = (pathData.filename || "").replace(/\\/g, "/");
            if (file.includes("bootstrap-icons")) {
              return "assets/plugins/bootstrapicons/fonts/[name][ext]";
            }
            if (file.includes("fontawesome")) {
              return "assets/plugins/fontawesome/fonts/[name][ext]";
            }
            if (file.includes("feather-icons")) {
              return "assets/plugins/feathericons/icons/[name][ext]";
            }
            return "assets/fonts/[name][ext]";
          },
        },
      },
      // Load images
      {
        test: /\.(png|jpg|jpeg|gif)(\?v=\d+\.\d+\.\d+)?$/,
        type: "asset/resource",
        generator: {
          filename: "assets/img/[name][ext]",
        },
      },
      // Pug
      {
        test: /\.pug$/,
        use: [
          {
            loader: Path.resolve(__dirname, "scripts/pug-loader.js"),
            options: {
              pretty: true,
            },
          },
        ],
      },
    ],
  },
  resolve: {
    extensions: [".js", ".scss"],
    modules: ["node_modules"],
    alias: {
      request$: "xhr",
    },
  },
  devServer: {
    static: {
      directory: Path.join(__dirname, "dist"),
    },
    watchFiles: ["src/**/*"],
    compress: true,
    port: 4321,
    // open: {
    //   app: {
    //     name: "firefox",
    //   },
    // },
    open: true,
    liveReload: true,
  },
};
