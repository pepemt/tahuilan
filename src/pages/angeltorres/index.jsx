import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import "@fontsource/outfit/300.css";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/800.css";
import { ICONS } from "./icons";
import Preloader from "./Preloader";
import { usePreload } from "./usePreload";

/**
 * Ángel Torres · Método Inquebrantable (entrenador online).
 * Contacto aquí arriba; los textos de cada sección, más abajo.
 */
const CONFIG = {
  coach: "Ángel Torres",
  method: "Método Inquebrantable",
  // Número con código de país, sin "+" ni espacios (+52 771 241 4152)
  whatsapp: "527712414152",
  instagram: "https://www.instagram.com/angelutorreso",
  tiktok: "https://www.tiktok.com/@angelutorreso",
};

const IMG = "/images/angeltorres";

/** A dónde mandan los botones: WhatsApp con mensaje, si no Instagram, si no a la sección final. */
const contact = (text) => {
  if (CONFIG.whatsapp) return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
  if (CONFIG.instagram) return CONFIG.instagram;
  return "#empieza";
};
const external = (href) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

const SOCIALS = [
  { name: "whatsapp", label: "WhatsApp", handle: "+52 771 241 4152", href: contact(`Hola ${CONFIG.coach}, quiero información del ${CONFIG.method}`) },
  { name: "instagram", label: "Instagram", handle: "@angelutorreso", href: CONFIG.instagram },
  { name: "tiktok", label: "TikTok", handle: "@angelutorreso", href: CONFIG.tiktok },
];

const GOALS = ["Competir", "Correr más rápido", "Ganar masa muscular", "Recuperar tu mejor versión"];

const PLANS = [
  {
    name: "Inquebrantable 1-1",
    kicker: "Acompañamiento personalizado",
    lead: "Nuestra modalidad más completa.",
    text: "Un proceso de acompañamiento individual donde cada detalle se trabaja de acuerdo con tus objetivos, evolución y necesidades.",
    items: [
      "Plan de entrenamiento personalizado.",
      "Plan de alimentación personalizado.",
      "Seguimiento individual.",
      "Evaluación y control de evolución.",
      "Ajustes estratégicos según tus resultados.",
      "Orientación sobre suplementación deportiva.",
      "Educación, disciplina y acompañamiento durante el proceso.",
    ],
    close: "No se trata solamente de entregarte un plan. Se trata de acompañarte mientras construyes resultados.",
    cta: "Quiero mi asesoría 1-1",
    img: "banca.jpg",
    featured: true,
  },
  {
    name: "Planes personalizados",
    kicker: "Estructura, estrategia y autonomía",
    text: "Si sabes que estás dispuesto a trabajar, pero necesitas una estructura profesional para avanzar, esta modalidad es para ti.",
    items: [
      "Plan de entrenamiento adaptado a tus objetivos.",
      "Plan de alimentación personalizado.",
      "Distribución de ejercicios, series y repeticiones.",
      "Organización de comidas y macronutrientes.",
      "Indicaciones para ejecutar tu planificación.",
    ],
    close: "Recibes las herramientas necesarias para trabajar por tu cuenta, sin seguimiento continuo.",
    cta: "Quiero mi plan personalizado",
    img: "remo.jpg",
  },
  {
    name: "Guías Inquebrantables",
    kicker: "Aprende. Aplica. Progresa.",
    lead: "¿Quieres comenzar a entrenar, pero no sabes cómo organizarte?",
    text: "Accede a nuestras guías digitales diseñadas para enseñarte a entrenar con estructura y criterio.",
    items: [
      "Rutinas de entrenamiento estructuradas.",
      "Guías de alimentación y macronutrientes.",
      "Principios fundamentales de hipertrofia.",
      "Orientación sobre suplementación básica.",
      "Herramientas para organizar tu progreso.",
    ],
    close: "Una alternativa accesible para aprender y comenzar a construir tu propio camino. Tú ejecutas. Tú aprendes. Tú construyes.",
    cta: "Quiero mi guía",
    img: "telefono.jpg",
  },
];

