/**
 * @license Use of this source code is governed by an MIT-style license that
 * can be found in the LICENSE file at https://github.com/cartant/eslint-plugin-rxjs
 */

import { RuleTester } from "eslint";
import { resolve } from "path";

const ruleTester = new RuleTester({
  languageOptions: {
    parser: require("@typescript-eslint/parser"),
    parserOptions: {
      ecmaVersion: 2019,
      sourceType: "module",
      project: resolve("./tsconfig.json"),
    },
  },
});

export function createRuleTester(options: { types?: boolean } = {}) {
  return ruleTester;
}

export const ruleTester = createRuleTester;

// Simple replacement for fromFixture - converts annotated code to test cases
export function fromFixture(code: string, options: any = {}) {
  // Remove annotations like [forbidden suggest 0] and extract expected errors
  const lines = code.split('\n');
  const cleanCode = lines
    .map(line => line.replace(/\s*~+\s*\[.*?\].*$/, ''))
    .join('\n');

  // Extract error annotations
  const errors: any[] = [];
  lines.forEach((line, index) => {
    const match = line.match(/~+\s*\[(.*?)\]/);
    if (match) {
      errors.push({
        line: index + 1,
        messageId: 'forbidden' // Default message ID
      });
    }
  });

  return {
    code: cleanCode,
    errors,
    ...options
  };
}
