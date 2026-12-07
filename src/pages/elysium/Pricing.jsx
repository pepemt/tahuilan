import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, X } from "lucide-react";
import Icon from "./Icon";
import { CONFIG, display, waLink } from "./shared";
import { COACHING, COACHING_INCLUDES, CONDITIONS, SINGLE, mxn } from "./plans";

/**
 * Sección de planes y pago: el alumno elige un plan, copia la cuenta y el concepto,
 * transfiere y manda el comprobante por WhatsApp. No se cobra nada desde la página.
 */

const reveal = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.7, ease: "easeOut" },
};

const eyebrow = "text-[11px] font-bold uppercase tracking-[0.3em] text-[#e3192b]";
const btnRed =
  "inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-sm bg-[#e3192b] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_30px_rgba(227,25,43,.35)] transition-all hover:bg-[#ff2d3d] cursor-pointer";
const btnGhost =
  "inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-sm border border-white/20 px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[#f5efe9] transition-colors hover:border-[#e3192b] hover:text-[#ff2d3d] cursor-pointer";

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const el = document.createElement("textarea");
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand("copy");
    el.remove();
  }
}

/** Botón que copia y muestra "Copiado" un par de segundos. */
function CopyButton({ text, label, disabled = false, className = "" }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={async () => {
        await copyText(text);
        setDone(true);
        setTimeout(() => setDone(false), 2000);
      }}
      className={`inline-flex items-center gap-1.5 rounded-sm border border-white/15 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors enabled:hover:border-[#e3192b] enabled:hover:text-[#ff2d3d] disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
    >
      {done ? <Check className="h-3.5 w-3.5 text-[#e3192b]" /> : <Copy className="h-3.5 w-3.5" />}
      {done ? "Copiado" : label}
    </button>
  );
}

function PaymentModal({ plan, onClose }) {
  const [name, setName] = useState("");
  const { bank, holder, account } = CONFIG.payment;
  const hasBank = Boolean(account);
  const accountLabel = account.length === 18 ? "CLABE" : "Tarjeta";
  const who = name.trim();
  const concept = `${plan.concept} ${who}`.trim();
  const message = hasBank
    ? `Hola ${CONFIG.coach}, ya hice mi transferencia de ${mxn(plan.price)} MXN para ${plan.title} de ${CONFIG.program}. Mi nombre es ${who || "___"}. Te mando el comprobante.`
    : `Hola ${CONFIG.coach}, quiero ${plan.title} de ${CONFIG.program} (${mxn(plan.price)} MXN). ¿Me pasas los datos para transferir?`;

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/80 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`Pago de ${plan.title}`}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-t-md border border-white/10 bg-[#0d0909] p-6 text-left sm:rounded-md sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className={eyebrow}>Tu inscripción</p>
            <h3 className="mt-2 text-4xl uppercase leading-none" style={display}>
              {plan.title}
            </h3>
            <p className="mt-2 text-[#b3a9a3]">
              <span className="text-2xl text-[#f5efe9]" style={display}>
                {mxn(plan.price)} MXN
              </span>{" "}
              {plan.note && <span className="text-sm">· {plan.note}</span>}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-white/15 transition-colors hover:border-[#e3192b]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ol className="mt-8 space-y-6">
          {hasBank ? (
            <li>
              <p className="text-sm font-bold uppercase tracking-[0.16em]">
                <span className="text-[#e3192b]">01</span> Haz la transferencia
              </p>
              <dl className="mt-3 space-y-2 rounded-sm border border-white/10 bg-black/40 p-4 text-sm">
                {bank && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6e6462]">Banco</dt>
                    <dd className="text-right">{bank}</dd>
                  </div>
                )}
                {holder && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6e6462]">Titular</dt>
                    <dd className="text-right">{holder}</dd>
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div>
                    <dt className="text-[#6e6462]">{accountLabel}</dt>
                    <dd className="font-mono text-base tracking-wider">{account.replace(/(\d{4})(?=\d)/g, "$1 ")}</dd>
                  </div>
                  <CopyButton text={account} label={`Copiar ${accountLabel.toLowerCase()}`} />
                </div>
              </dl>
              <label className="mt-4 block text-sm text-[#b3a9a3]">
                Tu nombre, para el concepto
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Ana López"
                  className="mt-2 w-full rounded-sm border border-white/15 bg-black/40 px-4 py-3 text-[#f5efe9] outline-none placeholder:text-[#6e6462] focus:border-[#e3192b]"
                />
              </label>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-dashed border-white/15 p-4 text-sm">
                <div>
                  <p className="text-[#6e6462]">Concepto</p>
                  <p className="font-semibold">{who ? concept : `${plan.concept} + tu nombre`}</p>
                </div>
                <CopyButton text={concept} label="Copiar concepto" disabled={!who} />
              </div>
            </li>
          ) : (
            <li>
              <p className="text-sm font-bold uppercase tracking-[0.16em]">
                <span className="text-[#e3192b]">01</span> Pide los datos de pago
              </p>
              <p className="mt-2 text-sm text-[#b3a9a3]">
                Escríbele a {CONFIG.coach} por WhatsApp y te pasa los datos para transferir.
              </p>
            </li>
          )}

          <li>
            <p className="text-sm font-bold uppercase tracking-[0.16em]">
              <span className="text-[#e3192b]">02</span>{" "}
              {hasBank ? "Envía tu comprobante" : "Manda tu mensaje"}
            </p>
            <p className="mt-2 text-sm text-[#b3a9a3]">
              {hasBank
                ? `El botón abre WhatsApp con tu mensaje ya escrito. Envíalo junto con la captura de tu transferencia.`
                : `El botón abre WhatsApp con tu mensaje ya escrito. Solo dale enviar.`}
            </p>
            <p className="mt-3 rounded-sm border-l-2 border-[#e3192b] bg-black/40 p-4 text-sm italic text-[#d9d0ca]">
              {message}
            </p>
            <div className="mt-4 grid gap-3">
              <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className={btnRed}>
                <Icon name="whatsapp" className="h-5 w-5" />
                Enviar por WhatsApp
              </a>
              <p className="text-center text-xs text-[#6e6462]">
                Si no abre, escríbele al +52 81 2599 2035
              </p>
            </div>
          </li>

          <li>
            <p className="text-sm font-bold uppercase tracking-[0.16em]">
              <span className="text-[#e3192b]">03</span> Empieza tu proceso
            </p>
            <p className="mt-2 text-sm text-[#b3a9a3]">
              Al confirmar tu pago, {CONFIG.coach} te manda tu evaluación inicial. Tu programa llega de 3 a 4 días
              hábiles después.
            </p>
          </li>
        </ol>
      </motion.div>
    </motion.div>
  );
}

function CoachingCards({ onPick }) {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-3">
        {COACHING.map((p, i) => {
          const monthly = p.price / p.months;
          const plan = {
            title: `Coaching ${p.label}`,
            price: p.price,
            concept: p.concept,
            note: p.months > 1 ? `pago único por ${p.label}` : "pago mensual",
          };
          return (
            <motion.div
              key={p.id}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.1 }}
              className={`relative flex flex-col rounded-sm border p-8 backdrop-blur-sm ${
                p.featured
                  ? "border-[#e3192b] bg-[#e3192b]/10 shadow-[0_0_40px_rgba(227,25,43,.2)]"
                  : "border-white/10 bg-[#0d0909]/80"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-8 bg-[#e3192b] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
                  Recomendado
                </span>
              )}
              <p className="text-3xl uppercase" style={display}>
                {p.label}
              </p>
              <p className="mt-4 text-6xl leading-none" style={display}>
                {mxn(p.price)}
                <span className="ml-2 text-xl text-[#b3a9a3]">MXN</span>
              </p>
              <p className="mt-2 text-sm text-[#b3a9a3]">
                {p.months > 1 ? (
                  <>
                    Equivale a <span className="text-[#f5efe9]">{mxn(monthly)}/mes</span> · pago por adelantado
                  </>
                ) : (
                  "Pago mensual"
                )}
              </p>
              <div className="mt-8 flex-1" />
              <button type="button" onClick={() => onPick(plan)} className={p.featured ? btnRed : btnGhost}>
                Elegir {p.label}
              </button>
            </motion.div>
          );
        })}
      </div>

      <p className="mt-6 text-center text-sm text-[#b3a9a3]">
        Todos incluyen lo mismo. Solo cambia el tiempo, la calidad es la misma.
      </p>

      <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {COACHING_INCLUDES.map((c, i) => (
          <div key={c.title} className="bg-[#0d0909]/90 p-7">
            <p className="text-4xl text-[#e3192b]/80" style={display}>
              0{i + 1}
            </p>
            <h4 className="mt-3 text-2xl uppercase tracking-wide" style={display}>
              {c.title}
            </h4>
            <ul className="mt-3 space-y-1.5 text-[14px] text-[#b3a9a3]">
              {c.items.map((it) => (
                <li key={it} className="flex gap-2">
                  <span className="text-[#e3192b]">·</span>
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <details className="group mt-6 rounded-sm border border-white/10 bg-[#0d0909]/80 px-6">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-sm font-bold uppercase tracking-[0.16em] [&::-webkit-details-marker]:hidden">
          Condiciones del coaching
          <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-white/15 text-[#e3192b] transition-transform duration-300 group-open:rotate-45">
            +
          </span>
        </summary>
        <ul className="space-y-2 pb-6 text-[14px] text-[#b3a9a3]">
          {CONDITIONS.map((c) => (
            <li key={c} className="flex gap-2">
              <span className="text-[#e3192b]">·</span>
              {c}
            </li>
          ))}
        </ul>
      </details>
    </>
  );
}

function SingleCards({ onPick }) {
  return (
    <>
      <p className="mb-8 text-center text-[#b3a9a3]">
        Pagos únicos: te asesora y te ayuda una sola vez, sin seguimiento mensual.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SINGLE.map((s, i) => (
          <motion.div
            key={s.id}
            {...reveal}
            transition={{ ...reveal.transition, delay: i * 0.06 }}
            className={`flex flex-col rounded-sm border p-7 backdrop-blur-sm ${
              s.featured ? "border-[#e3192b] bg-[#e3192b]/10" : "border-white/10 bg-[#0d0909]/80"
            }`}
          >
            <h4 className="text-3xl uppercase leading-none" style={display}>
              {s.label}
            </h4>
            <p className="mt-3 text-5xl leading-none" style={display}>
              {mxn(s.price)}
              <span className="ml-2 text-lg text-[#b3a9a3]">MXN</span>
            </p>
            <ul className="mt-5 flex-1 space-y-1.5 text-[14px] text-[#b3a9a3]">
              {s.items.map((it) => (
                <li key={it} className="flex gap-2">
                  <span className="text-[#e3192b]">·</span>
                  {it}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => onPick({ title: s.label, price: s.price, concept: s.concept, note: "pago único" })}
              className={`mt-7 ${s.featured ? btnRed : btnGhost}`}
            >
              Elegir
            </button>
          </motion.div>
        ))}
      </div>
    </>
  );
}

const TABS = [
  { id: "personalizados", label: "Personalizados" },
  { id: "asesoramiento", label: "Asesoramiento" },
];

export default function Pricing({ wrap }) {
  const [tab, setTab] = useState(TABS[0].id);
  const [plan, setPlan] = useState(null);

  return (
    <section id="planes" className="relative scroll-mt-16 border-t border-white/5 py-24 md:py-32">
      <div className={wrap}>
        <motion.div {...reveal} className="mb-12 max-w-3xl">
          <p className={eyebrow}>Planes</p>
          <h2
            className="m-0 mt-4 text-[clamp(44px,8vw,96px)] uppercase leading-[0.9] tracking-[0.01em] text-[#f5efe9]"
            style={display}
          >
            Elige tu camino
          </h2>
          <p className="mt-5 max-w-[56ch] text-[#b3a9a3]">
            Eliges tu plan, transfieres y mandas tu comprobante por WhatsApp. Sin cargos automáticos: tú decides
            cuándo renovar.
          </p>
        </motion.div>

        <div className="mb-10 flex justify-center">
          <div className="inline-flex rounded-sm border border-white/10 bg-[#0d0909]/80 p-1" role="tablist">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`rounded-sm px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] transition-colors sm:px-8 ${
                  tab === t.id ? "bg-[#e3192b] text-white" : "text-[#b3a9a3] hover:text-[#f5efe9]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {tab === "personalizados" ? <CoachingCards onPick={setPlan} /> : <SingleCards onPick={setPlan} />}

        <p className="mt-10 text-center text-xs text-[#6e6462]">
          Tarifas para alumnos nuevos. Si ya eres parte de {CONFIG.program}, se respeta tu tarifa actual.
        </p>
      </div>

      {/* Portal: el contenido de la página vive en una capa z-10 que dejaría el header encima del modal. */}
      {createPortal(
        <AnimatePresence>{plan && <PaymentModal plan={plan} onClose={() => setPlan(null)} />}</AnimatePresence>,
        document.body,
      )}
    </section>
  );
}
