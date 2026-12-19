// Erro proposital para testar o workflow: hook chamado dentro de uma condição.
import { useState } from "react";

export default function TesteEslint({ ativo }) {
  if (ativo) useState(0);
  return null;
}
