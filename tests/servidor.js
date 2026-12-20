import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { setTimeout as esperar } from "node:timers/promises";

const TEMPO_LIMITE = 30000;

// Porta livre escolhida pelo sistema, para não conflitar com o npm run dev.
async function buscarPortaLivre() {
  const servidor = createServer().listen(0, "127.0.0.1");
  await once(servidor, "listening");
  const { port } = servidor.address();
  servidor.close();
  await once(servidor, "close");
  return port;
}

async function esperarServidor(processo, url) {
  const limite = Date.now() + TEMPO_LIMITE;

  while (Date.now() < limite) {
    if (processo.exitCode !== null || processo.signalCode !== null) {
      throw new Error("O servidor encerrou antes de ficar pronto.");
    }
    try {
      await fetch(`${url}/icon.svg`, { signal: AbortSignal.timeout(2000) });
      return;
    } catch {
      await esperar(100);
    }
  }
  throw new Error(`O servidor não respondeu em ${TEMPO_LIMITE / 1000}s.`);
}

async function desligar(processo) {
  if (processo.exitCode !== null || processo.signalCode !== null) return;

  const encerrou = once(processo, "exit");
  processo.kill("SIGTERM");
  // Se não encerrar sozinho em 5 segundos, força.
  const forcar = setTimeout(() => processo.kill("SIGKILL"), 5000);
  await encerrou;
  clearTimeout(forcar);
}

// O next start não lê o .env.development: carrega aqui, e o servidor e os testes herdam.
process.loadEnvFile(new URL("../.env.development", import.meta.url));

// Sobe o build de produção antes dos testes e o desliga no fim.
export default async function iniciarServidor(projeto) {
  const porta = await buscarPortaLivre();
  const url = `http://127.0.0.1:${porta}`;
  const next = createRequire(import.meta.url).resolve("next/dist/bin/next");

  const processo = spawn(
    process.execPath,
    [next, "start", "--hostname", "127.0.0.1", "--port", String(porta)],
    { stdio: ["ignore", "ignore", "inherit"] },
  );

  try {
    await esperarServidor(processo, url);
  } catch (erro) {
    await desligar(processo);
    throw erro;
  }

  projeto.provide("url", url);
  return () => desligar(processo);
}
