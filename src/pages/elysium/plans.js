/**
 * Planes y precios de Elysium (tarifas para alumnos nuevos).
 * Los datos bancarios viven en CONFIG.payment, en ./shared.js.
 */

/** Coaching personalizado: mismo servicio, solo cambia la duración. */
export const COACHING = [
  { id: "1m", label: "1 mes", months: 1, price: 1200, concept: "Coaching 1M" },
  { id: "3m", label: "3 meses", months: 3, price: 3300, concept: "Coaching 3M", featured: true },
  { id: "6m", label: "6 meses", months: 6, price: 6300, concept: "Coaching 6M" },
];

export const COACHING_INCLUDES = [
  {
    title: "Entrenamiento a tu medida",
    items: [
      "Rutina personalizada según tus objetivos, nivel y disponibilidad.",
      "Ejercicios, series, repeticiones y descansos.",
      "Calentamiento general, movilidad y calentamiento específico.",
      "Planificación enfocada en tu progresión.",
    ],
  },
  {
    title: "Alimentación personalizada",
    items: [
      "2 menús personalizados.",
      "Distribución de comidas según tus horarios y preferencias.",
      "Cantidades y distribución de macronutrientes.",
      "Alternativas de alimentos.",
    ],
  },
  {
    title: "Seguimiento 1:1 semanal",
    items: [
      "Una revisión semanal de tu progreso.",
      "Evaluación de rendimiento, adherencia y sensaciones.",
      "Ajustes de entrenamiento y alimentación según tu evolución.",
    ],
  },
  {
    title: "Acompañamiento personal",
    items: ["Una videollamada semanal.", "Resolución de dudas.", "Revisión de objetivos y próximos pasos."],
  },
  {
    title: "Atención privada por WhatsApp",
    items: [
      "Comunicación directa durante tu proceso.",
      "Resolución de dudas relacionadas con tu programa.",
      "Acompañamiento entre revisiones.",
    ],
  },
  {
    title: "Educación y progresión",
    items: [
      "Aprende a interpretar tu entrenamiento.",
      "Comprende cómo progresar y registrar tus avances.",
      "Desarrolla hábitos que puedas mantener a largo plazo.",
    ],
  },
];

export const CONDITIONS = [
  "Entrega del programa inicial de 3 a 4 días hábiles después de completar la evaluación y confirmar el pago.",
  "Seguimiento semanal.",
  "Ajustes de entrenamiento y alimentación según tu progreso.",
  "Videollamadas con cita previa.",
  "Atención por WhatsApp dentro del horario establecido.",
  "Renovación manual al finalizar cada periodo contratado.",
  "Los planes trimestrales y semestrales se liquidan por adelantado.",
  "El coaching es personal e intransferible.",
];

/** Asesoramiento: servicios de pago único. */
export const SINGLE = [
  {
    id: "rutina",
    label: "Rutina personalizada",
    price: 599,
    concept: "Rutina",
    items: [
      "Plan de entrenamiento adaptado a tus objetivos y nivel.",
      "Ejercicios, series, repeticiones y descansos.",
      "Organización de los días de entrenamiento.",
      "Indicaciones para progresar.",
    ],
  },
  {
    id: "nutricion",
    label: "Orientación nutricional",
    price: 599,
    concept: "Nutricion",
    items: [
      "Plan de alimentación personalizado.",
      "Distribución de comidas.",
      "Cantidades y macronutrientes.",
      "Alternativas de alimentos.",
    ],
  },
  {
    id: "combo",
    label: "Rutina + alimentación",
    price: 999,
    concept: "Rutina+Alimentacion",
    featured: true,
    items: [
      "Rutina de entrenamiento personalizada.",
      "Plan de alimentación personalizado.",
      "Organización integral de ambos programas.",
    ],
  },
  {
    id: "tecnica",
    label: "Análisis técnico",
    price: 299,
    concept: "Analisis tecnico",
    items: [
      "Revisión de videos de ejecución de ejercicios.",
      "Identificación de errores técnicos.",
      "Recomendaciones para mejorar la ejecución.",
    ],
  },
  {
    id: "consulta",
    label: "Consulta personalizada",
    price: 399,
    concept: "Consulta",
    items: [
      "Sesión individual de 30 minutos.",
      "Resolución de dudas.",
      "Orientación sobre entrenamiento y progresión.",
    ],
  },
];

export const mxn = (n) => `$${n.toLocaleString("es-MX", { maximumFractionDigits: 2 })}`;
