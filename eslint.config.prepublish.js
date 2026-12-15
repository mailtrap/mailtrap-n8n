const config = require('./eslint.config.js');

/** @type {import('eslint').Linter.Config[]} */
module.exports = [
  ...config,
  {
    files: ['package.json'],
    rules: {
      'n8n-nodes-base/community-package-json-name-still-default': 'error',
    },
  },
];
