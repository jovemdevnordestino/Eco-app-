const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const projectRoot = __dirname;

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(projectRoot);

const workletsRoot = path.resolve(projectRoot, "node_modules/react-native-worklets");

config.watchFolders = [projectRoot];
config.resolver.extraNodeModules = {
  ...(config.resolver.extraNodeModules ?? {}),
  "react-native-worklets": workletsRoot,
};

module.exports = config;
