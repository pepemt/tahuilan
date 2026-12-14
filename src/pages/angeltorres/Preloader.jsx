import { AnimatePresence, motion } from "framer-motion";

/** Pantalla negra con el nombre y una barra roja de progreso. */
export default function Preloader({ ready, progress, label, accent }) {
  return (
    <AnimatePresence>
      {!ready && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0a]"
          aria-live="polite"
          aria-label="Cargando"
        >
          <p className="m-0 text-sm font-extrabold uppercase tracking-[0.3em] text-[#f4f2f0]" style={{ fontFamily: "'Outfit', sans-serif" }}>
            {label}
            <span style={{ color: accent }}>.</span>
          </p>
          <div className="mt-6 h-px w-40 overflow-hidden bg-white/10">
            <motion.div
              className="h-full"
              style={{ background: accent }}
              initial={{ width: "0%" }}
              animate={{ width: `${Math.max(progress, 8)}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
