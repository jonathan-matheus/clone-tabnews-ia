import { connection } from "next/server";
import { Suspense } from "react";
import Confete from "./confete";

const API_CONTEUDOS =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&page=1&per_page=1";

async function buscarTotalDeConteudos() {
  try {
    // A API informa o total no cabeçalho de paginação, então o corpo é dispensável.
    const resposta = await fetch(API_CONTEUDOS, {
      method: "HEAD",
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return total > 0 ? total : null;
  } catch {
    return null;
  }
}

// Todos os estados têm o mesmo formato para a página não saltar quando o total chega.
function Total({ numero, legenda }) {
  return (
    <p>
      <strong>{numero}</strong>
      {legenda}
    </p>
  );
}

async function TotalDeConteudos() {
  const total = await buscarTotalDeConteudos();

  if (total === null) {
    return <Total numero="–" legenda="Não foi possível carregar o total" />;
  }

  return (
    <Total
      numero={total.toLocaleString("pt-BR")}
      legenda="conteúdos publicados no TabNews"
    />
  );
}

// Erro proposital para testar o CI: só acontece ao acessar a página, não no build.
async function quebrarDeProposito() {
  await connection();
  throw new Error("Home quebrada de propósito");
}

export default async function Home() {
  await quebrarDeProposito();

  return (
    <main>
      <Confete />
      <h1>
        Estamos nesse exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </h1>
      <Suspense
        fallback={
          <Total numero="…" legenda="conteúdos publicados no TabNews" />
        }
      >
        <TotalDeConteudos />
      </Suspense>
      <a href="https://www.tabnews.com.br">Visite o site oficial do TabNews</a>
    </main>
  );
}
