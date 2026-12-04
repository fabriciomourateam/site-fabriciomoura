"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// "Tudo que está incluso" em tabela comparativa: consultoria comum × Fabricio.
// As linhas entram uma a uma quando a tabela aparece na tela (uma vez só).
// Itens em lib/defaults.js > incluso.itens; os que a consultoria comum também oferece em incluso.comum.
export default function TabelaIncluso({ d }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setVis(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const comum = new Set(d.comum || []);

  return (
    <div className={`tab${vis ? " tab--vis" : ""}`} ref={ref}>
      <div className="tab__foto">
        <Image src={d.fundo.src} alt={d.fotoAlt} fill sizes="(max-width: 767px) 100vw, 720px" />
      </div>
      <table className="tab__tabela">
        <thead>
          <tr>
            <th scope="col"><span className="sr-only">Item</span></th>
            <th scope="col" className="tab__col-comum">Consultoria<br />comum</th>
            <th scope="col" className="tab__col-nos">Com o<br />Fabricio</th>
          </tr>
        </thead>
        <tbody>
          {d.itens.map((it, i) => {
            const tem = comum.has(it);
            return (
              <tr key={i} style={{ "--i": i }}>
                <th scope="row">{it}</th>
                <td className="tab__col-comum">
                  {tem
                    ? <span className="tab__ok tab__ok--cinza" aria-label="Sim">✓</span>
                    : <span className="tab__nao" aria-label="Não">✕</span>}
                </td>
                <td className="tab__col-nos"><span className="tab__ok" aria-label="Sim">✓</span></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
