import { AnalysisResult, DietType } from '../types'

// Mock food database for analysis
const MOCK_FOODS: Array<Omit<AnalysisResult, 'id' | 'suitableForDiet' | 'dietFeedback'> & { vetoFor: DietType[] }> = [
  {
    name: 'Avocado Toast',
    nameHe: 'טוסט אבוקדו',
    description: 'לחם כוסמין קלוי עם אבוקדו, ביצת עין ועגבנייה',
    nutrition: { calories: 380, carbs: 34, protein: 14, fat: 22 },
    tags: ['breakfast', 'vegetarian'],
    vetoFor: ['keto', 'paleo'],
  },
  {
    name: 'Grilled Salmon',
    nameHe: 'סלמון על הגריל',
    description: 'פילה סלמון אטלנטי צלוי עם לימון ועשבי תיבול',
    nutrition: { calories: 310, carbs: 0, protein: 42, fat: 16 },
    tags: ['dinner', 'high-protein', 'omega-3'],
    vetoFor: ['vegan', 'vegetarian'],
  },
  {
    name: 'Greek Salad',
    nameHe: 'סלט יווני',
    description: 'מלפפון, עגבניה, זיתים, גבינת פטה ושמן זית',
    nutrition: { calories: 220, carbs: 12, protein: 8, fat: 18 },
    tags: ['lunch', 'mediterranean'],
    vetoFor: ['vegan'],
  },
  {
    name: 'Beef Burger',
    nameHe: 'המבורגר בקר',
    description: 'קציצת בקר עסיסית עם ירקות בלחמנייה',
    nutrition: { calories: 550, carbs: 42, protein: 32, fat: 28 },
    tags: ['lunch', 'fast-food'],
    vetoFor: ['vegan', 'vegetarian', 'keto', 'mediterranean'],
  },
  {
    name: 'Vegan Buddha Bowl',
    nameHe: 'בודהה בול טבעוני',
    description: 'קינואה, גרגרי חומוס, ירקות צלויים, רוטב טחינה',
    nutrition: { calories: 420, carbs: 58, protein: 18, fat: 14 },
    tags: ['lunch', 'vegan', 'wholesome'],
    vetoFor: ['keto'],
  },
  {
    name: 'Cheese Pizza',
    nameHe: 'פיצה גבינה',
    description: 'בצק דק, רוטב עגבניות, גבינת מוצרלה',
    nutrition: { calories: 480, carbs: 52, protein: 20, fat: 22 },
    tags: ['dinner', 'italian'],
    vetoFor: ['vegan', 'keto', 'paleo'],
  },
  {
    name: 'Keto Egg Bowl',
    nameHe: 'קערת ביצים קיטו',
    description: 'ביצים מקושקשות, בייקון, אבוקדו וגבינה',
    nutrition: { calories: 520, carbs: 4, protein: 30, fat: 44 },
    tags: ['breakfast', 'keto', 'low-carb'],
    vetoFor: ['vegan', 'vegetarian'],
  },
  {
    name: 'Fruit Smoothie',
    nameHe: 'שייק פירות',
    description: 'בננה, תות, אוכמניות ומיץ תפוז טרי',
    nutrition: { calories: 180, carbs: 42, protein: 3, fat: 1 },
    tags: ['breakfast', 'vegan', 'sweet'],
    vetoFor: ['keto'],
  },
]

function getDietFeedback(suitable: boolean, diet: DietType, _foodName: string): string {
  const dietNames: Record<DietType, string> = {
    keto: 'קיטו',
    paleo: 'פליאו',
    mediterranean: 'ים תיכונית',
    vegan: 'טבעונות',
    vegetarian: 'צמחונות',
  }

  if (suitable) {
    return `מתאים לדיאטת ${dietNames[diet]} ✓`
  }
  return `לא מתאים לדיאטת ${dietNames[diet]} – נמצאו מרכיבים אסורים`
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function analyzeFood(
  _input: File | string,
  dietMode: DietType
): Promise<AnalysisResult> {
  // Simulate network delay (1.5 – 2.5 seconds)
  await sleep(1500 + Math.random() * 1000)

  // Pick a random mock food
  const mock = MOCK_FOODS[Math.floor(Math.random() * MOCK_FOODS.length)]
  const suitableForDiet = !mock.vetoFor.includes(dietMode)

  return {
    id: `analysis-${Date.now()}`,
    name: mock.name,
    nameHe: mock.nameHe,
    description: mock.description,
    nutrition: mock.nutrition,
    suitableForDiet,
    dietFeedback: getDietFeedback(suitableForDiet, dietMode, mock.nameHe),
    tags: mock.tags,
  }
}

export async function analyzeFoodByText(
  text: string,
  dietMode: DietType
): Promise<AnalysisResult> {
  await sleep(1200 + Math.random() * 800)

  // Try to match text against food names
  const lowerText = text.toLowerCase()
  let matched = MOCK_FOODS.find(
    (f) =>
      f.nameHe.includes(text) ||
      f.name.toLowerCase().includes(lowerText) ||
      f.tags.some((t) => t.includes(lowerText))
  )

  if (!matched) {
    matched = MOCK_FOODS[Math.floor(Math.random() * MOCK_FOODS.length)]
  }

  const suitableForDiet = !matched.vetoFor.includes(dietMode)

  return {
    id: `analysis-${Date.now()}`,
    name: matched.name,
    nameHe: matched.nameHe,
    description: matched.description,
    nutrition: matched.nutrition,
    suitableForDiet,
    dietFeedback: getDietFeedback(suitableForDiet, dietMode, matched.nameHe),
    tags: matched.tags,
  }
}
