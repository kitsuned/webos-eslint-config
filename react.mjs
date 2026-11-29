import react from '@eslint-react/eslint-plugin';
import hooks from 'eslint-plugin-react-hooks';
import app from './app.cjs';

const config = [
	...app,
	{
		files: ['**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx}'],
		languageOptions: { parserOptions: { ecmaFeatures: { jsx: true }, jsxPragma: null } },
		plugins: { '@eslint-react': react, 'react-hooks': hooks },
		rules: {
			'no-restricted-globals': ['error', 'React'],
			'@eslint-react/no-array-index-key': 'error',
			'@stylistic/jsx-newline': 'error',
			'@stylistic/jsx-curly-brace-presence': ['error', 'never'],
			'react-hooks/rules-of-hooks': 'error',
			'react-hooks/exhaustive-deps': 'warn',
		},
	},
];

export { config as default, config as 'module.exports' };
