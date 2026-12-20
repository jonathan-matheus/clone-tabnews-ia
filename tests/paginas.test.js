import { expect, inject, test } from "vitest";

const url = inject("url");

// Tira os scripts, que repetem o conteúdo da página, para olhar só o HTML exibido.
function removerScripts(html) {
  return html.replace(/<script\b[^>]*>.*?<\/script>/gs, "");
}

test('a home retorna 200 e mostra "reconstruindo o TabNews"', async () => {
  const resposta = await fetch(url);

  expect(resposta.status).toBe(200);
  expect(removerScripts(await resposta.text())).toContain(
    "reconstruindo o TabNews",
  );
});

test("um endereço que não existe retorna 404", async () => {
  const resposta = await fetch(`${url}/endereco-que-nao-existe`);

  expect(resposta.status).toBe(404);
});
