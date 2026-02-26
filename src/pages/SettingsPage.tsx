import { CheckCircle2, Flame, Wheat, Drumstick, Droplets } from 'lucide-react'
import { clsx } from 'clsx'
import { useDiet } from '../context/DietContext'
import { DIETS } from '../data/diets'
import { DietType } from '../types'

const MACRO_ICONS = [
  { key: 'calories' as const, label: 'קלוריות', unit: 'קק״ל', Icon: Flame, color: 'text-orange-500' },
  { key: 'carbs'    as const, label: 'פחמימות', unit: 'ג',    Icon: Wheat, color: 'text-blue-500' },
  { key: 'protein'  as const, label: 'חלבון',   unit: 'ג',    Icon: Drumstick, color: 'text-primary-600' },
  { key: 'fat'      as const, label: 'שומן',    unit: 'ג',    Icon: Droplets, color: 'text-purple-500' },
]

export default function SettingsPage() {
  const { selectedDiet, setSelectedDiet, dailyGoals } = useDiet()

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">הגדרות דיאטה</h1>
        <p className="text-gray-500 mt-1">בחר את סוג הדיאטה שלך כדי לקבל ניתוח מותאם אישית</p>
      </div>

      {/* Diet Cards */}
      <div className="space-y-3">
        {DIETS.map((diet) => {
          const isSelected = diet.id === selectedDiet
          return (
            <button
              key={diet.id}
              onClick={() => setSelectedDiet(diet.id as DietType)}
              className={clsx(
                'w-full text-right rounded-2xl border-2 transition-all duration-200 overflow-hidden group',
                isSelected
                  ? 'border-primary-400 shadow-md'
                  : 'border-gray-100 hover:border-gray-200 hover:shadow-sm bg-white'
              )}
            >
              <div className="flex items-stretch">
                {/* Gradient strip */}
                <div className={clsx('bg-gradient-to-b w-2 shrink-0', diet.color)} />

                {/* Content */}
                <div className="flex items-center gap-4 px-4 py-4 flex-1">
                  <div className="text-3xl">{diet.emoji}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900 text-lg">{diet.nameHe}</span>
                      <span className="text-sm text-gray-400">({diet.nameEn})</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-0.5 leading-snug">{diet.description}</p>
                    {/* Macro preview */}
                    <div className="flex flex-wrap gap-2 mt-2">
                      {MACRO_ICONS.map(({ key, label, unit, color }) => (
                        <span key={key} className={clsx('text-xs font-medium', color)}>
                          {label}: {diet.goals[key]}{unit}
                        </span>
                      ))}
                    </div>
                  </div>
                  {isSelected && (
                    <CheckCircle2 size={24} className="text-primary-500 shrink-0" />
                  )}
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Current Goals Summary */}
      <div className="card">
        <h2 className="font-bold text-gray-800 mb-4">יעדים יומיים ({DIETS.find(d => d.id === selectedDiet)?.nameHe})</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {MACRO_ICONS.map(({ key, label, unit, Icon, color }) => (
            <div key={key} className="text-center p-4 rounded-xl bg-gray-50">
              <Icon size={20} className={clsx('mx-auto mb-2', color)} />
              <div className="text-2xl font-bold text-gray-900">{dailyGoals[key]}</div>
              <div className="text-xs text-gray-500">{label}</div>
              <div className="text-xs text-gray-400">{unit}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 bg-primary-50 rounded-xl text-sm text-primary-700 text-center">
          💡 היעדים מחושבים על בסיס הדיאטה שנבחרה. ניתן להתאים אישית בגרסת PRO.
        </div>
      </div>
    </div>
  )
}
