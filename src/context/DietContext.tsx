import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import { DietType, FoodItem, WeightEntry, MacroGoals } from '../types'
import { DIETS } from '../data/diets'

interface DietContextValue {
  selectedDiet: DietType
  setSelectedDiet: (diet: DietType) => void
  dailyGoals: MacroGoals
  dailyLog: FoodItem[]
  addFoodItem: (item: Omit<FoodItem, 'id' | 'timestamp'>) => void
  removeFoodItem: (id: string) => void
  clearDailyLog: () => void
  weightLog: WeightEntry[]
  addWeightEntry: (entry: Omit<WeightEntry, 'id'>) => void
  removeWeightEntry: (id: string) => void
  totalConsumed: MacroGoals
}

const DietContext = createContext<DietContextValue | undefined>(undefined)

function calcTotals(items: FoodItem[]): MacroGoals {
  return items.reduce(
    (acc, item) => {
      const factor = item.grams / 100
      return {
        calories: acc.calories + item.nutrition.calories * factor,
        carbs:    acc.carbs    + item.nutrition.carbs    * factor,
        protein:  acc.protein  + item.nutrition.protein  * factor,
        fat:      acc.fat      + item.nutrition.fat      * factor,
      }
    },
    { calories: 0, carbs: 0, protein: 0, fat: 0 }
  )
}

// Seed mock weight log
const MOCK_WEIGHT_LOG: WeightEntry[] = [
  { id: 'w1', date: '2026-01-01', weight: 82.5 },
  { id: 'w2', date: '2026-01-08', weight: 81.8 },
  { id: 'w3', date: '2026-01-15', weight: 81.0 },
  { id: 'w4', date: '2026-01-22', weight: 80.3 },
  { id: 'w5', date: '2026-01-29', weight: 79.9 },
  { id: 'w6', date: '2026-02-05', weight: 79.2 },
  { id: 'w7', date: '2026-02-12', weight: 78.7 },
  { id: 'w8', date: '2026-02-19', weight: 78.1 },
]

export function DietProvider({ children }: { children: ReactNode }) {
  const [selectedDiet, setSelectedDietState] = useState<DietType>('mediterranean')
  const [dailyLog, setDailyLog] = useState<FoodItem[]>([])
  const [weightLog, setWeightLog] = useState<WeightEntry[]>(MOCK_WEIGHT_LOG)

  const dailyGoals = DIETS.find((d) => d.id === selectedDiet)!.goals

  const setSelectedDiet = useCallback((diet: DietType) => {
    setSelectedDietState(diet)
  }, [])

  const addFoodItem = useCallback((item: Omit<FoodItem, 'id' | 'timestamp'>) => {
    const newItem: FoodItem = {
      ...item,
      id: `food-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      timestamp: new Date(),
    }
    setDailyLog((prev) => [...prev, newItem])
  }, [])

  const removeFoodItem = useCallback((id: string) => {
    setDailyLog((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const clearDailyLog = useCallback(() => setDailyLog([]), [])

  const addWeightEntry = useCallback((entry: Omit<WeightEntry, 'id'>) => {
    const newEntry: WeightEntry = {
      ...entry,
      id: `w-${Date.now()}`,
    }
    setWeightLog((prev) =>
      [...prev, newEntry].sort((a, b) => a.date.localeCompare(b.date))
    )
  }, [])

  const removeWeightEntry = useCallback((id: string) => {
    setWeightLog((prev) => prev.filter((e) => e.id !== id))
  }, [])

  const totalConsumed = calcTotals(dailyLog)

  return (
    <DietContext.Provider
      value={{
        selectedDiet,
        setSelectedDiet,
        dailyGoals,
        dailyLog,
        addFoodItem,
        removeFoodItem,
        clearDailyLog,
        weightLog,
        addWeightEntry,
        removeWeightEntry,
        totalConsumed,
      }}
    >
      {children}
    </DietContext.Provider>
  )
}

export function useDiet(): DietContextValue {
  const ctx = useContext(DietContext)
  if (!ctx) throw new Error('useDiet must be used within DietProvider')
  return ctx
}
