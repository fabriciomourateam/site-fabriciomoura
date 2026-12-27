import Image from "next/image";
import { Rich } from "@/lib/rich";

// Recriação em texto das artes "Consultoria Premium" e "Quem é".
// Todas as medidas estão em pixels da arte original (1080 x 1182) e escalam com a largura (var --u).
const Check = () => (
  <svg className="pst-check" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="1" y="1" width="22" height="22" rx="3" />
    <path d="M6 12.5l4 4 8-9" />
  </svg>
);

const lines = (t = "") => String(t).split("\n");

export function ConsultoriaPremium({ d }) {
  return (
    <div className="pst pst--premium">
      <Image className="pst-bg" src={d.fundo.src} alt={d.fotoAlt} fill sizes="(max-width: 767px) 100vw, 768px" />
      <h3 className="pst-title pst-title--premium">{lines(d.cardTitulo).map((l, i) => <span key={i}>{l}</span>)}</h3>
      <ul className="pst-list">
        {d.itens.map((it, i) => <li key={i}><Check /><span><Rich text={it} /></span></li>)}
      </ul>
    </div>
  );
}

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
