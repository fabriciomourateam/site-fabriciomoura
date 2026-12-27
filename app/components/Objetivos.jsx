"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Rich } from "@/lib/rich";

// "Qual é o seu objetivo?": a pessoa escolhe, vê alunos com o mesmo objetivo e arrasta o antes e depois.
// As fotos são os mesmos antes e depois que já estavam nos carrosséis, só recortados (public/img/alunos).
const foto = (id, lado) => `/img/alunos/${id}-${lado}.webp`;
const semMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Objetivos({ d, href }) {
  const [obj, setObj] = useState(0);
  const [caso, setCaso] = useState(0);
  const palco = useRef(null);
  const vista = useRef(false);
  const quadro = useRef(0);

  const grupo = d.grupos[obj];
  const id = grupo.alunos[caso];
  const a = d.alunos[id];

  const linha = useCallback((x) => {
    const el = palco.current;
    if (!el) return;
    const v = Math.max(0, Math.min(100, x));
    el.style.setProperty("--x", `${v}%`);
    el.setAttribute("aria-valuenow", String(Math.round(100 - v)));
  }, []);

  // Passagem sozinha: começa no "antes", revela o "depois" e para um pouco antes do meio
  const revelar = useCallback(() => {
    cancelAnimationFrame(quadro.current);
    if (semMovimento()) { linha(50); return; }
    const t0 = performance.now();
    const suave = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
    const passo = (t) => {
      const s = (t - t0) / 1000;
      if (s < 0.5) linha(100);
      else if (s < 1.9) linha(100 - 92 * suave((s - 0.5) / 1.4));
      else if (s < 2.5) linha(8);
      else if (s < 3.3) linha(8 + 38 * suave((s - 2.5) / 0.8));
      else { linha(46); return; }
      quadro.current = requestAnimationFrame(passo);
    };
    quadro.current = requestAnimationFrame(passo);
  }, [linha]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || vista.current) return;
      vista.current = true;
      revelar();
      io.disconnect();
    }, { threshold: 0.5 });
    io.observe(palco.current);
    return () => { io.disconnect(); cancelAnimationFrame(quadro.current); };
  }, [revelar]);

  // Trocou de aluno: espera as duas fotos chegarem e mostra de novo; deixa o próximo já baixado
  useEffect(() => {
    if (!vista.current) return;
    let vale = true;
    linha(100);
    const baixar = (n) => Promise.all(["antes", "depois"].map((l) => {
      const i = new Image();
      i.src = foto(n, l);
      return i.decode().catch(() => {});
    }));
    baixar(id).then(() => {
      if (!vale) return;
      revelar();
      const prox = d.grupos[obj].alunos[caso + 1];
      if (prox) baixar(prox);
    });
    return () => { vale = false; };
  }, [id, obj, caso, d, linha, revelar]);

  const mover = (e) => {
    const r = palco.current.getBoundingClientRect();
    linha(((e.clientX - r.left) / r.width) * 100);
  };
  const pegar = (e) => {
    cancelAnimationFrame(quadro.current);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    mover(e);
  };
  const tecla = (e) => {
    const p = { ArrowLeft: -5, ArrowRight: 5 }[e.key];
    if (!p) return;
    e.preventDefault();
    cancelAnimationFrame(quadro.current);
    linha(parseFloat(palco.current.style.getPropertyValue("--x") || "50") + p);
  };

  return (
    <section id="resultados" className="obj" aria-label="Resultados por objetivo">
      <div className="obj__topo">
        <h2 className="display"><Rich text={d.titulo} strongClass="display--yellow" /></h2>
        <p>{d.texto}</p>
        <div className="obj__opcoes" role="group" aria-label="Escolha o seu objetivo">
          {d.grupos.map((g, i) => (
            <button key={g.nome} type="button" aria-pressed={i === obj} onClick={() => { setObj(i); setCaso(0); }}>{g.nome}</button>
          ))}
        </div>
      </div>

      <div className="obj__palco" ref={palco} role="slider" tabIndex={0} aria-label="Comparar antes e depois"
        aria-valuemin={0} aria-valuemax={100} aria-valuenow={50} aria-valuetext={`${a.n} ${a.t}`}
        onPointerDown={pegar} onPointerMove={(e) => e.currentTarget.hasPointerCapture?.(e.pointerId) && mover(e)} onKeyDown={tecla}>
        <img src={foto(id, "depois")} alt={`Depois: ${a.n} ${a.t}`} width="480" height="640" loading="lazy" draggable="false" />
        <img className="obj__antes" src={foto(id, "antes")} alt="Antes" width="480" height="640" loading="lazy" draggable="false" />
        <span className="obj__lado obj__lado--antes">Antes</span>
        <span className="obj__lado obj__lado--depois">Depois</span>
        <span className="obj__linha" aria-hidden="true"><i><svg viewBox="0 0 24 24"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg></i></span>
        <div className="obj__placa" key={id}>
          <strong>{a.n}</strong>
          {a.m && <span className="obj__tempo">em {a.m}</span>}
          <p>{a.t}</p>
        </div>
      </div>

      <div className="obj__lado-b">
        <ul className="obj__fila">
          {grupo.alunos.map((n, i) => (
            <li key={n}>
              <button type="button" aria-pressed={i === caso} aria-label={`Ver aluno ${i + 1}: ${d.alunos[n].n} ${d.alunos[n].t}`} onClick={() => setCaso(i)}>
                <img src={foto(n, "mini")} alt="" width="72" height="96" loading="lazy" draggable="false" />
              </button>
            </li>
          ))}
          <li>
            <a className="obj__voce" href={href} data-cta="objetivo-voce" aria-label="O próximo resultado pode ser o seu. Falar no WhatsApp">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>Você
            </a>
          </li>
        </ul>
        <p className="obj__chamada"><Rich text={d.chamada} /></p>
        <a className="btn btn--yellow btn--cta" href={href} data-cta="objetivo">{d.botao}</a>
        <p className="obj__nota">{d.nota}</p>
      </div>
    </section>
  );
}
