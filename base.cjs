const { defineConfig } = require('eslint/config');
const js = require('@eslint/js');
const stylistic = require('@stylistic/eslint-plugin');
const prettierConfig = require('eslint-config-prettier');
const { createTypeScriptImportResolver } = require('eslint-import-resolver-typescript');
const importPlugin = require('eslint-plugin-import-x');
const prettierPlugin = require('eslint-plugin-prettier');
const sonarjs = require('eslint-plugin-sonarjs');
const globals = require('globals');
const typescript = require('typescript-eslint');
const { files } = require('./typescript.cjs');

const {
	'import-x/resolver': _legacyResolver,
	'import-x/parsers': typescriptParsers,
	...typescriptImportSettings
} = importPlugin.flatConfigs.typescript.settings;

module.exports = defineConfig([
	{ ignores: ['**/.yarn/', '**/node_modules/', '**/dist/'] },
	js.configs.recommended,
	{
		files,
		extends: [typescript.configs.recommendedTypeChecked],
	},
	sonarjs.configs.recommended,
	importPlugin.flatConfigs.recommended,
	{ files, rules: importPlugin.flatConfigs.typescript.rules },
	prettierConfig,
	{
		languageOptions: { globals: globals.node },
		plugins: { prettier: prettierPlugin, '@stylistic': stylistic },
		settings: {
			...typescriptImportSettings,
			'import-x/parsers': {
				[require.resolve('@typescript-eslint/parser')]:
					typescriptParsers['@typescript-eslint/parser'],
			},
			'import-x/resolver-next': [createTypeScriptImportResolver()],
		},
		rules: {
			'prettier/prettier': 'warn',
			'@stylistic/padding-line-between-statements': [
				'error',
				{ blankLine: 'always', prev: '*', next: 'multiline-expression' },
				{ blankLine: 'always', prev: 'multiline-expression', next: '*' },
				{ blankLine: 'always', prev: '*', next: ['return', 'throw'] },
			],
			'@stylistic/lines-between-class-members': [
				'error',
				'always',
				{ exceptAfterSingleLine: true },
			],
			eqeqeq: ['error', 'always', { null: 'ignore' }],
			curly: ['error', 'all'],
			'func-names': ['error', 'as-needed', { generators: 'never' }],
			'max-classes-per-file': ['warn', { max: 2 }],
			'no-void': ['error', { allowAsStatement: true }],
			'no-underscore-dangle': ['error', { allow: ['__DEV__'] }],
			'no-restricted-imports': ['error', { patterns: ['../../../*'] }],
			'no-restricted-exports': ['error', { restrictDefaultExports: { direct: true } }],
			'no-unused-vars': [
				'error',
				{
					argsIgnorePattern: '^_',
					caughtErrorsIgnorePattern: '^_',
					ignoreRestSiblings: true,
				},
			],
			'no-param-reassign': 'error',
			'no-console': 'off',
			'no-plusplus': 'off',
			'no-nested-ternary': 'off',
			'no-restricted-syntax': 'off',
			'no-promise-executor-return': 'off',
			'no-await-in-loop': 'off',
			'default-case': 'off',
			'import-x/no-cycle': 'error',
			'import-x/prefer-default-export': 'off',
			'import-x/no-extraneous-dependencies': 'off',
			'import-x/consistent-type-specifier-style': ['error', 'prefer-top-level'],
			'import-x/order': [
				'error',
				{
					alphabetize: { order: 'asc' },
					'newlines-between': 'always',
					groups: ['builtin', 'external', 'internal', 'parent', 'sibling'],
					pathGroupsExcludedImportTypes: ['builtin'],
					pathGroups: [
						{ pattern: 'webpack{,-dev-server}', group: 'external', position: 'before' },
						{ pattern: 'react{,-dom/*}', group: 'external', position: 'before' },
						{ pattern: 'mobx{,-react-lite}', group: 'external', position: 'before' },
						{ pattern: 'framer-motion', group: 'external', position: 'before' },
						{ pattern: '@**', group: 'external', position: 'before' },
						{ pattern: '@kitsuned/**', group: 'external', position: 'after' },
						{ pattern: 'shared/**', group: 'internal', position: 'before' },
						{ pattern: 'assets/**', group: 'sibling', position: 'after' },
					],
				},
			],
			'class-methods-use-this': 'off',
		},
	},
	{
		files,
		rules: {
			'@typescript-eslint/no-floating-promises': ['error', { ignoreVoid: true }],
			'no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': [
				'error',
				{
					argsIgnorePattern: '^_',
					caughtErrorsIgnorePattern: '^_',
					ignoreRestSiblings: true,
				},
			],
			'@typescript-eslint/consistent-type-imports': [
				'error',
				{ prefer: 'type-imports', fixStyle: 'inline-type-imports' },
			],
		},
	},
	{
		files: ['**/*.config.{js,mjs,cjs,ts,mts,cts}', '**/webpack.*.ts'],
		rules: { 'no-restricted-exports': 'off' },
	},
	{
		files: ['**/*.d.ts'],
		rules: { '@typescript-eslint/no-unused-vars': 'off', 'no-restricted-exports': 'off' },
	},
]);
