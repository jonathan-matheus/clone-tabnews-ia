import { consultar } from "../../../../infra/banco.js";

// Consulta o banco a cada requisição, e nunca durante o build.
export const dynamic = "force-dynamic";

const cabecalhos = { "Cache-Control": "no-store" };

export async function GET() {
  try {
    const { rows } = await consultar(`
      SELECT
        current_setting('server_version') AS version,
        current_setting('max_connections')::int AS max_connections,
        (
          SELECT count(*)::int
          FROM pg_stat_activity
          WHERE datname = current_database()
        ) AS opened_connections
    `);

    return Response.json(
      {
        updated_at: new Date().toISOString(),
        dependencies: { database: rows[0] },
      },
      { headers: cabecalhos },
    );
  } catch (erro) {
    console.error("Falha ao consultar o status do banco:", erro);
    return Response.json(
      { error: "O banco de dados está indisponível." },
      { status: 503, headers: cabecalhos },
    );
  }
}
