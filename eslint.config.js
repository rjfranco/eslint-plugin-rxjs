const typescriptEslint = require("@typescript-eslint/eslint-plugin");
const tsParser = require("@typescript-eslint/parser");
const js = require("@eslint/js");

module.exports = [
    js.configs.recommended,
    {
        files: ["**/*.ts"],
        plugins: {
            "@typescript-eslint": typescriptEslint,
        },
        languageOptions: {
            parser: tsParser,
            ecmaVersion: 2019,
            sourceType: "module",
            parserOptions: {
                project: "tsconfig.json",
            },
        },
        rules: {
            ...typescriptEslint.configs.recommended.rules,
            "sort-keys": ["off"],
            "no-useless-escape": "error",
            "@typescript-eslint/no-explicit-any": "off",
            "@typescript-eslint/no-unused-vars": ["error", { "argsIgnorePattern": "^_|^unused" }],
            "@typescript-eslint/no-require-imports": "off",
            "no-warning-comments": "off",
            "@typescript-eslint/prefer-readonly": "error",
            "@typescript-eslint/no-inferrable-types": "error",
            "@typescript-eslint/prefer-as-const": "error",
        },
    },
];