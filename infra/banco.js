import { Pool } from "pg";

const pool = new Pool({
  host: process.env.POSTGRES_HOST,
  port: process.env.POSTGRES_PORT,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  connectionTimeoutMillis: 5000,
  // Em produção, a conexão passa pela internet: exige TLS com o nosso certificado.
  ssl: process.env.POSTGRES_CA ? { ca: process.env.POSTGRES_CA } : false,
});

// Sem isto, a queda de uma conexão ociosa derrubaria o servidor.
pool.on("error", (erro) => {
  console.error("Conexão ociosa com o banco encerrada:", erro);
});

export function consultar(texto, valores) {
  return pool.query(texto, valores);
}
