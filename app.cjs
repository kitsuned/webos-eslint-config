const globals = require('globals');
const utils = require('./utils.cjs');

module.exports = [...utils, { languageOptions: { globals: globals.browser } }];
