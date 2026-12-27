"use client";
import { useEffect, useRef, useState } from "react";
import { Check } from "./Posters";

// "Veja tudo que estará incluso": cartões de arrastar pro lado. O primeiro é o filme do aplicativo,
// os outros são telas reais, cada uma com os itens inclusos daquela parte.
export default function Incluso({ d, filme }) {
  const trilho = useRef(null);
  const [vez, setVez] = useState(0);
  const total = d.capitulos.length + (filme?.src ? 1 : 0);

  const passo = () => {
    const [a, b] = trilho.current.children;
    return b.offsetLeft - a.offsetLeft;
  };
  const rolou = () => {
    const el = trilho.current;
    const fim = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
    setVez(fim ? total - 1 : Math.round(el.scrollLeft / passo()));
  };
  const ir = (dir) => trilho.current.scrollBy({ left: dir * passo(), behavior: "smooth" });

  return (
    <div className="incl" role="region" aria-roledescription="carrossel" aria-label="O que está incluso">
      <ul className="incl__trilho" ref={trilho} onScroll={rolou} tabIndex={0}>
        {filme?.src && (
          <li className="incl__cartao">
            <Filme d={filme} />
            <h3>{filme.nome}</h3>
            <ul className="incl__lista">
              {filme.itens.map((t) => <li key={t}><Check /><span>{t}</span></li>)}
            </ul>
          </li>
        )}
        {d.capitulos.map((c) => (
          <li className="incl__cartao" key={c.nome}>
            <div className="incl__palco">
              <span className="incl__cel">
                <img src={`/img/app/${c.tela}.webp`} alt={`Tela do aplicativo: ${c.nome}`} width="585" height="1266" loading="lazy" draggable="false" />
              </span>
            </div>
            <h3>{c.nome}</h3>
            <p>{c.texto}</p>
            <ul className="incl__lista">
              {c.itens.map((i) => <li key={i}><Check /><span>{d.itens[i]}</span></li>)}
            </ul>
          </li>
        ))}
      </ul>
      <div className="incl__pe">
        <button type="button" onClick={() => ir(-1)} disabled={vez === 0} aria-label="Anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
        <span className="incl__pontos" aria-hidden="true">{Array.from({ length: total }, (_, i) => <i key={i} className={i === vez ? "on" : ""} />)}</span>
        <button type="button" onClick={() => ir(1)} disabled={vez === total - 1} aria-label="Próximo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
      </div>
      {d.nota && <p className="incl__nota">{d.nota}</p>}
    </div>
  );
}

// Filme do aplicativo. Não pesa na abertura da página: só é baixado quando a pessoa chega perto,
// toca sem som enquanto está na tela e para quando sai dela.
function Filme({ d }) {
  const ref = useRef(null);
  const [mudo, setMudo] = useState(true);
  const [tocando, setTocando] = useState(false);

  useEffect(() => {
    const v = ref.current;
    const manual = navigator.connection?.saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const perto = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      v.poster = d.capa;
      if (!manual) v.src = d.src;
      perto.disconnect();
    }, { rootMargin: "500px 0px" });
    const naTela = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause();
      else if (!manual) v.play().catch(() => {});
    }, { threshold: 0.35 });
    perto.observe(v);
    naTela.observe(v);
    return () => { perto.disconnect(); naTela.disconnect(); };
  }, [d]);

  const tocar = () => {
    const v = ref.current;
    if (!v.getAttribute("src")) v.src = d.src;
    if (v.paused) { v.muted = false; setMudo(false); v.play().catch(() => {}); return; }
    v.muted = !v.muted;
    if (!v.muted) v.currentTime = 0;
    setMudo(v.muted);
  };

  return (
    <div className="incl__palco incl__palco--filme">
      <video ref={ref} muted loop playsInline preload="none" width="576" height="1024"
        onPlay={() => setTocando(true)} onPause={() => setTocando(false)} aria-label="Demonstração do aplicativo do aluno" />
      <button type="button" className="incl__som" onClick={tocar}>{!tocando ? "Assistir" : mudo ? "Ativar o som" : "Tirar o som"}</button>
    </div>
  );
}
