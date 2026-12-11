const tsParser = require('@typescript-eslint/parser');
const n8nNodesBase = require('eslint-plugin-n8n-nodes-base');

// eslint-plugin-n8n-nodes-base only ships eslintrc-style configs, so take their rule sets.
const { community, credentials, nodes } = n8nNodesBase.configs;

/** @type {import('eslint').Linter.Config[]} */
module.exports = [
  {
    ignores: ['**/*.js', '**/node_modules/**', '**/dist/**'],
  },
  {
    files: ['**/*.ts', 'package.json'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: ['./tsconfig.json'],
        sourceType: 'module',
        extraFileExtensions: ['.json'],
      },
    },
    plugins: {
      'n8n-nodes-base': n8nNodesBase,
    },
  },
  {
    files: ['package.json'],
    rules: {
      ...community.rules,
      'n8n-nodes-base/community-package-json-name-still-default': 'off',
    },
  },
  {
    files: ['credentials/**/*.ts'],
    rules: {
      ...credentials.rules,
      'n8n-nodes-base/cred-class-field-documentation-url-missing': 'off',
      'n8n-nodes-base/cred-class-field-documentation-url-miscased': 'off',
    },
  },
  {
    files: ['nodes/**/*.ts'],
    rules: {
      ...nodes.rules,
      'n8n-nodes-base/node-execute-block-missing-continue-on-fail': 'off',
      'n8n-nodes-base/node-resource-description-filename-against-convention': 'off',
      'n8n-nodes-base/node-param-fixed-collection-type-unsorted-items': 'off',
    },
  },
];
