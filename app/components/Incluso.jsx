"use client";
import { useEffect, useRef, useState } from "react";
import { Check } from "./Posters";

// "Veja tudo que estará incluso": um celular com as telas reais do aplicativo que avança sozinho, como stories.
// Os 12 itens ficam sempre à vista; os do capítulo da vez acendem. Tocar numa aba, num item ou no celular também troca.
export default function Incluso({ d }) {
  const raiz = useRef(null);
  const [cap, setCap] = useState(0);
  const [auto, setAuto] = useState(true);
  const [perto, setPerto] = useState(false);
  const [visivel, setVisivel] = useState(false);
  const total = d.capitulos.length;
  const atual = d.capitulos[cap];

  useEffect(() => {
    const p = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPerto(true); p.disconnect(); } }, { rootMargin: "500px 0px" });
    const v = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.3 });
    p.observe(raiz.current);
    v.observe(raiz.current);
    return () => { p.disconnect(); v.disconnect(); };
  }, []);

  const ir = (i) => { setAuto(false); setCap(i); };
  const doItem = (i) => d.capitulos.findIndex((c) => c.itens.includes(i));

  return (
    <div className={`incl${visivel ? "" : " fora"}`} ref={raiz}>
      <div className="incl__abas" role="group" aria-label="Partes do acompanhamento">
        {d.capitulos.map((c, i) => (
          <button key={c.nome} type="button" aria-pressed={i === cap} onClick={() => ir(i)}>
            {c.nome}
            <span className="incl__barra" aria-hidden="true">
              <i className={i < cap || (i === cap && !auto) ? "cheia" : i === cap ? "anda" : ""}
                onAnimationEnd={() => setCap((cap + 1) % total)} />
            </span>
          </button>
        ))}
      </div>

      <button type="button" className="incl__palco" onClick={() => ir((cap + 1) % total)} aria-label={`Tela de ${atual.nome}. Ver a próxima`}>
        <span className="incl__cel">
          <span className="incl__tela">
            {perto && d.capitulos.map((c, i) => c.telas.map((t, k) => (
              <img key={t} src={`/img/app/${t}.webp`} alt="" width="585" height="1266" draggable="false"
                className={i !== cap ? "" : k ? "on2" : "on"} />
            )))}
          </span>
        </span>
        {visivel && atual.baloes.map((b, k) => <span key={b} className={`incl__balao incl__balao--${k ? "b" : "a"}`}>{b}</span>)}
      </button>

      <ul className="incl__lista">
        {d.itens.map((t, i) => (
          <li key={t} className={atual.itens.includes(i) ? "on" : ""}>
            <button type="button" onClick={() => ir(Math.max(0, doItem(i)))}><Check /><span>{t}</span></button>
          </li>
        ))}
      </ul>
      {d.nota && <p className="incl__nota">{d.nota}</p>}
    </div>
  );
}
