import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

const eslintConfig = defineConfig([
  // Regras recomendadas do ESLint para JavaScript.
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**/*.test.js"],
    plugins: { vitest },
    extends: ["vitest/recommended"],
    rules: {
      // Os testes são E2E, sem mocks (regra do AGENTS.md).
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          fn: "Os testes são E2E, sem mocks.",
          spyOn: "Os testes são E2E, sem mocks.",
          mock: "Os testes são E2E, sem mocks.",
          doMock: "Os testes são E2E, sem mocks.",
          hoisted: "Os testes são E2E, sem mocks.",
          mockObject: "Os testes são E2E, sem mocks.",
          stubGlobal: "Os testes são E2E, sem mocks.",
          stubEnv: "Os testes são E2E, sem mocks.",
        },
      ],
    },
  },
  // Desliga as regras de formatação que conflitam com o Prettier.
  prettier,
  // Substitui os ignores padrão do eslint-config-next.
  globalIgnores([
    // Ignores padrão do eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
