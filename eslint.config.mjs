import { createRequire } from "node:module";
import { fixupPluginRules } from "@eslint/compat";
import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";

const require = createRequire(import.meta.url);
const emotion = require("@emotion/eslint-plugin");
const compatibleReact = fixupPluginRules(react);
const files = ["**/*.{js,jsx}"];

export default [
  {
    ignores: [".cache/**", "public/**"],
  },
  {
    files,
    languageOptions: {
      ecmaVersion: 2018,
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        ...globals.browser,
        Atomics: "readonly",
        SharedArrayBuffer: "readonly",
      },
    },
  },
  {
    ...js.configs.recommended,
    files,
  },
  {
    ...react.configs.flat.recommended,
    files,
    plugins: {
      react: compatibleReact,
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },
  {
    files,
    plugins: {
      "@emotion": fixupPluginRules(emotion),
    },
    rules: {
      ...react.configs.flat["jsx-runtime"].rules,
      "@emotion/pkg-renaming": "error",
      "react/no-unknown-property": ["error", { ignore: ["css"] }],
    },
  },
];
