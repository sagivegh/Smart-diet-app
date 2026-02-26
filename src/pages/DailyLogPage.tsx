import { BookOpen, Trash2, Clock, Flame, Wheat, Drumstick, Droplets, RotateCcw } from 'lucide-react'
import { clsx } from 'clsx'
import { useDiet } from '../context/DietContext'
import { MacroProgress } from '../components/ui/MacroProgress'

const MACRO_CONFIGS = [
  { key: 'calories' as const, label: 'קלוריות', unit: 'קק״ל', color: 'bg-orange-400', textColor: 'text-orange-500', Icon: Flame },
  { key: 'carbs'    as const, label: 'פחמימות', unit: 'ג',    color: 'bg-blue-400',   textColor: 'text-blue-500',   Icon: Wheat },
  { key: 'protein'  as const, label: 'חלבון',   unit: 'ג',    color: 'bg-primary-500', textColor: 'text-primary-600', Icon: Drumstick },
  { key: 'fat'      as const, label: 'שומן',    unit: 'ג',    color: 'bg-purple-400', textColor: 'text-purple-500', Icon: Droplets },
]

function formatTime(date: Date): string {
  return date.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })
}

export default function DailyLogPage() {
  const { dailyLog, removeFoodItem, clearDailyLog, totalConsumed, dailyGoals } = useDiet()

  const today = new Date().toLocaleDateString('he-IL', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <BookOpen size={24} className="text-primary-500" />
            יומן יומי
          </h1>
          <p className="text-gray-500 mt-1 text-sm">{today}</p>
        </div>
        {dailyLog.length > 0 && (
          <button
            onClick={clearDailyLog}
            className="flex items-center gap-1.5 text-sm text-red-400 hover:text-red-600 transition-colors px-3 py-2 rounded-xl hover:bg-red-50"
          >
            <RotateCcw size={14} />
            נקה הכל
          </button>
        )}
      </div>

      {/* Macro Progress */}
      <div className="card space-y-4">
        <h2 className="font-bold text-gray-800">התקדמות יומית</h2>
        {MACRO_CONFIGS.map(({ key, label, unit, color }) => (
          <MacroProgress
            key={key}
            label={label}
            current={totalConsumed[key]}
            goal={dailyGoals[key]}
            unit={unit}
            color={color}
          />
        ))}
      </div>

      {/* Total Summary Cards */}
      <div className="grid grid-cols-4 gap-2">
        {MACRO_CONFIGS.map(({ key, label, unit, textColor, Icon }) => {
          const pct = Math.min(Math.round((totalConsumed[key] / dailyGoals[key]) * 100), 100)
          const over = totalConsumed[key] > dailyGoals[key]
          return (
            <div key={key} className={clsx('card text-center', over && 'border border-red-200 bg-red-50')}>
              <Icon size={18} className={clsx('mx-auto mb-1', over ? 'text-red-400' : textColor)} />
              <div className={clsx('font-bold text-lg', over ? 'text-red-600' : 'text-gray-900')}>
                {Math.round(totalConsumed[key])}
              </div>
              <div className="text-xs text-gray-500">{label}</div>
              <div className="text-xs text-gray-400">{unit}</div>
              <div className={clsx('text-xs font-semibold mt-1', over ? 'text-red-500' : 'text-gray-400')}>
                {over ? 'חרגת!' : `${pct}%`}
              </div>
            </div>
          )
        })}
      </div>

      {/* Food Items List */}
      <div className="card">
        <h2 className="font-bold text-gray-800 mb-4">
          מזונות שנצרכו היום ({dailyLog.length})
        </h2>

        {dailyLog.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <BookOpen size={48} className="mx-auto mb-3 opacity-20" />
            <p className="font-medium">אין פריטים ביומן</p>
            <p className="text-sm mt-1">נתח מאכל בדף הבית כדי להוסיף</p>
          </div>
        ) : (
          <div className="space-y-2">
            {dailyLog.map((item, idx) => {
              const factor = item.grams / 100
              return (
                <div
                  key={item.id}
                  className={clsx(
                    'flex items-center gap-3 p-3 rounded-xl transition-all hover:bg-gray-50',
                    idx !== dailyLog.length - 1 && 'border-b border-gray-50'
                  )}
                >
                  {/* Index badge */}
                  <div className="w-7 h-7 rounded-full bg-primary-100 text-primary-600 text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>

                  {/* Name & time */}
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-800 truncate">{item.nameHe}</div>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock size={10} />
                        {formatTime(item.timestamp)}
                      </span>
                      <span className="text-xs text-gray-400">{item.grams}ג</span>
                    </div>
                  </div>

                  {/* Macros */}
                  <div className="hidden sm:grid grid-cols-4 gap-2 text-center">
                    {MACRO_CONFIGS.map(({ key, unit, textColor }) => (
                      <div key={key} className="text-center">
                        <div className={clsx('text-xs font-bold', textColor)}>
                          {Math.round(item.nutrition[key] * factor)}
                        </div>
                        <div className="text-xs text-gray-400">{unit}</div>
                      </div>
                    ))}
                  </div>

                  {/* Calories (mobile) */}
                  <div className="sm:hidden text-center">
                    <div className="text-sm font-bold text-orange-500">
                      {Math.round(item.nutrition.calories * factor)}
                    </div>
                    <div className="text-xs text-gray-400">קק״ל</div>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeFoodItem(item.id)}
                    className="p-1.5 rounded-lg text-red-300 hover:bg-red-50 hover:text-red-500 transition-colors shrink-0"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
