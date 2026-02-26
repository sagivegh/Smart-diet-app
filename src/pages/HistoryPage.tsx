import { History, TrendingDown, Award, Calendar } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts'

// Mock weekly history data
const WEEKLY_DATA = [
  { day: 'ראש',  calories: 1850, carbs: 180, protein: 110, fat: 75 },
  { day: 'ב׳',   calories: 2100, carbs: 210, protein: 125, fat: 85 },
  { day: 'ג׳',   calories: 1650, carbs: 160, protein: 105, fat: 65 },
  { day: 'ד׳',   calories: 1950, carbs: 200, protein: 115, fat: 72 },
  { day: 'ה׳',   calories: 2200, carbs: 230, protein: 130, fat: 90 },
  { day: 'ו׳',   calories: 1800, carbs: 175, protein: 100, fat: 70 },
  { day: 'שבת',  calories: 2350, carbs: 245, protein: 120, fat: 95 },
]

const ACHIEVEMENTS = [
  { emoji: '🔥', label: '7 ימים ברצף', desc: 'שמרת על היעדים שלך שבוע שלם', color: 'from-orange-400 to-red-400' },
  { emoji: '💪', label: 'מאה גרם חלבון', desc: 'הגעת ליעד החלבון 3 ימים ברצף', color: 'from-primary-400 to-emerald-500' },
  { emoji: '⚖️', label: 'ירידה של 2 ק״ג', desc: 'ירדת 2 ק״ג בחודש האחרון', color: 'from-blue-400 to-cyan-400' },
  { emoji: '🥗', label: 'שמירה על הדיאטה', desc: '90% מהמזון תאם לדיאטה שנבחרה', color: 'from-lime-400 to-green-500' },
]

export default function HistoryPage() {
  const avgCalories = Math.round(WEEKLY_DATA.reduce((s, d) => s + d.calories, 0) / WEEKLY_DATA.length)

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <History size={24} className="text-primary-500" />
          היסטוריה
        </h1>
        <p className="text-gray-500 mt-1">סקירת ביצועי התזונה שלך</p>
      </div>

      {/* Weekly Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card text-center">
          <div className="text-2xl font-bold text-orange-500">{avgCalories}</div>
          <div className="text-xs text-gray-500 mt-0.5">קלוריות ממוצע</div>
          <div className="text-xs text-gray-400">ביום</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-500 flex items-center justify-center gap-1">
            <TrendingDown size={20} />
            2.4
          </div>
          <div className="text-xs text-gray-500 mt-0.5">ירידה במשקל</div>
          <div className="text-xs text-gray-400">ק״ג החודש</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-yellow-500">87%</div>
          <div className="text-xs text-gray-500 mt-0.5">עמידה ביעדים</div>
          <div className="text-xs text-gray-400">השבוע</div>
        </div>
      </div>

      {/* Weekly Calories Bar Chart */}
      <div className="card">
        <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Calendar size={18} className="text-primary-500" />
          קלוריות השבוע
        </h2>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={WEEKLY_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip
                formatter={(v, name) => [`${v}`, name]}
                contentStyle={{ fontFamily: 'inherit', fontSize: 12, direction: 'rtl' }}
              />
              <Bar dataKey="calories" name="קלוריות" fill="#f97316" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Weekly Macros Chart */}
      <div className="card">
        <h2 className="font-bold text-gray-800 mb-4">פירוט מאקרו שבועי</h2>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={WEEKLY_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ fontFamily: 'inherit', fontSize: 12, direction: 'rtl' }} />
              <Legend
                formatter={(val) => <span className="text-xs">{val}</span>}
              />
              <Bar dataKey="carbs"   name="פחמימות" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
              <Bar dataKey="protein" name="חלבון"   stackId="a" fill="#22c55e" />
              <Bar dataKey="fat"     name="שומן"    stackId="a" fill="#a855f7" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Achievements */}
      <div className="card">
        <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Award size={18} className="text-yellow-500" />
          הישגים
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ACHIEVEMENTS.map((a) => (
            <div
              key={a.label}
              className={`bg-gradient-to-r text-white rounded-xl p-4 flex items-center gap-3 ${a.color}`}
            >
              <span className="text-3xl">{a.emoji}</span>
              <div>
                <div className="font-bold text-sm">{a.label}</div>
                <div className="text-xs opacity-85 mt-0.5">{a.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
