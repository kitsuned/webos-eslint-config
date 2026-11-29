const utils = require('./utils.cjs');

module.exports = [
	...utils,
	{ settings: { 'import-x/core-modules': ['palmbus'] } },
	{
		files: ['src/index.ts'],
		rules: { 'require-yield': 'off', 'sonarjs/generator-without-yield': 'off' },
	},
];
