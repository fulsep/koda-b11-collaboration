import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { 
    files: ["**/*.{js,mjs,cjs}"], 
    plugins: { js }, 
    extends: ["js/recommended"], 
    languageOptions: { globals: globals.node }, 
    rules: {
      // Aturan dasar anti-bug
      eqeqeq: ['error', 'always'],
      'no-var': 'error',
      'prefer-const': 'error',
      curly: ['error', 'all'],
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],

      // Aturan penyeragaman gaya tim
      camelcase: ['error', { properties: 'never' }],
      'prefer-arrow-callback': 'error',
      'prefer-template': 'error',
      'object-shorthand': ['error', 'always'],
      'no-shadow': 'error',
    } },
]);
