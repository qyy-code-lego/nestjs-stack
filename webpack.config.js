const { resolve } = require('node:path');
const nodeExternals = require('webpack-node-externals');
const { RunScriptWebpackPlugin } = require('run-script-webpack-plugin');

// tsconfig 未设置 baseUrl（TS 6 已弃用），nest 内置的 tsconfig-paths 插件不会生效，
// 这里按 tsconfig.json 的 paths 显式声明别名；新增 lib 时需同步。
const libAliases = Object.fromEntries(
  ['common', 'core', 'entities', 'web'].map((lib) => [
    `@qyy-code-lego/nestjs/${lib}`,
    resolve(__dirname, 'libs', lib, 'src'),
  ]),
);

module.exports = function (options, webpack) {
  const webpack编译运行 = process.env.WEBPACK_RUN === 'true';
  // 打包后不需要运行，如果需要的话
  const runScript = new RunScriptWebpackPlugin({
    name: options.output.filename,
    autoRestart: false,
  });
  const pluginsAdd = [];
  if (webpack编译运行) {
    pluginsAdd.push(runScript);
  }

  return {
    ...options,
    devtool: 'source-map',
    entry: ['webpack/hot/poll?100', options.entry],
    resolve: {
      ...options.resolve,
      alias: { ...options.resolve?.alias, ...libAliases },
    },
    externals: [
      nodeExternals({
        allowlist: ['webpack/hot/poll?100'],
      }),
    ],
    plugins: [
      ...options.plugins,
      new webpack.HotModuleReplacementPlugin(),
      new webpack.WatchIgnorePlugin({
        paths: [/\.js$/, /\.d\.ts$/],
      }),
      ...pluginsAdd,
    ],
  };
};
