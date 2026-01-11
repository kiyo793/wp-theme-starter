/** @type {import('stylelint').Config} */
export default {
  extends: [
    'stylelint-config-standard-scss',
    'stylelint-config-recess-order',
    'stylelint-config-html',
  ],
  rules: {
    'block-no-empty': [true, { severity: 'warning' }],
    'custom-property-pattern': '^-?-?(_?[a-z][a-z0-9]*)(-[a-z0-9]+)*$',
    'selector-class-pattern': null,
    'scss/operator-no-newline-after': null,
  },
};
