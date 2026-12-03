const eslint = require('@eslint/js');
const angular = require('angular-eslint');
const tseslint = require('typescript-eslint');

const asWarnings = config => ({
  ...config,
  rules: Object.fromEntries(
    Object.entries(config.rules ?? {}).map(([rule, setting]) => [
      rule,
      Array.isArray(setting) ? ['warn', ...setting.slice(1)] : ['warn'],
    ]),
  ),
});

module.exports = tseslint.config(
  {
    files: ['**/*.ts'],
    extends: [
      asWarnings(eslint.configs.recommended),
      ...tseslint.configs.recommended.map(asWarnings),
      ...angular.configs.tsRecommended.map(asWarnings),
    ],
    processor: angular.processInlineTemplates,
  },
  {
    files: ['**/*.html'],
    extends: [
      ...angular.configs.templateRecommended.map(asWarnings),
      ...angular.configs.templateAccessibility.map(asWarnings),
    ],
  },
);
