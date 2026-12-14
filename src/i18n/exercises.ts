import type { Exercise } from "@/db/schema";

// Stable slugs let existing sessions use Spanish without rewriting the catalog.
const spanishNames: Record<string, string> = {
  "push-up": "Flexiones de brazos",
  "incline-push-up": "Flexiones inclinadas",
  "decline-push-up": "Flexiones declinadas",
  "diamond-push-up": "Flexiones diamante",
  "wide-push-up": "Flexiones con agarre amplio",
  "pull-up": "Dominadas",
  "inverted-row": "Remo invertido bajo una mesa",
  superman: "Supermán",
  "reverse-snow-angel": "Ángeles de nieve boca abajo",
  squat: "Sentadillas",
  lunge: "Zancadas",
  "jump-squat": "Sentadillas con salto",
  "wall-sit": "Sentadilla isométrica en pared",
  "bulgarian-split-squat": "Sentadilla búlgara con silla",
  "pistol-squat": "Sentadilla a una pierna",
  "glute-bridge": "Puente de glúteos",
  "single-leg-glute-bridge": "Puente de glúteos a una pierna",
  "calf-raise": "Elevaciones de talones",
  "step-up": "Subidas al escalón",
  plank: "Plancha",
  "side-plank": "Plancha lateral",
  "reverse-plank": "Plancha invertida",
  crunch: "Abdominales cortos",
  "bicycle-crunch": "Abdominales en bicicleta",
  "leg-raise": "Elevaciones de piernas",
  "mountain-climber": "Escaladores",
  "russian-twist": "Giros rusos",
  "hollow-hold": "Posición de barquito",
  "v-up": "Abdominales en V",
  "bird-dog": "Extensión alternada de brazo y pierna en cuadrupedia",
  "chair-tricep-dip": "Fondos de tríceps en silla",
  "pike-push-up": "Flexiones en pica",
  "wall-handstand-hold": "Parada de manos contra la pared",
  "jumping-jack": "Saltos de tijera",
  burpee: "Burpees",
  "high-knee": "Rodillas al pecho en el sitio",
  thruster: "Sentadilla con extensión de brazos",
};

export function exerciseName(
  exercise: Pick<Exercise, "slug" | "nameEn" | "nameTr"> | null,
  locale: string,
) {
  if (!exercise) return "—";
  if (locale === "tr") return exercise.nameTr;
  if (locale === "es") return spanishNames[exercise.slug] ?? exercise.nameEn;
  return exercise.nameEn;
}