const PRINCIPLES = [
  { title: "Planificación con propósito", text: "Cada entrenamiento debe tener una razón. No entrenamos por entrenar." },
  { title: "Estrategia individual", text: "Tu planificación debe responder a tus objetivos, experiencia y contexto." },
  {
    title: "Educación",
    text: "No quiero que solamente sigas instrucciones. Quiero que entiendas los principios detrás de tu entrenamiento y alimentación.",
  },
  {
    title: "Disciplina",
    text: "Los resultados no dependen de tener motivación todos los días, sino de construir hábitos que puedas sostener.",
  },
  {
    title: "Progreso a largo plazo",
    text: "No buscamos soluciones temporales. Trabajamos para desarrollar capacidades y resultados que puedas mantener.",
  },
];

const GALLERY = [
  { src: "espalda.jpg", alt: "Ángel entrenando espalda" },
  { src: "cable.jpg", alt: "Ángel en la máquina de poleas" },
  { src: "perfil.jpg", alt: "Ángel de perfil en el gym" },
  { src: "tank.jpg", alt: "Espalda de Ángel" },
  { src: "curl.jpg", alt: "Ángel haciendo curl en polea" },
  { src: "pose-frente.jpg", alt: "Ángel posando frente al espejo" },
  { src: "mancuerna.jpg", alt: "Mancuerna en el gym" },
];

const C = { bg: "#0a0a0a", ink: "#f4f2f0", mute: "#8b8785", line: "rgba(255,255,255,.1)", red: "#d7192b" };

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
};

const wrap = "mx-auto w-[min(calc(100%-32px),1200px)] md:w-[min(calc(100%-64px),1200px)]";
const heading = { fontFamily: "'Outfit', sans-serif" };
const h2 = "m-0 text-[clamp(36px,6.5vw,80px)] font-extrabold uppercase leading-[0.92] tracking-[-0.02em]";
const kicker = "text-[11px] font-semibold uppercase tracking-[0.32em]";
const btn =
  "group inline-flex min-h-[52px] items-center justify-center gap-3 px-7 py-3 text-xs font-semibold uppercase tracking-[0.22em] transition-colors";
const btnRed = `${btn} bg-[#d7192b] text-white hover:bg-[#f02236]`;
const btnLine = `${btn} border border-white/25 text-[#f4f2f0] hover:border-white hover:bg-white hover:text-[#0a0a0a]`;

function Kicker({ children, className = "" }) {
  return (
    <p className={`${kicker} flex items-center gap-3 ${className}`} style={{ color: C.mute }}>
      <span className="h-px w-8" style={{ background: C.red }} />
      {children}
    </p>
  );
}

function Icon({ name, className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d={ICONS[name]} />
    </svg>
  );
}

function Photo({ src, alt, className = "", ...rest }) {
  return (
    <img
      src={`${IMG}/${src}`}
      alt={alt}
      width={1066}
      height={1600}
      loading="lazy"
      className={`h-full w-full object-cover grayscale ${className}`}
      {...rest}
    />
  );
}

/** Lo que se ve al abrir la página; se descarga antes de quitar la pantalla de carga. */
const FIRST = ["portada.jpg", "frente.jpg"].map((f) => `${IMG}/${f}`);
/** El resto, en el orden en que aparece al bajar. */
const REST = [
  ...PLANS.map((p) => p.img),
  "vuelta.jpg",
  "inicio.jpg",
  "escenario.jpg",
  "competencia.jpg",
  "pose-gym.jpg",
  ...GALLERY.map((g) => g.src),
  "pose-bn.jpg",
].map((f) => `${IMG}/${f}`);

