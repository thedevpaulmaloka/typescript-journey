// eslint.config.js
import eslint from "@eslint/js";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import globals from "globals";

export default defineConfig(
  // ESLint's own recommended rules for JavaScript
  eslint.configs.recommended,

  // typescript-eslint's strictest rule sets that use type information
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,

  // Give the type-aware rules access to the project's types
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // Repo convention: `type` for all type definitions, including object shapes
      "@typescript-eslint/consistent-type-definitions": ["error", "type"],
    },
  },

  // JavaScript files (.js, .mjs, .cjs) are outside tsconfig, so skip type-aware rules for them.
  // They run on Node, so declare Node's globals (process, Buffer, and so on).
  {
    files: ["**/*.{js,mjs,cjs}"],
    extends: [tseslint.configs.disableTypeChecked],
    languageOptions: {
      globals: globals.node,
    },
  },
);
