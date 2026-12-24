import { expect, inject, test, vi } from "vitest";

const url = inject("url");

// Erro proposital 1: variável não usada.
const variavelNaoUsada = "ninguém me usa";

// Erro proposital 2: mock.
test("um teste com mock", () => {
  const funcaoFalsa = vi.fn();
  funcaoFalsa();
  expect(funcaoFalsa).toHaveBeenCalled();
});

// Erro proposital 3: o expect nunca é executado, porque a home não retorna 500.
test("um teste com um expect que nunca roda", async () => {
  const resposta = await fetch(url);

  if (resposta.status === 500) {
    expect(resposta.status).toBe(500);
  }
});
