"use client";
import { useEffect, useRef, useState } from "react";
import { Rich } from "@/lib/rich";

// Filme do aplicativo. Não pesa na abertura da página: o vídeo só é baixado quando a pessoa chega perto,
// toca sem som enquanto está na tela e para quando sai dela.
export default function AppFilme({ d }) {
  const ref = useRef(null);
  const [mudo, setMudo] = useState(true);
  const [tocando, setTocando] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const pc = window.matchMedia("(min-width: 768px)").matches;
    const fonte = pc ? d.pc : d.celular;
    const manual = navigator.connection?.saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (manual) {
      v.poster = fonte.capa;
      v.dataset.src = fonte.src;
      return;
    }
    const perto = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      v.poster = fonte.capa;
      v.src = fonte.src;
      perto.disconnect();
    }, { rootMargin: "500px 0px" });
    const naTela = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    perto.observe(v);
    naTela.observe(v);
    return () => { perto.disconnect(); naTela.disconnect(); };
  }, [d]);

  const tocar = () => {
    const v = ref.current;
    if (!v.src) v.src = v.dataset.src || d.celular.src;
    if (v.paused) { v.muted = false; setMudo(false); v.play().catch(() => {}); return; }
    v.muted = !v.muted;
    if (!v.muted) v.currentTime = 0;
    setMudo(v.muted);
  };

  if (!d?.titulo) return null;
  return (
    <div className="filme">
      <div className="filme__texto">
        <h2 className="display"><Rich text={d.titulo} strongClass="display--yellow" /></h2>
        <p>{d.texto}</p>
        {d.itens.length > 0 && <ul>{d.itens.map((t) => <li key={t}>{t}</li>)}</ul>}
      </div>
      <div className="filme__quadro">
        <video ref={ref} muted loop playsInline preload="none"
          onPlay={() => setTocando(true)} onPause={() => setTocando(false)} aria-label="Demonstração do aplicativo do aluno" />
        <button type="button" className="filme__som" onClick={tocar}>
          {!tocando ? "Assistir" : mudo ? "Ativar o som" : "Tirar o som"}
        </button>
      </div>
    </div>
  );
}
