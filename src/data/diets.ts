import { DietInfo } from '../types'

export const DIETS: DietInfo[] = [
  {
    id: 'keto',
    nameHe: 'קיטו',
    nameEn: 'Keto',
    emoji: '🥑',
    description: 'דיאטה עתירת שומן ודלת פחמימות המביאה את הגוף למצב קטוזיס',
    color: 'from-orange-400 to-red-500',
    goals: { calories: 1800, carbs: 25, protein: 120, fat: 150 },
  },
  {
    id: 'paleo',
    nameHe: 'פליאו',
    nameEn: 'Paleo',
    emoji: '🥩',
    description: 'דיאטה המבוססת על מזונות שאכלו אבות אבותינו לפני עידן החקלאות',
    color: 'from-amber-400 to-orange-500',
    goals: { calories: 2000, carbs: 100, protein: 150, fat: 100 },
  },
  {
    id: 'mediterranean',
    nameHe: 'ים תיכונית',
    nameEn: 'Mediterranean',
    emoji: '🫒',
    description: 'דיאטה בריאה המבוססת על מזון ים תיכוני עשיר בירקות, דגים ושמן זית',
    color: 'from-blue-400 to-cyan-500',
    goals: { calories: 2200, carbs: 250, protein: 110, fat: 80 },
  },
  {
    id: 'vegan',
    nameHe: 'טבעונית',
    nameEn: 'Vegan',
    emoji: '🌱',
    description: 'דיאטה צמחית מלאה ללא כל מוצרי חי',
    color: 'from-green-400 to-emerald-500',
    goals: { calories: 2000, carbs: 270, protein: 80, fat: 65 },
  },
  {
    id: 'vegetarian',
    nameHe: 'צמחונית',
    nameEn: 'Vegetarian',
    emoji: '🥦',
    description: 'דיאטה ללא בשר הכוללת מוצרי חלב וביצים',
    color: 'from-lime-400 to-green-500',
    goals: { calories: 2100, carbs: 260, protein: 90, fat: 70 },
  },
]

export const getDietById = (id: string): DietInfo | undefined =>
  DIETS.find((d) => d.id === id)
