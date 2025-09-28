const baseWebpackConfig = require("./webpack.base.conf");
const merge = require("webpack-merge");
const webpack = require("webpack");
const config = require("../config");
const utils = require("./utils");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const path = require("path");
const TerserPlugin = require("terser-webpack-plugin");
const OptimizeCssnanoPlugin = require("@intervolga/optimize-cssnano-plugin");

const resolve = (dir) => path.join(__dirname, "..", dir);

const webpackConfig = merge(baseWebpackConfig, {
  mode: "production",
  output: {
    path: config.build.assetsRoot,
    filename: utils.assetsPath("js/[name].[chunkhash:8].js"),
    chunkFilename: utils.assetsPath("js/[name].[chunkhash:8].js"),
  },
  module: {
    rules: [
      //css
      {
        test: /\.css$/,
        oneOf: [
          {
            resourceQuery: /module/,
            use: [
              {
                loader: MiniCssExtractPlugin.loader,
                options: {
                  hmr: false,
                },
              },
              {
                loader: "css-loader",
                options: {
                  sourceMap: false,
                  importLoaders: 2,
                },
              },
              {
                loader: "postcss-loader",
                options: {
                  sourceMap: false,
                },
              },
              {
                loader: "sass-loader",
                options: {
                  sourceMap: false,
                },
              },
            ],
          },

          // oneOf vue
          {
            resourceQuery: /\?vue/,
            use: [
              {
                loader: MiniCssExtractPlugin.loader,
                options: {
                  hmr: false,
                },
              },
              {
                loader: "css-loader",
                options: {
                  sourceMap: false,
                  importLoaders: 2,
                },
              },
              {
                loader: "postcss-loader",
                options: {
                  sourceMap: false,
                },
              },
            ],
          },

          // normal
          {
            use: [
              {
                loader: MiniCssExtractPlugin.loader,
                options: {
                  hmr: false,
                },
              },
              {
                loader: "css-loader",
                options: {
                  sourceMap: false,
                  importLoaders: 2,
                },
              },
              {
                loader: "postcss-loader",
                options: {
                  sourceMap: false,
                },
              },
            ],
          },
        ],
      },

      // scss/sass
      {
        test: /\.s[ac]ss$/,
        oneOf: [
          // vue modules
          {
            resourceQuery: /module/,
            use: [
              {
                loader: MiniCssExtractPlugin.loader,
                options: {
                  sourceMap: false,
                  shadowMode: false,
                },
              },
              {
                loader: "css-loader",
                options: {
                  sourceMap: false,
                  importLoaders: 2,
                  modules: {
                    localIdentName: "[local]_[hash:base64:5]",
                  },
                },
              },
              {
                loader: "postcss-loader",
                options: {
                  sourceMap: false,
                },
              },
              {
                loader: "sass-loader",
                options: {
                  sourceMap: false,
                },
              },
            ],
          },

          // vue
          {
            resourceQuery: /\?vue/,
            use: [
              {
                loader: MiniCssExtractPlugin.loader,
                options: {
                  sourceMap: false,
                  shadowMode: false,
                },
              },
              {
                loader: "css-loader",
                options: {
                  sourceMap: false,
                  importLoaders: 2,
                },
              },
              {
                loader: "postcss-loader",
                options: {
                  sourceMap: false,
                },
              },
              {
                loader: "sass-loader",
                options: {
                  sourceMap: false,
                },
              },
            ],
          },

          // normal
          {
            use: [
              {
                loader: MiniCssExtractPlugin.loader,
                options: {
                  hmr: false,
                },
              },
              {
                loader: "css-loader",
                options: {
                  sourceMap: false,
                  importLoaders: 2,
                },
              },
              {
                loader: "postcss-loader",
                options: {
                  sourceMap: false,
                },
              },
              {
                loader: "sass-loader",
                options: {
                  sourceMap: false,
                },
              },
            ],
          },
        ],
      },
    ],
  },
  optimization: {
    splitChunks: {
      chunks: "all",
      cacheGroups: {
        libs: {
          name: "chunk-libs",
          test: /[\\/]node_modules[\\/]/,
          priority: 10,
          chunks: "initial", // 只打包初始时依赖的第三方
        },
        elementUI: {
          name: "chunk-elementUI", // 单独将 elementUI 拆包
          priority: 20, // 权重要大于 libs 和 app 不然会被打包进 libs 或者 app
          test: /[\\/]node_modules[\\/]element-ui[\\/]/,
        },
      },
    },
    runtimeChunk: "single",
    minimizer: [
      // terser
      new TerserPlugin({
        terserOptions: {
          compress: {
            unused: true,
            dead_code: true,
            evaluate: true,
          },
          mangle: {
            safari10: true,
          },
        },
        sourceMap: true,
        cache: true,
        parallel: true,
        extractComments: true,
      }),
    ],
  },
  plugins: [
    new webpack.DefinePlugin({
      "process.env": require("../config/prod.env"),
    }),

    // 提取css
    new MiniCssExtractPlugin({
      filename: utils.assetsPath("css/[name].[contenthash:8].css"),
      chunkFilename: utils.assetsPath("css/[name].[contenthash:8].css"),
    }),

    new HtmlWebpackPlugin({
      filename: config.build.index,
      inject: true,
      favicon: resolve("static/favicon.ico"),
      title: "vue-admin-template",
      minify: {
        removeComments: true,
        collapseWhitespace: true,
        collapseBooleanAttributes: true,
        removeScriptTypeAttributes: true,
      },
      template: "index.html",
    }),

    // css 优化
    new OptimizeCssnanoPlugin({
      sourceMap: false,
      cssnanoOptions: {
        preset: [
          "default",
          {
            mergeLonghand: false,
            cssDeclarationSorter: false,
          },
        ],
      },
    }),

    // copy
    new CopyWebpackPlugin([
      {
        from: path.resolve(__dirname, "../static"),
        to: config.build.assetsSubDirectory,
        toType: "dir",
        ignore: [
          ".DS_Store",
          {
            glob: "index.html",
            metachBase: false,
          },
        ],
      },
    ]),
  ],
});

module.exports = webpackConfig;
