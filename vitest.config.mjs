import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: "./tests/servidor.js",
    // A home espera até 5 segundos pela API do TabNews.
    testTimeout: 15000,
    // Falha o teste que termina sem executar nenhum expect.
    expect: { requireAssertions: true },
  },
});
