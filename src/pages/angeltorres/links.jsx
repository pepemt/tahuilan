import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Music } from "lucide-react";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/800.css";
import { ICONS } from "./icons";

/** Linktree de Ángel Torres: la página para poner en la bio de sus redes. */
const IMG = "/images/angeltorres";

const SOCIALS = [
  { name: "instagram", label: "Instagram", handle: "@angelutorreso", href: "https://www.instagram.com/angelutorreso" },
  { name: "tiktok", label: "TikTok", handle: "@angelutorreso", href: "https://www.tiktok.com/@angelutorreso" },
  { name: "youtube", label: "YouTube", handle: "@antowlifestyle", href: "https://www.youtube.com/@antowlifestyle" },
];

const CODES = [
  { brand: "Dark Matter", off: "15%", code: "angel", href: "https://www.darkmattersarms.com/" },
  { brand: "Wildcore", off: "10%", code: "angel10", href: "https://wildcore.us/" },
];

const PLAYLIST = "https://music.apple.com/mx/playlist/g-y-m/pl.u-EdAVz6dtDJy3M5R";

const red = "#d7192b";
const heading = { fontFamily: "'Outfit', sans-serif" };
const label = "text-[11px] font-semibold uppercase tracking-[0.32em] text-[#8b8785]";
const row =
  "group flex items-center gap-4 border border-white/10 bg-white/[.03] p-3 pr-5 text-left transition-all hover:-translate-y-0.5 hover:border-white/40";
const ext = { target: "_blank", rel: "noopener noreferrer" };

const item = (i) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay: 0.2 + i * 0.07, ease: "easeOut" },
});

function Icon({ name, className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d={ICONS[name]} />
    </svg>
  );
}

function Section({ title, i, children }) {
  return (
    <motion.section {...item(i)} className="mt-9 w-full">
      <p className={`${label} mb-3 flex items-center gap-3`}>
        <span className="h-px w-8" style={{ background: red }} />
        {title}
      </p>
      <div className="flex flex-col gap-3">{children}</div>
    </motion.section>
  );
}

function CodeCard({ brand, off, code, href }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Sin permiso de portapapeles: el código sigue visible para copiarlo a mano. */
    }
  };

  return (
    <div className="border border-white/10 bg-white/[.03] p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-xl font-extrabold uppercase tracking-tight" style={heading}>
          {brand}
        </span>
        <span className="text-sm font-semibold" style={{ color: red }}>
          {off} off
        </span>
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={copy}
          aria-label={`Copiar código ${code}`}
          className="flex flex-1 items-center justify-between gap-3 border border-dashed border-white/25 px-4 py-3 text-left transition-colors hover:border-white/60"
        >
          <span className="font-mono text-base tracking-[0.2em]">{code}</span>
          <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#8b8785]">
            {copied ? <Check className="h-4 w-4" style={{ color: red }} /> : <Copy className="h-4 w-4" />}
            {copied ? "Copiado" : "Copiar"}
          </span>
        </button>
        <a
          href={href}
          {...ext}
          aria-label={`Ir a la tienda de ${brand}`}
          className="flex w-14 flex-none items-center justify-center text-white transition-colors hover:bg-[#f02236]"
          style={{ background: red }}
        >
          <ArrowUpRight className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}

export default function AngelTorresLinksPage() {
  return (
    <main
      className="relative min-h-[100svh] overflow-hidden bg-[#0a0a0a] pb-12 text-[#f4f2f0] antialiased selection:bg-[#d7192b] selection:text-white"
      style={{ fontFamily: "'Geist Variable', Inter, sans-serif" }}
    >
      {/* Foto de portada que se funde con el fondo */}
      <div className="absolute inset-x-0 top-0 h-[min(62svh,520px)]">
        <img
          src={`${IMG}/portada.jpg`}
          alt=""
          aria-hidden
          fetchPriority="high"
          className="h-full w-full object-cover object-[50%_20%] opacity-70 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/30 via-[#0a0a0a]/50 to-[#0a0a0a]" />
      </div>

      <div className="relative z-10 mx-auto flex w-[min(calc(100%-32px),440px)] flex-col items-center pt-[min(34svh,280px)] text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="m-0 text-[44px] font-extrabold uppercase leading-[0.9] tracking-[-0.02em]"
          style={heading}
        >
          Ángel Torres<span style={{ color: red }}>.</span>
        </motion.h1>
        <motion.p {...item(0)} className={`${label} mt-3`}>
          Coach online · Método Inquebrantable
        </motion.p>

        {/* Destacado: la página del método */}
        <motion.a
          {...item(1)}
          href="/angeltorres"
          className="group relative mt-8 flex w-full items-center gap-4 border border-white/15 bg-white/[.04] p-3 pr-5 text-left transition-all hover:-translate-y-0.5 hover:border-white/50"
        >
          <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: red }} />
          <img src={`${IMG}/banca.jpg`} alt="" className="h-16 w-16 flex-none object-cover grayscale" />
          <span className="flex-1">
            <span className="block text-lg font-extrabold uppercase leading-tight" style={heading}>
              Entrena conmigo
            </span>
            <span className="mt-0.5 block text-xs text-[#8b8785]">Asesorías 1-1, planes y guías</span>
          </span>
          <ArrowUpRight className="h-5 w-5 flex-none transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" style={{ color: red }} />
        </motion.a>

        <Section title="Sígueme" i={2}>
          {SOCIALS.map((s) => (
            <a key={s.name} href={s.href} {...ext} className={row}>
              <span className="flex h-12 w-12 flex-none items-center justify-center bg-white/5 transition-colors group-hover:bg-[#d7192b] group-hover:text-white">
                <Icon name={s.name} />
              </span>
              <span className="flex-1">
                <span className="block text-base font-semibold uppercase tracking-[0.06em]" style={heading}>
                  {s.label}
                </span>
                <span className="block text-xs text-[#8b8785]">{s.handle}</span>
              </span>
              <ArrowUpRight className="h-5 w-5 flex-none text-[#8b8785] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f4f2f0]" />
            </a>
          ))}
        </Section>

        <Section title="Códigos de descuento" i={3}>
          {CODES.map((c) => (
            <CodeCard key={c.brand} {...c} />
          ))}
        </Section>

        <Section title="Para entrenar" i={4}>
          <a href={PLAYLIST} {...ext} className={row}>
            <span className="flex h-12 w-12 flex-none items-center justify-center bg-white/5 transition-colors group-hover:bg-[#d7192b] group-hover:text-white">
              <Music className="h-6 w-6" />
            </span>
            <span className="flex-1">
              <span className="block text-base font-semibold uppercase tracking-[0.06em]" style={heading}>
                Mi playlist GYM
              </span>
              <span className="block text-xs text-[#8b8785]">Apple Music</span>
            </span>
            <ArrowUpRight className="h-5 w-5 flex-none text-[#8b8785] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f4f2f0]" />
          </a>
        </Section>

        <motion.a
          {...item(5)}
          href="https://tahuilan.com"
          {...ext}
          className="group mt-12 text-[11px] uppercase tracking-[0.18em] text-[#8b8785]"
        >
          Created by{" "}
          <span className="font-semibold text-[#f4f2f0] transition-colors group-hover:text-[#d7192b]">tahuilan.com</span>
        </motion.a>
      </div>
    </main>
  );
}
