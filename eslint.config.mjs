import js from "@eslint/js";
import globals from "globals";
import testingLibrary from "eslint-plugin-testing-library";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import unusedImports from "eslint-plugin-unused-imports";
import jsdoc from "eslint-plugin-jsdoc";
import tseslint from "typescript-eslint";

export default [
  // ---------------------------------------------
  // Ignore noise
  // ---------------------------------------------
  {
    ignores: [
      "dist/**",
      "docs/**",
      "node_modules/**",
      "coverage/**",
      "codemods/**",
      "vite.config.js",
      "vitest.config.js",
      "playwright.config.js",
    ],
  },
  {
    files: ["**/*.test.{js,jsx,ts,tsx}"],
    plugins: {
      "testing-library": testingLibrary,
    },
    rules: {
      // Enforce renderWithProviders
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "@testing-library/react",
              importNames: ["render"],
              message: "Use renderWithProviders instead of render in tests.",
            },
          ],
        },
      ],

      // Testing Library discipline
      "testing-library/no-node-access": "error",
      "testing-library/no-container": "error",
      "testing-library/await-async-utils": "error",
      "testing-library/no-debugging-utils": "warn",
    },
  },
  // ---------------------------------------------
  // Base JS (safe, boring, stable)
  // ---------------------------------------------
  js.configs.recommended,
  {
    files: ["src/types/**/*.js"],
    plugins: { jsdoc },
    rules: {
      "jsdoc/valid-types": "error",
      "jsdoc/check-tag-names": "error",
      "jsdoc/require-param-type": "error",
    },
  },

  // ---------------------------------------------
  // React / JSX files
  // ---------------------------------------------
  {
    files: ["src/**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2024,
        ...globals.jest,
        ...globals.vitest,
        ...globals.devtools,
      },
    },
    plugins: {
      react,
      "react-hooks": reactHooks,
      "jsx-a11y": jsxA11y,
      "unused-imports": unusedImports,
    },
    rules: {
      // JSX component usage is covered by React's JSX usage rule below.
      "no-unused-vars": "off",

      // Keep source imports clean without enabling broad unused-variable churn.
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": "off",

      // React correctness
      "react/jsx-key": "error",
      "react/jsx-uses-vars": "error",
      "react/react-in-jsx-scope": "off",

      // Accessibility baseline (explicitly enforced in this repo)
      "jsx-a11y/aria-props": "error",
      "jsx-a11y/aria-proptypes": "error",
      "jsx-a11y/aria-unsupported-elements": "error",
      "jsx-a11y/role-has-required-aria-props": "error",
      "jsx-a11y/role-supports-aria-props": "error",
    },
  },
  // ---------------------------------------------
  // Node / config files (allow require)
  // ---------------------------------------------
  {
    files: [
      "*.config.js",
      "vite.config.js",
      "vitest.config.js",
      "playwright.config.js",
      "scripts/**/*.js",
      "scripts/**/*.mjs",
      "scripts/**/*.cjs",
    ],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.node,
        ...globals.browser,
      },
    },
  },
  // Playwright tests use TypeScript and browser APIs in page callbacks.
  {
    files: ["playwright/**/*.{js,ts}"],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
  },
  {
    files: ["playwright/**/*.ts"],
    languageOptions: { parser: tseslint.parser },
    plugins: { "@typescript-eslint": tseslint.plugin },
    rules: {
      "no-undef": "off",
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "error",
    },
  },
];
