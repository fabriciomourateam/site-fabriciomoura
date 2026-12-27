import Image from "next/image";
import { Rich } from "@/lib/rich";

// Bloco "Quem é" em texto e a marca de confirmação usada também no Incluso.
export const Check = () => (
  <svg className="pst-check" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="1" y="1" width="22" height="22" rx="3" />
    <path d="M6 12.5l4 4 8-9" />
  </svg>
);

// Ícones das especializações, na ordem da lista: troféu, prato, coração, halter
const ICONES = [
  "M8 4h8v6a4 4 0 0 1-8 0V4ZM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 14v4M8 20h8",
  "M7 3v7a2 2 0 0 1-4 0V3M5 12v9M17 3c-2.5 1-4 4-4 7v3h4V3Zm0 10v8",
  "M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20Z",
  "M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12",
];

const lines = (t = "") => String(t).split("\n");

export function QuemE({ d, legal }) {
  return (
    <div className="quem">
      <div className="quem__foto">
        <Image src={d.foto.src} alt={d.fotoAlt} width={d.foto.w} height={d.foto.h} sizes="(max-width: 767px) 100vw, 460px" />
      </div>
      <div className="quem__texto">
        <h2 className="quem__titulo">{lines(d.titulo).map((l, i) => <span key={i}>{l}</span>)}</h2>
        <p><Rich text={d.texto} /></p>
        <ul className="quem__numeros">
          {d.numeros.map((x) => <li key={x.t}><strong>{x.n}</strong><span>{x.t}</span></li>)}
        </ul>
        <h3 className="quem__sub">{d.especTitulo}</h3>
        <ul className="quem__espec">
          {d.espec.map((it, i) => (
            <li key={it}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONES[i % ICONES.length]} /></svg><span>{it}</span></li>
          ))}
        </ul>
        <div className="quem__fala">
          <p><Rich text={d.fechamento} /></p>
          <p className="quem__convite"><Rich text={d.convite} /></p>
          <p className="quem__assina"><strong>Fabricio Moura</strong>{legal && legal.split(" | ").map((l) => <span key={l}><Rich text={l} /></span>)}</p>
        </div>
      </div>
    </div>
  );
}
