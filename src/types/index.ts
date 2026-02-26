// Diet types
export type DietType = 'keto' | 'paleo' | 'mediterranean' | 'vegan' | 'vegetarian'

export interface DietInfo {
  id: DietType
  nameHe: string
  nameEn: string
  emoji: string
  description: string
  color: string
  goals: MacroGoals
}

export interface MacroGoals {
  calories: number
  carbs: number     // grams
  protein: number   // grams
  fat: number       // grams
}

// Food / Analysis types
export interface NutritionInfo {
  calories: number
  carbs: number
  protein: number
  fat: number
}

export interface FoodItem {
  id: string
  name: string
  nameHe: string
  nutrition: NutritionInfo  // per 100g
  grams: number
  timestamp: Date
  imageUrl?: string
}

export interface AnalysisResult {
  id: string
  name: string
  nameHe: string
  description: string
  nutrition: NutritionInfo
  suitableForDiet: boolean
  dietFeedback: string
  imageUrl?: string
  tags: string[]
}

// Weight log
export interface WeightEntry {
  id: string
  date: string   // ISO date string
  weight: number // kg
  note?: string
}

// Ingredient for calculator
export interface Ingredient {
  id: string
  nameHe: string
  nameEn: string
  nutritionPer100g: NutritionInfo
  defaultGrams: number
}