export default function AngelTorresPage() {
  const { ready, progress } = usePreload(FIRST, REST);
  const start = contact(`Hola ${CONFIG.coach}, quiero empezar con el ${CONFIG.method}`);

  return (
    <main
      className="min-h-screen overflow-x-clip text-[16px] leading-relaxed antialiased selection:bg-[#d7192b] selection:text-white"
      style={{ background: C.bg, color: C.ink, fontFamily: "'Geist Variable', Inter, sans-serif" }}
    >
      <Preloader ready={ready} progress={progress} label={CONFIG.coach} accent={C.red} />

      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#0a0a0a]/75 backdrop-blur-md">
        <div className={`${wrap} flex h-16 items-center justify-between gap-4`}>
          <a href="#inicio" className="text-sm font-extrabold uppercase tracking-[0.18em]" style={heading}>
            Ángel Torres<span style={{ color: C.red }}>.</span>
          </a>
          <nav className="hidden items-center gap-9 text-[11px] font-semibold uppercase tracking-[0.24em] md:flex" style={{ color: C.mute }}>
            <a href="#modalidades" className="hover:text-white">Modalidades</a>
            <a href="#sobre-mi" className="hover:text-white">Sobre mí</a>
            <a href="#metodo" className="hover:text-white">El método</a>
          </nav>
          <a href="#modalidades" className="bg-[#d7192b] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#f02236]">
            Comienza
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" className="relative min-h-[100svh] overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-full md:w-[58%]">
          <motion.img
            src={`${IMG}/portada.jpg`}
            alt={`${CONFIG.coach} en el gym`}
            width={1066}
            height={1600}
            fetchPriority="high"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={ready ? { scale: 1, opacity: 1 } : undefined}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover object-[50%_30%] grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent md:bg-gradient-to-r md:via-[#0a0a0a]/30" />
        </div>

        <div className={`${wrap} relative z-10 flex min-h-[100svh] flex-col justify-end pb-14 pt-28 md:justify-center md:pb-0`}>
          <div>
            <motion.div initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.9, delay: 0.3 }}>
              <Kicker>{CONFIG.coach} · Entrenador online</Kicker>
              <h1 className="m-0 mt-6 text-[9.6vw] font-extrabold uppercase leading-[0.9] tracking-[-0.03em] md:text-[min(6.4vw,92px)]" style={heading}>
                Método
                <br />
                Inquebrantable<span style={{ color: C.red }}>.</span>
              </h1>
              <p className="mt-8 max-w-[40ch] text-lg font-light text-[#cfcac7] md:text-xl">
                No importa dónde empieces ni cuántas veces caigas. Importa cuántas veces te levantes y sigas avanzando hasta
                llegar a tu meta.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#modalidades" className={btnRed}>
                  Comienza tu transformación
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="border-t border-white/5 py-24 md:py-36">
        <div className={`${wrap} grid gap-12 md:grid-cols-[0.85fr_1fr] md:items-center md:gap-20`}>
          {/* Foto a sangre hasta el borde de la pantalla, con corte diagonal: abajo en celular, hacia el texto en desktop. */}
          <motion.div
            {...reveal}
            className="relative -mx-4 aspect-[4/5] md:-ml-[max(32px,calc((100vw-1200px)/2))] md:mr-0 md:aspect-auto md:h-[min(88svh,820px)]"
          >
            <div className="h-full w-full [clip-path:polygon(0_0,100%_0,100%_86%,0_100%)] md:[clip-path:polygon(0_0,100%_0,78%_100%,0_100%)]">
              <Photo src="frente.jpg" alt={`${CONFIG.coach} posando en el gym`} className="object-[50%_30%]" />
            </div>
            {/* En celular la línea sigue el corte: con aspect 4/5 y 14% de caída, atan(0.14 × 5/4) ≈ 9.93°. */}
            <span
              className="absolute bottom-0 left-0 h-[3px] w-1/3 origin-bottom-left -rotate-[9.93deg] md:rotate-0"
              style={{ background: C.red }}
            />
          </motion.div>
          <div>
            <motion.h2 {...reveal} className={`${h2} max-w-[14ch] !text-[clamp(36px,5.2vw,68px)]`} style={heading}>
              Construye un físico que represente quién eres<span style={{ color: C.red }}>.</span>
            </motion.h2>
            <div className="mt-10 grid gap-8">
              <motion.p {...reveal} className="max-w-[38ch] text-lg font-light text-[#cfcac7]">
                Existe un método para cada objetivo. El compromiso empieza contigo.
              </motion.p>
              <motion.ul {...reveal} className="border-t" style={{ borderColor: C.line }}>
                {GOALS.map((g, i) => (
                  <li key={g} className="flex items-baseline justify-between border-b py-4" style={{ borderColor: C.line }}>
                    <span className="text-xl font-semibold uppercase tracking-tight md:text-2xl" style={heading}>
                      {g}
                    </span>
                    <span className="text-xs tabular-nums" style={{ color: C.mute }}>
                      0{i + 1}
                    </span>
                  </li>
                ))}
              </motion.ul>
            </div>
          </div>
        </div>
      </section>

      {/* Modalidades */}
      <section id="modalidades" className="scroll-mt-16 border-t border-white/5 py-24 md:py-36">
        <div className={wrap}>
          <motion.div {...reveal} className="max-w-3xl">
            <Kicker>Modalidades</Kicker>
            <h2 className={`${h2} mt-6`} style={heading}>
              Encuentra la asesoría que se adapta a ti
            </h2>
            <p className="mt-6 max-w-[58ch] font-light text-[#cfcac7]">
              No todas las personas necesitan el mismo nivel de acompañamiento. Por eso desarrollamos tres modalidades para que
              puedas comenzar desde donde estás y avanzar hacia tus objetivos.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-px border md:grid-cols-3" style={{ background: C.line, borderColor: C.line }}>
            {PLANS.map((p, i) => {
              const href = contact(`Hola ${CONFIG.coach}, me interesa: ${p.name}`);
              return (
                <motion.article
                  key={p.name}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: i * 0.1 }}
                  className="relative flex flex-col p-8 md:p-10"
                  style={{ background: p.featured ? "#141010" : C.bg }}
                >
                  {p.featured && <span className="absolute inset-x-0 top-0 z-10 h-[3px]" style={{ background: C.red }} />}
                  <div className="-mx-8 -mt-8 mb-8 aspect-[4/3] overflow-hidden md:-mx-10 md:-mt-10">
                    <Photo src={p.img} alt={p.name} className={`object-[50%_35%] transition duration-700 hover:scale-105 ${p.featured ? "" : "opacity-80"}`} />
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-5xl font-extrabold tabular-nums" style={{ ...heading, color: p.featured ? C.red : "#3a3736" }}>
                      0{i + 1}
                    </span>
                    {p.featured && (
                      <span className="text-[10px] font-semibold uppercase tracking-[0.24em]" style={{ color: C.red }}>
                        La más completa
                      </span>
                    )}
                  </div>
                  <h3 className="m-0 mt-8 text-3xl font-extrabold uppercase leading-none tracking-tight" style={heading}>
                    {p.name}
                  </h3>
                  <p className={`${kicker} mt-3`} style={{ color: C.mute }}>
                    {p.kicker}
                  </p>
                  <p className="mt-6 text-[15px] font-light text-[#cfcac7]">
                    {p.lead && <span className="font-semibold text-white">{p.lead} </span>}
                    {p.text}
                  </p>
                  <ul className="mt-6 flex-1 space-y-2.5 border-t pt-6 text-[14px]" style={{ borderColor: C.line }}>
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-3">
                        <span className="mt-[9px] h-1 w-1 flex-none" style={{ background: C.red }} />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-[13px] italic" style={{ color: C.mute }}>
                    {p.close}
                  </p>
                  <a href={href} {...external(href)} className={`mt-8 ${p.featured ? btnRed : btnLine}`}>
                    {p.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Banda */}
      <section aria-label="Frase" className="relative flex min-h-[80svh] items-end overflow-hidden md:min-h-[90svh]">
        <Photo src="vuelta.jpg" alt="" className="absolute inset-0 object-[50%_40%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/30 to-[#0a0a0a]/60" />
        <motion.div {...reveal} className={`${wrap} relative pb-16 md:pb-24`}>
          <p className="m-0 max-w-[18ch] text-[clamp(32px,5.6vw,72px)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em]" style={heading}>
            Tú ejecutas.
            <br />
            Tú aprendes.
            <br />
            Tú construyes<span style={{ color: C.red }}>.</span>
          </p>
        </motion.div>
      </section>

      {/* Sobre mí */}
      <section id="sobre-mi" className="scroll-mt-16 border-t border-white/5 py-24 md:py-36">
        <div className={`${wrap} grid gap-14 md:grid-cols-[1fr_1.1fr] md:gap-20`}>
          <div className="md:sticky md:top-28 md:self-start">
            <div className="grid grid-cols-[1fr_1.35fr] items-end gap-3">
              <div className="grid gap-3">
                <motion.figure {...reveal} className="m-0">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img src={`${IMG}/inicio.jpg`} alt="Ángel en sus inicios" width={720} height={960} loading="lazy" className="h-full w-full object-cover grayscale" />
                  </div>
                  <figcaption className={`${kicker} mt-3`} style={{ color: C.mute }}>
                    El inicio
                  </figcaption>
                </motion.figure>
                <motion.figure {...reveal} transition={{ ...reveal.transition, delay: 0.1 }} className="m-0">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img src={`${IMG}/escenario.jpg`} alt="Ángel en el escenario" width={738} height={1300} loading="lazy" className="h-full w-full object-cover object-[25%_40%] grayscale" />
                  </div>
                  <figcaption className={`${kicker} mt-3`} style={{ color: C.mute }}>
                    En el escenario
                  </figcaption>
                </motion.figure>
              </div>
              <motion.figure {...reveal} transition={{ ...reveal.transition, delay: 0.15 }} className="m-0">
                <div className="aspect-[9/16] overflow-hidden">
                  <img src={`${IMG}/competencia.jpg`} alt="Ángel compitiendo a nivel nacional" width={900} height={1600} loading="lazy" className="h-full w-full object-cover object-top grayscale" />
                </div>
                <figcaption className={`${kicker} mt-3`} style={{ color: C.red }}>
                  Competencia nacional
                </figcaption>
              </motion.figure>
            </div>
          </div>

          <motion.div {...reveal}>
            <Kicker>Sobre mí</Kicker>
            <h2 className={`${h2} mt-6 !text-[clamp(30px,3.8vw,50px)] !leading-[1]`} style={heading}>
              No te voy a pedir que hagas algo que yo no esté dispuesto a hacer<span style={{ color: C.red }}>.</span>
            </h2>
            <div className="mt-10 space-y-5 text-[17px] font-light text-[#cfcac7]">
              <p>
                Soy <strong className="font-semibold text-white">Ángel Torres</strong>, entrenador online, creador de contenido
                fitness y atleta de competición.
              </p>
              <p>Durante años he construido mi físico a través del entrenamiento, la disciplina, el aprendizaje y la constancia.</p>
              <p>
                He vivido el proceso de empezar desde cero, desarrollar mi musculatura, enfrentarme a mis propias limitaciones y
                llevar mi preparación hasta competir a nivel nacional.
              </p>
              <p>
                Pero entendí que el verdadero progreso no consiste únicamente en transformar tu cuerpo, sino en desarrollar la
                mentalidad y los hábitos que te permiten mantenerte en el camino.
              </p>
              <p className="text-white">
                Por eso nace <strong className="font-semibold">{CONFIG.method}</strong>.
              </p>
              <p>
                Mi objetivo es ayudarte a entrenar con intención, aprender a cuidar tu cuerpo y desarrollar una disciplina que
                trascienda el gimnasio.
              </p>
              <p>
                No busco que dependas eternamente de una rutina. Quiero que entiendas lo que haces, por qué lo haces y cómo seguir
                progresando.
              </p>
            </div>
            <blockquote className="m-0 mt-12 border-l-2 pl-6" style={{ borderColor: C.red }}>
              <p className="text-2xl font-semibold leading-snug tracking-tight md:text-3xl" style={heading}>
                No importa cuántas veces te caigas, sino cuántas veces te levantes. Vengo de un lugar donde nadie pensaba lograr
                lo que ahora hago, y quiero que tú también lo logres.
              </p>
              <footer className={`${kicker} mt-5`} style={{ color: C.mute }}>
                — Ángel Torres
              </footer>
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* El método */}
      <section id="metodo" className="scroll-mt-16 border-t border-white/5 py-24 md:py-36">
        <div className={wrap}>
          <motion.div {...reveal} className="max-w-3xl">
            <Kicker>El método</Kicker>
            <h2 className={`${h2} mt-6`} style={heading}>
              Más que entrenar. Aprender a progresar<span style={{ color: C.red }}>.</span>
            </h2>
          </motion.div>
          <div className="mt-16 grid gap-12 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
            <motion.div {...reveal} className="aspect-[4/5] overflow-hidden md:sticky md:top-28 md:aspect-[2/3] md:self-start">
              <Photo src="pose-gym.jpg" alt={`${CONFIG.coach} en el gym`} className="object-[50%_30%]" />
            </motion.div>
            <ol className="border-t" style={{ borderColor: C.line }}>
              {PRINCIPLES.map((p, i) => (
                <motion.li
                  key={p.title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: i * 0.05 }}
                  className="group grid gap-3 border-b py-8 md:grid-cols-[56px_1fr] md:items-baseline md:gap-x-6 md:py-9"
                  style={{ borderColor: C.line }}
                >
                  <span className="text-sm font-semibold tabular-nums" style={{ color: C.red }}>
                    0{i + 1}
                  </span>
                  <h3 className="m-0 text-2xl font-extrabold uppercase tracking-tight md:text-4xl" style={heading}>
                    {p.title}
                  </h3>
                  <p className="m-0 font-light text-[#cfcac7] md:col-start-2">{p.text}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Galería */}
      <section aria-label="Galería" className="border-t border-white/5 py-6">
        <div className="flex snap-x snap-mandatory gap-1.5 overflow-x-auto px-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {GALLERY.map((g) => (
            <div key={g.src} className="aspect-[2/3] w-[64vw] max-w-[340px] flex-none snap-center overflow-hidden">
              <Photo src={g.src} alt={g.alt} className="transition duration-700 hover:scale-105" />
            </div>
          ))}
        </div>
      </section>

      {/* Cierre */}
      <section id="empieza" className="relative scroll-mt-16 overflow-hidden border-t border-white/5">
        <div className="absolute inset-0">
          <Photo src="pose-bn.jpg" alt="" className="object-[50%_35%] opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/60 to-[#0a0a0a]" />
        </div>
        <div className={`${wrap} relative py-32 text-center md:py-44`}>
          <motion.div {...reveal}>
            <h2 className={`${h2} mx-auto max-w-[15ch]`} style={heading}>
              Tu siguiente versión no se construye sola<span style={{ color: C.red }}>.</span>
            </h2>
            <p className="mx-auto mt-8 max-w-[52ch] text-lg font-light text-[#cfcac7]">
              Puedes seguir esperando el momento perfecto o comenzar a trabajar por la persona que quieres convertirte. No
              necesitas tenerlo todo resuelto. Necesitas tomar la decisión de empezar y comprometerte con el proceso.
            </p>
            <p className={`${kicker} mt-12`} style={{ color: C.red }}>
              El cambio comienza cuando decides no rendirte
            </p>
            <a href={start} {...external(start)} className={`${btnRed} mt-8`}>
              Comienza hoy
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <div className="mx-auto mt-16 grid max-w-3xl border sm:grid-cols-3" style={{ borderColor: C.line }}>
              {SOCIALS.map((so, i) => (
                <a
                  key={so.name}
                  href={so.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-center gap-4 bg-[#0a0a0a]/70 px-6 py-6 backdrop-blur-sm transition-colors hover:bg-white hover:text-[#0a0a0a] ${i ? "border-t sm:border-l sm:border-t-0" : ""}`}
                  style={{ borderColor: C.line }}
                >
                  <Icon name={so.name} className="h-6 w-6 flex-none transition-colors group-hover:text-[#d7192b]" />
                  <span className="text-left">
                    <span className="block text-sm font-extrabold uppercase tracking-tight" style={heading}>
                      {so.label}
                    </span>
                    <span className="block text-xs opacity-60">{so.handle}</span>
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-white/5 pb-24 pt-10 md:pb-10">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.2em]`} style={{ color: "#5c5857" }}>
          <span>
            {CONFIG.method} · {CONFIG.coach}
          </span>
          <div className="flex items-center gap-5">
            {SOCIALS.map((so) => (
              <a key={so.name} href={so.href} target="_blank" rel="noopener noreferrer" aria-label={so.label} className="transition-colors hover:text-[#f4f2f0]">
                <Icon name={so.name} className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
          <a href="https://tahuilan.com" target="_blank" rel="noopener noreferrer" className="group">
            Created by <span className="font-semibold text-[#f4f2f0] transition-colors group-hover:text-[#d7192b]">tahuilan.com</span>
          </a>
        </div>
      </footer>

      <a
        href={SOCIALS[0].href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#d7192b] text-white shadow-[0_10px_30px_rgba(0,0,0,.55)] transition-transform hover:scale-110"
      >
        <Icon name="whatsapp" className="h-7 w-7" />
      </a>
    </main>
  );
}
