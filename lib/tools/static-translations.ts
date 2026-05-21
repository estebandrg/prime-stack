type LocaleDict = Record<string, string>

const optionLabels: Record<string, LocaleDict> = {
  es: {
    "moderate (1.6g/kg) — general fitness": "Moderado (1.6g/kg) — fitness general",
    "high (2.0g/kg) — cutting / strength": "Alto (2.0g/kg) — definición / fuerza",
    "very high (2.4g/kg) — bodybuilding": "Muy alto (2.4g/kg) — culturismo",
    "general health (1.6g/kg)": "Salud general (1.6g/kg)",
    "cutting / strength (2.0g/kg)": "Definición / fuerza (2.0g/kg)",
    "bodybuilding (2.4g/kg)": "Culturismo (2.4g/kg)",
  },
  pt: {
    "moderate (1.6g/kg) — general fitness": "Moderado (1.6g/kg) — fitness geral",
    "high (2.0g/kg) — cutting / strength": "Alto (2.0g/kg) — cutting / força",
    "very high (2.4g/kg) — bodybuilding": "Muito alto (2.4g/kg) — musculação",
    "general health (1.6g/kg)": "Saúde geral (1.6g/kg)",
    "cutting / strength (2.0g/kg)": "Cutting / força (2.0g/kg)",
    "bodybuilding (2.4g/kg)": "Musculação (2.4g/kg)",
  },
}

