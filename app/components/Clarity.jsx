"use client";
import { useEffect } from "react";

// Microsoft Clarity (gravacao de sessoes e mapa de toques), pedido do Fabricio em 05/12/2026 para
// entender a queda de toques no botao do WhatsApp no celular. So carrega se NEXT_PUBLIC_CLARITY_ID
// existir na Vercel. Baixa depois do conteudo (1a interacao ou 4 s apos o load), como as outras tags,
// e nao mexe no rastreio do Google Ads nem no botao do WhatsApp (Tracking.jsx).
const ID = process.env.NEXT_PUBLIC_CLARITY_ID;

export default function Clarity() {
  useEffect(() => {
    if (!ID || window.clarity) return;
    let done = false;
    const load = () => {
      if (done) return;
      done = true;
      (function (c, l, a, r, i) {
        c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
        const t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
        const y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
      })(window, document, "clarity", "script", ID);
    };
    const ev = ["pointerdown", "keydown", "scroll", "touchstart"];
    ev.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }));
    let timer;
    if (document.readyState === "complete") timer = setTimeout(load, 4000);
    else window.addEventListener("load", () => { timer = setTimeout(load, 4000); }, { once: true });
    return () => { clearTimeout(timer); ev.forEach((e) => window.removeEventListener(e, load)); };
  }, []);
  return null;
}
