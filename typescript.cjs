exports.files = ['**/*.{ts,tsx,cts,mts}'];

exports.project = {
	files: exports.files,
	languageOptions: {
		ecmaVersion: 2020,
		parserOptions: { project: './tsconfig.json' },
	},
};
