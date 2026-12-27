import Image from "next/image";
import { Rich } from "@/lib/rich";

// Bloco "Quem é" em texto e a marca de confirmação usada também no Incluso.
export const Check = () => (
  <svg className="pst-check" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="1" y="1" width="22" height="22" rx="3" />
    <path d="M6 12.5l4 4 8-9" />
  </svg>
);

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
          {d.espec.map((it) => <li key={it}><Check /><span>{it}</span></li>)}
        </ul>
        <p><Rich text={d.fechamento} /></p>
        <p className="quem__convite"><Rich text={d.convite} /></p>
        {legal && <p className="quem__legal"><Rich text={legal} /></p>}
      </div>
    </div>
  );
}
