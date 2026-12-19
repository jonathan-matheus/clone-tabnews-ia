"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function Confete() {
  // Só existe no navegador: o tamanho da janela não é conhecido no servidor.
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    if (terminou) return;

    const medir = () =>
      setTamanho({ width: window.innerWidth, height: window.innerHeight });

    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [terminou]);

  if (!tamanho || terminou) return null;

  return (
    <Confetti
      {...tamanho}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setTerminou(true)}
      style={{ position: "fixed", pointerEvents: "none" }}
    />
  );
}
