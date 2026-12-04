import { useLayoutEffect } from "react";
import { Entrada } from "./Entrada.jsx";
import { Servicos } from "./Servicos.jsx";
import { Clientes } from "./Arquivo.jsx";
import { direcaoAtual, principal } from "./direcoes.js";
import "./clientes-estudos.css";
import "./editorial-inicio.css";
export default function InicioAnterior({ openBrief, motion }) {
  const direcao = direcaoAtual || principal;
  useLayoutEffect(() => {
    const id = location.hash.slice(1);
    if (["inicio", "clientes", "solucoes", "demo-capa"].includes(id)) {
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    }
  }, []);
  return (
    <>
      <Entrada openBrief={openBrief} motion={motion} />
      <Clientes direcao={direcao} />
      <Servicos openBrief={openBrief} motion={motion} direcao={direcao} />
    </>
  );
}
