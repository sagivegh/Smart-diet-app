import { useState, useMemo } from 'react'
import { Search, Plus, Minus, Trash2, Calculator } from 'lucide-react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { clsx } from 'clsx'
import { INGREDIENTS } from '../data/ingredients'
import { Ingredient, NutritionInfo } from '../types'
import { useDiet } from '../context/DietContext'

interface SelectedIngredient extends Ingredient {
  grams: number
}

const COLORS = ['#3b82f6', '#22c55e', '#a855f7', '#f97316']
const MACRO_KEYS = ['carbs', 'protein', 'fat'] as const
const MACRO_LABELS: Record<string, string> = { carbs: 'פחמימות', protein: 'חלבון', fat: 'שומן' }

function calcNutrition(items: SelectedIngredient[]): NutritionInfo {
  return items.reduce(
    (acc, item) => {
      const f = item.grams / 100
      return {
        calories: acc.calories + item.nutritionPer100g.calories * f,
        carbs:    acc.carbs    + item.nutritionPer100g.carbs    * f,
        protein:  acc.protein  + item.nutritionPer100g.protein  * f,
        fat:      acc.fat      + item.nutritionPer100g.fat      * f,
      }
    },
    { calories: 0, carbs: 0, protein: 0, fat: 0 }
  )
}

export default function CalculatorPage() {
  const { addFoodItem } = useDiet()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<SelectedIngredient[]>([])
  const [addedMsg, setAddedMsg] = useState(false)

  const filtered = useMemo(() =>
    INGREDIENTS.filter(
      (ing) =>
        ing.nameHe.includes(search) ||
        ing.nameEn.toLowerCase().includes(search.toLowerCase())
    ),
    [search]
  )

  const addIngredient = (ing: Ingredient) => {
    setSelected((prev) => {
      if (prev.find((i) => i.id === ing.id)) return prev
      return [...prev, { ...ing, grams: ing.defaultGrams }]
    })
  }

  const removeIngredient = (id: string) => {
    setSelected((prev) => prev.filter((i) => i.id !== id))
  }

  const changeGrams = (id: string, delta: number) => {
    setSelected((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, grams: Math.max(5, i.grams + delta) } : i
      )
    )
  }

  const setGrams = (id: string, val: string) => {
    const num = parseInt(val, 10)
    if (!isNaN(num) && num > 0) {
      setSelected((prev) => prev.map((i) => (i.id === id ? { ...i, grams: num } : i)))
    }
  }

  const totals = useMemo(() => calcNutrition(selected), [selected])

  const pieData = MACRO_KEYS.map((key) => ({
    name: MACRO_LABELS[key],
    value: Math.round(totals[key]),
  })).filter((d) => d.value > 0)

  const handleAddAll = () => {
    selected.forEach((item) => {
      addFoodItem({
        name: item.nameEn,
        nameHe: item.nameHe,
        nutrition: item.nutritionPer100g,
        grams: item.grams,
      })
    })
    setAddedMsg(true)
    setTimeout(() => setAddedMsg(false), 2500)
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Calculator size={24} className="text-primary-500" />
          מחשבון תזונה
        </h1>
        <p className="text-gray-500 mt-1">הוסף מרכיבים וחשב את הערכים התזונתיים</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Ingredient Search */}
        <div className="card space-y-3">
          <h2 className="font-bold text-gray-800">בחר מרכיבים</h2>
          <div className="relative">
            <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="חפש מרכיב..."
              className="input-field pr-10"
            />
          </div>
          <div className="space-y-1.5 max-h-72 overflow-y-auto">
            {filtered.map((ing) => {
              const isAdded = selected.some((s) => s.id === ing.id)
              return (
                <button
                  key={ing.id}
                  onClick={() => addIngredient(ing)}
                  disabled={isAdded}
                  className={clsx(
                    'w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-right transition-all',
                    isAdded
                      ? 'bg-primary-50 text-primary-700 cursor-default'
                      : 'hover:bg-gray-50 text-gray-700 cursor-pointer'
                  )}
                >
                  <div>
                    <span className="font-medium text-sm">{ing.nameHe}</span>
                    <span className="text-xs text-gray-400 mr-1.5">{ing.nameEn}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span>{ing.nutritionPer100g.calories} קק״ל/100ג</span>
                    {isAdded ? (
                      <span className="text-primary-500 font-semibold">✓</span>
                    ) : (
                      <Plus size={14} className="text-gray-400" />
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Selected Ingredients */}
        <div className="card space-y-3">
          <h2 className="font-bold text-gray-800">מרכיבים שנבחרו ({selected.length})</h2>
          {selected.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <Calculator size={40} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">הוסף מרכיבים מהרשימה</p>
            </div>
          ) : (
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {selected.map((item) => (
                <div key={item.id} className="flex items-center gap-2 p-2.5 bg-gray-50 rounded-xl">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm text-gray-800 truncate">{item.nameHe}</div>
                    <div className="text-xs text-gray-400">
                      {Math.round(item.nutritionPer100g.calories * item.grams / 100)} קק״ל
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => changeGrams(item.id, -10)}
                      className="p-1 rounded-lg text-gray-400 hover:bg-gray-200 hover:text-gray-600"
                    >
                      <Minus size={12} />
                    </button>
                    <input
                      type="number"
                      value={item.grams}
                      onChange={(e) => setGrams(item.id, e.target.value)}
                      className="w-14 text-center text-sm font-semibold border border-gray-200 rounded-lg py-1 focus:outline-none focus:ring-1 focus:ring-primary-400"
                    />
                    <span className="text-xs text-gray-400">ג</span>
                    <button
                      onClick={() => changeGrams(item.id, 10)}
                      className="p-1 rounded-lg text-gray-400 hover:bg-gray-200 hover:text-gray-600"
                    >
                      <Plus size={12} />
                    </button>
                    <button
                      onClick={() => removeIngredient(item.id)}
                      className="p-1 rounded-lg text-red-300 hover:bg-red-50 hover:text-red-500 mr-1"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      {selected.length > 0 && (
        <div className="card">
          <h2 className="font-bold text-gray-800 mb-4">סיכום תזונתי</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            {/* Pie Chart */}
            <div style={{ height: 220 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => [`${v}ג`, '']} />
                  <Legend
                    formatter={(value) => (
                      <span className="text-xs text-gray-600">{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Totals */}
            <div className="space-y-3">
              <div className="text-center p-4 rounded-xl bg-orange-50">
                <div className="text-3xl font-bold text-orange-600">{Math.round(totals.calories)}</div>
                <div className="text-sm text-orange-500">קלוריות סה״כ</div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                {MACRO_KEYS.map((key, i) => (
                  <div key={key} className="p-2 rounded-xl bg-gray-50">
                    <div className="font-bold" style={{ color: COLORS[i] }}>{Math.round(totals[key])}</div>
                    <div className="text-xs text-gray-500">{MACRO_LABELS[key]}</div>
                    <div className="text-xs text-gray-400">ג</div>
                  </div>
                ))}
              </div>
              <button
                onClick={handleAddAll}
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                <Plus size={16} />
                הוסף הכל ליומן
              </button>
              {addedMsg && (
                <div className="text-center text-sm text-primary-600 font-semibold">✓ נוסף ליומן!</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
