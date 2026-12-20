import { Client } from "pg";
import { afterAll, beforeAll, expect, inject, test } from "vitest";

const url = `${inject("url")}/api/v1/status`;

// Conexão própria do teste, para comparar a resposta com o banco de verdade.
const banco = new Client({
  host: process.env.POSTGRES_HOST,
  port: process.env.POSTGRES_PORT,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
});

beforeAll(() => banco.connect());
afterAll(() => banco.end());

test("GET /api/v1/status retorna a data e hora atual", async () => {
  const antes = Date.now();
  const resposta = await fetch(url);
  const depois = Date.now();

  expect(resposta.status).toBe(200);
  expect(resposta.headers.get("cache-control")).toBe("no-store");

  const { updated_at } = await resposta.json();
  const data = new Date(updated_at);
  expect(data.toISOString()).toBe(updated_at);
  expect(data.getTime()).toBeGreaterThanOrEqual(antes);
  expect(data.getTime()).toBeLessThanOrEqual(depois);
});

test("GET /api/v1/status retorna a versão e as conexões do banco", async () => {
  const versao = await banco.query("SHOW server_version");
  const maximo = await banco.query("SHOW max_connections");

  const resposta = await fetch(url);
  const { database } = (await resposta.json()).dependencies;

  expect(database.version).toBe(versao.rows[0].server_version);
  expect(database.max_connections).toBe(Number(maximo.rows[0].max_connections));
  // No mínimo, a conexão do servidor e a deste teste.
  expect(database.opened_connections).toBeGreaterThanOrEqual(2);
  expect(database.opened_connections).toBeLessThanOrEqual(
    database.max_connections,
  );
});

test("GET /api/v1/status responde sem verificar nada", async () => {
  await fetch(url);
});
