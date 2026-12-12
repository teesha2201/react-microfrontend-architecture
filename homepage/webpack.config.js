const {ModuleFederationPlugin } = require("webpack").container;
const fs = require("fs");
const path = require("path");
const { env } = require("process");
const webpackConfigPath = "react-scripts/config/webpack.config";
const webpackConfig = require(webpackConfigPath);
const override = (config) =>{
    const mfConfigPath = path.resolve(__dirname, "moduleFederation.config.js");
    if (fs.existsSync(mfConfigPath)){
        const mfconfig = require(mfConfigPath);
        config.plugins.push(new ModuleFederationPlugin(mfconfig));
        config.output.publicPath = "auto";
    }
    config.devtool = "source-map";
    return config;
};
require.cache[require.resolve(webpackConfigPath)].exports = (env) =>
    override(webpackConfig(env));

module.exports = require(webpackConfigPath)