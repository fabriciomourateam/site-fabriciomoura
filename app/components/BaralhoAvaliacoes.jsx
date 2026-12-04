"use client";
import { Children, useCallback, useEffect, useRef, useState } from "react";

// Avaliações em pilha de cartas (efeito de baralho). A cada 2,5 s a carta de cima desliza
// pro lado, gira um pouco e volta pro fundo, mostrando a próxima. Arrastar (mouse ou dedo)
// também embaralha. Só anda com a pilha visível e a aba aberta. Com "reduzir movimento"
// ligado no celular continua passando sozinho, mas troca com um esmaecimento, sem deslizar.
const VISIVEIS = 4; // cartas aparecendo atrás da de cima
const SAIDA_MS = 320; // tempo da carta indo pro lado

export default function BaralhoAvaliacoes({ children, intervalo = 2500 }) {
  const itens = Children.toArray(children);
  const total = itens.length;
  const [ordem, setOrdem] = useState(() => itens.map((_, i) => i));
  const [saindo, setSaindo] = useState(0); // 0 parada, 1 direita, -1 esquerda
  const [arrasto, setArrasto] = useState(null); // deslocamento em px durante o arrasto
  const pilha = useRef(null);
  const ocupado = useRef(false);
  const inicio = useRef(null);
  const ultimaAcao = useRef(0);
  const [suave, setSuave] = useState(false); // "reduzir movimento" ligado
  useEffect(() => { setSuave(matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  const embaralhar = useCallback((lado = 1) => {
    if (ocupado.current || total < 2) return;
    ocupado.current = true;
    setSaindo(lado);
    setTimeout(() => {
      // Sai pro lado e só então vai pro fundo: o z-index cai e ela desliza de volta por baixo.
      setOrdem((o) => [...o.slice(1), o[0]]);
      setSaindo(0);
      setArrasto(null);
      setTimeout(() => { ocupado.current = false; }, 60);
    }, SAIDA_MS);
  }, [total]);

  // Passa sozinho
  useEffect(() => {
    const el = pilha.current;
    if (!el || total < 2) return;
    let visivel = false;
    const io = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(el);
    const timer = setInterval(() => {
      // Toque que não terminou direito (sem pointerup/cancel) não pode travar a pilha
      if (inicio.current && Date.now() - inicio.current.t > 1500) inicio.current = null;
      if (!visivel || document.hidden || inicio.current) return;
      if (Date.now() - ultimaAcao.current < intervalo) return; // respira depois de um arrasto
      embaralhar(1);
    }, intervalo);
    return () => { clearInterval(timer); io.disconnect(); };
  }, [embaralhar, intervalo, total]);

  // Arrastar a carta de cima
  const aoApertar = (e) => {
    if (ocupado.current) return;
    inicio.current = { x: e.clientX, y: e.clientY, id: e.pointerId, horizontal: null, t: Date.now() };
  };
  const aoMover = (e) => {
    const ini = inicio.current;
    if (!ini || ini.id !== e.pointerId) return;
    const dx = e.clientX - ini.x;
    const dy = e.clientY - ini.y;
    if (ini.horizontal === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      ini.horizontal = Math.abs(dx) > Math.abs(dy);
      if (!ini.horizontal) { inicio.current = null; return; } // gesto vertical: deixa a página rolar
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    setArrasto(dx);
  };
  const aoSoltar = (e) => {
    const ini = inicio.current;
    inicio.current = null;
    if (!ini || ini.id !== e.pointerId) return;
    ultimaAcao.current = Date.now();
    const dx = arrasto ?? 0;
    if (Math.abs(dx) > 60) embaralhar(dx > 0 ? 1 : -1);
    else setArrasto(null);
  };

  const aoTeclar = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      ultimaAcao.current = Date.now();
      embaralhar(e.key === "ArrowRight" ? 1 : -1);
    }
  };

  return (
    <div
      className="baralho"
      ref={pilha}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Avaliações dos alunos. Arraste ou use as setas para passar."
      tabIndex={0}
      onKeyDown={aoTeclar}
    >
      {ordem.map((idx, pos) => {
        const topo = pos === 0;
        const lado = pos % 2 === 0 ? 1 : -1;
        const fundo = Math.min(pos, VISIVEIS);
        let transform = `translate(${fundo * 7 * lado}px, ${fundo * 11}px) rotate(${fundo * 1.6 * lado}deg) scale(${1 - fundo * 0.035})`;
        let transition;
        let opacity = pos > VISIVEIS ? 0 : 1;
        if (topo && saindo && suave) {
          opacity = 0; // reduzir movimento: some no lugar, sem deslizar
          transition = `opacity ${SAIDA_MS}ms ease`;
        } else if (topo && saindo) {
          transform = `translate(${saindo * 118}%, -6%) rotate(${saindo * 14}deg)`;
          transition = `transform ${SAIDA_MS}ms cubic-bezier(.4,.1,.6,1)`;
        } else if (topo && arrasto !== null) {
          transform = `translate(${arrasto}px, 0) rotate(${arrasto / 18}deg)`;
          transition = "none";
        }
        return (
          <div
            key={idx}
            className={`baralho__carta${topo ? " baralho__carta--topo" : ""}`}
            style={{
              transform,
              transition,
              zIndex: total - pos,
              opacity,
            }}
            aria-hidden={!topo}
            onPointerDown={topo ? aoApertar : undefined}
            onPointerMove={topo ? aoMover : undefined}
            onPointerUp={topo ? aoSoltar : undefined}
            onPointerCancel={topo ? aoSoltar : undefined}
          >
            {itens[idx]}
          </div>
        );
      })}
    </div>
  );
}
