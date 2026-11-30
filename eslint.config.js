const js = require('@eslint/js');
const typescript = require('@typescript-eslint/eslint-plugin');
const parser = require('@typescript-eslint/parser');
const prettier = require('eslint-config-prettier');

module.exports = [
	{ ignores: ['dist/**', '.vscode-test/**'] },
	{
		files: ['**/*.ts'],
		languageOptions: { parser },
		linterOptions: { reportUnusedDisableDirectives: 'off' },
		plugins: { '@typescript-eslint': typescript },
		rules: {
			...js.configs.recommended.rules,
			...typescript.configs['eslint-recommended'].overrides[0].rules,
			...typescript.configs.recommended.rules,
			...prettier.rules,
			// Keep the pre-migration rule coverage for TypeScript files.
			'no-class-assign': 'error',
			'no-constant-binary-expression': 'off',
			'no-constant-condition': ['error', { checkLoops: 'all' }],
			'no-empty-static-block': 'off',
			'no-inner-declarations': ['error', 'functions', { blockScopedFunctions: 'disallow' }],
			'no-loss-of-precision': 'off',
			'no-shadow-restricted-names': ['error', { reportGlobalThis: false }],
			'no-unassigned-vars': 'off',
			'no-unused-private-class-members': 'off',
			'no-useless-assignment': 'off',
			'no-with': 'error',
			'preserve-caught-error': 'off',
			'@typescript-eslint/no-empty-object-type': ['error', { allowInterfaces: 'always' }],
			'@typescript-eslint/no-loss-of-precision': 'error',
			'@typescript-eslint/no-require-imports': 'off',
			'@typescript-eslint/no-unused-expressions': 'off',
			'@typescript-eslint/no-unused-vars': ['error', { caughtErrors: 'none' }],
			'@typescript-eslint/no-var-requires': 'error',
			'@typescript-eslint/prefer-namespace-keyword': 'off',
		},
	},
];
