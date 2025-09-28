const path = require("path");
const VueLoaderPlugin = require("vue-loader/lib/plugin");
const utils = require("./utils");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const FriendlyErrorsWebpackPlugin = require("@soda/friendly-errors-webpack-plugin");
const CaseSensitivePathsPlugin = require("case-sensitive-paths-webpack-plugin");
const HashedModuleIdsPlugin = require("webpack/lib/HashedModuleIdsPlugin");
const NamedChunksPlugin = require("webpack/lib/NamedChunksPlugin");
const { transformer, formatter } = require("./resolveLoaderError");

const devWebpackConfig = {
  context: path.resolve(__dirname, "../"),
  entry: {
    app: ["./src/main.js"],
  },
  module: {
    noParse: /^(vue|vue-router|vuex|vuex-router-sync)$/,
    rules: [
      // mjs
      {
        test: /\.mjs$/,
        include: /node_modules/,
        type: "javascript/auto",
      },

      // vue
      {
        test: /\.vue$/,
        use: [
          {
            loader: "cache-loader",
          },
          {
            loader: require.resolve("vue-loader"),
            options: {
              compilerOptions: {
                whitespace: "condense",
              },
            },
          },
        ],
      },

      // png/jpg images
      {
        test: /\.(png|jpe?g|gif|webp)(\?.*)?$/,
        use: [
          {
            loader: "url-loader",
            options: {
              limit: 10000,
              name: utils.assetsPath("img/[name].[hash:7].[ext]"),
            },
          },
        ],
      },

      // svg
      {
        test: /\.(svg)(\?.*)?$/,
        use: [
          {
            loader: "file-loader",
            options: {
              name: utils.assetsPath("img/[name].[hash:8].[ext]"),
            },
          },
        ],
      },

      // mp3/mp4 media
      {
        test: /\.(mp4|webm|ogg|mp3|wav|flac|aac)(\?.*)?$/,
        use: [
          {
            loader: "url-loader",
            options: {
              limit: 4096,
              fallback: {
                loader: "file-loader",
                options: {
                  name: utils.assetsPath("media/[name].[hash:8].[ext]"),
                },
              },
            },
          },
        ],
      },

      // fonts
      {
        test: /\.(woff2?|eot|ttf|otf)(\?.*)?$/i,
        use: [
          {
            loader: "url-loader",
            options: {
              limit: 4096,
              fallback: {
                loader: "file-loader",
                options: {
                  name: utils.assetsPath("fonts/[name].[hash:8].[ext]"),
                },
              },
            },
          },
        ],
      },

      //css
      {
        test: /\.css$/,
        oneOf: [
          {
            resourceQuery: /module/,
            use: [
              {
                loader: "vue-style-loader",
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
                loader: "vue-style-loader",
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
                loader: "vue-style-loader",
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
        test: /\.scss$/,
        oneOf: [
          // vue modules
          {
            resourceQuery: /module/,
            use: [
              {
                loader: "vue-style-loader",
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
                loader: "vue-style-loader",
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
                loader: "vue-style-loader",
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

      // js/jsx
      {
        test: /\.m?jsx?$/,
        exclude: /node_modules/,
        use: [
          {
            loader: "babel-loader",
          },
        ],
      },
    ],
  },
  resolve: {
    extensions: [".mjs", ".js", ".jsx", ".vue", ".json", ".wasm"],
    alias: {
      "@": path.resolve(__dirname, "../src"),
      vue$: "vue/dist/vue.esm.js",
    },
  },
  plugins: [
    new VueLoaderPlugin(),
    new FriendlyErrorsWebpackPlugin({
      additionalTransformers: [transformer],
      additionalFormatters: [formatter],
    }),

    // 路径大小写
    new CaseSensitivePathsPlugin(),

    new HashedModuleIdsPlugin({
      hashDigest: "hex",
    }),

    new NamedChunksPlugin(),
  ],
};

module.exports = devWebpackConfig;