const formulaDescriptions: Record<string, LocaleDict> = {
  es: {
    "Uses the Deurenberg BMI-based formula. For precise results use DEXA scan or calipers.":
      "Usa la fórmula de Deurenberg basada en IMC. Para resultados precisos usá DEXA o calibradores.",
    "Uses the Boer formula. Lean body mass includes all non-fat tissue: muscle, bone, organs and water.":
      "Usa la fórmula de Boer. La masa magra incluye todo el tejido no graso: músculo, huesos, órganos y agua.",
    "Higher protein intake supports muscle growth, recovery, and satiety. Distribute evenly across 3–4 meals.":
      "Mayor ingesta de proteínas favorece el músculo, la recuperación y la saciedad. Distribuí en 3–4 comidas.",
    "Based on 35ml per kg of bodyweight + 500ml per active day. Increase intake in hot climates.":
      "Basado en 35ml por kg de peso + 500ml por día activo. Aumentar en climas cálidos.",
    "A 500 kcal daily deficit equals ~0.5kg of fat loss per week. Do not go below 1,200 kcal/day.":
      "Un déficit de 500 kcal diarias equivale a ~0.5kg de grasa por semana. No bajar de 1.200 kcal/día.",
    "A 200–300 kcal surplus minimizes fat gain while supporting muscle growth. Bigger surpluses gain more fat.":
      "Un superávit de 200–300 kcal minimiza la grasa acumulada mientras apoya el crecimiento muscular.",
    "Maintain a high protein intake and continue resistance training to preserve muscle during a cut.":
      "Mantené alta la proteína y continuá el entrenamiento de fuerza para preservar músculo en definición.",
    "These estimates are based on the Mifflin-St Jeor Equation, the most accurate widely accepted formula for calculating BMR.":
      "Estimaciones basadas en la Ecuación de Mifflin-St Jeor, la fórmula más aceptada para calcular la TMB.",
    "During the fasting window only water, black coffee and plain tea are allowed. Break your fast with protein.":
      "Durante el ayuno solo se permite agua, café negro y té sin azúcar. Rompe el ayuno con proteína.",
    "Each sleep cycle is ~90 minutes. Waking between cycles reduces grogginess. Assumes 15 min to fall asleep.":
      "Cada ciclo de sueño dura ~90 min. Despertar entre ciclos reduce el aturdimiento. Asume 15 min para dormirse.",
    "Each sleep cycle is ~90 minutes. Going to bed at these times helps you wake up naturally between cycles.":
      "Cada ciclo de sueño dura ~90 min. Dormirte a estas horas te ayuda a despertar naturalmente entre ciclos.",
    "MET values: Easy leisure = 5, Moderate = 8, High intensity = 12. 1kg of fat ≈ 7,700 kcal.":
      "Valores MET: Leve = 5, Moderado = 8, Intenso = 12. 1kg de grasa ≈ 7.700 kcal.",
    "Based on an average stride length of 76cm. Actual calories vary with terrain, pace, and fitness level.":
      "Basado en una zancada promedio de 76cm. Las calorías varían con terreno, ritmo y condición física.",
    "A 5:00/km pace equals 12 km/h. A sub-4:00/km is competitive amateur level.":
      "Un ritmo de 5:00/km equivale a 12 km/h. Un sub-4:00/km es nivel amateur competitivo.",
  },
  pt: {
    "Uses the Deurenberg BMI-based formula. For precise results use DEXA scan or calipers.":
      "Usa a fórmula de Deurenberg baseada no IMC. Para resultados precisos use DEXA ou adipômetro.",
    "Uses the Boer formula. Lean body mass includes all non-fat tissue: muscle, bone, organs and water.":
      "Usa a fórmula de Boer. A massa magra inclui todo o tecido não gorduroso: músculo, ossos, órgãos e água.",
    "Higher protein intake supports muscle growth, recovery, and satiety. Distribute evenly across 3–4 meals.":
      "Maior ingestão de proteínas apoia o crescimento muscular, recuperação e saciedade. Distribua em 3–4 refeições.",
    "Based on 35ml per kg of bodyweight + 500ml per active day. Increase intake in hot climates.":
      "Baseado em 35ml por kg de peso + 500ml por dia ativo. Aumente em climas quentes.",
    "A 500 kcal daily deficit equals ~0.5kg of fat loss per week. Do not go below 1,200 kcal/day.":
      "Um déficit de 500 kcal diárias equivale a ~0,5kg de gordura por semana. Não fique abaixo de 1.200 kcal/dia.",
    "A 200–300 kcal surplus minimizes fat gain while supporting muscle growth. Bigger surpluses gain more fat.":
      "Um superávit de 200–300 kcal minimiza o ganho de gordura enquanto apoia o crescimento muscular.",
    "Maintain a high protein intake and continue resistance training to preserve muscle during a cut.":
      "Mantenha alta ingestão de proteínas e continue o treino de força para preservar músculo no cutting.",
    "These estimates are based on the Mifflin-St Jeor Equation, the most accurate widely accepted formula for calculating BMR.":
      "Estimativas baseadas na Equação de Mifflin-St Jeor, a fórmula mais aceita para calcular a TMB.",
    "During the fasting window only water, black coffee and plain tea are allowed. Break your fast with protein.":
      "Durante o jejum apenas água, café preto e chá sem açúcar são permitidos. Quebre o jejum com proteína.",
    "Each sleep cycle is ~90 minutes. Waking between cycles reduces grogginess. Assumes 15 min to fall asleep.":
      "Cada ciclo de sono dura ~90 min. Acordar entre ciclos reduz o atordoamento. Assume 15 min para adormecer.",
    "Each sleep cycle is ~90 minutes. Going to bed at these times helps you wake up naturally between cycles.":
      "Cada ciclo de sono dura ~90 min. Dormir nesses horários ajuda você a acordar naturalmente entre ciclos.",
    "MET values: Easy leisure = 5, Moderate = 8, High intensity = 12. 1kg of fat ≈ 7,700 kcal.":
      "Valores MET: Fácil = 5, Moderado = 8, Intenso = 12. 1kg de gordura ≈ 7.700 kcal.",
    "Based on an average stride length of 76cm. Actual calories vary with terrain, pace, and fitness level.":
      "Baseado em passada média de 76cm. As calorias variam com terreno, pace e condicionamento físico.",
    "A 5:00/km pace equals 12 km/h. A sub-4:00/km is competitive amateur level.":
      "Um pace de 5:00/km equivale a 12 km/h. Sub-4:00/km é nível amador competitivo.",
  },
}

export function getStaticOptionLabel(label: string, locale: string): string {
  return optionLabels[locale]?.[label.toLowerCase()] ?? label
}

export function getStaticFormulaDesc(desc: string, locale: string): string {
  return formulaDescriptions[locale]?.[desc] ?? desc
}
