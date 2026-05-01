module.exports = {
  extends: ["stylelint-config-standard-scss"],
  rules: {
    "alpha-value-notation": "number",
    "at-rule-empty-line-before": null,
    "color-function-notation": "legacy",
    "color-hex-length": "long",
    "declaration-empty-line-before": null,
    "no-descending-specificity": null,
    "property-no-vendor-prefix": null,
    "rule-empty-line-before": null,
    "selector-class-pattern": null,
    "selector-id-pattern": null,
    "value-keyword-case": null,
    "scss/at-else-closing-brace-newline-after": null,
    "scss/at-else-closing-brace-space-after": null,
    "scss/at-else-empty-line-before": null,
    "scss/at-extend-no-missing-placeholder": null,
    "scss/at-if-closing-brace-newline-after": null,
    "scss/at-if-closing-brace-space-after": null,
    "scss/no-global-function-names": null,
    "scss/operator-no-unspaced": null
  },
  ignoreFiles: ["**/dist/**", "**/src/dist/**", "**/node_modules/**"]
};
