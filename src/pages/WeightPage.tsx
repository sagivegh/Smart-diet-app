import { useState } from 'react'
import { Scale, Plus, Trash2, TrendingDown, TrendingUp, Minus } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts'
import { useDiet } from '../context/DietContext'

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('he-IL', { day: 'numeric', month: 'short' })
}

export default function WeightPage() {
  const { weightLog, addWeightEntry, removeWeightEntry } = useDiet()
  const [weight, setWeight] = useState('')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  const handleAdd = () => {
    const w = parseFloat(weight)
    if (isNaN(w) || w < 20 || w > 300) {
      setError('אנא הכנס משקל תקין (20-300 ק״ג)')
      return
    }
    addWeightEntry({ date, weight: w, note: note || undefined })
    setWeight('')
    setNote('')
    setError('')
  }

  // Chart data (last 10 entries)
  const chartData = weightLog.slice(-10).map((e) => ({
    date: formatDate(e.date),
    משקל: e.weight,
  }))

  const latest = weightLog[weightLog.length - 1]
  const previous = weightLog[weightLog.length - 2]
  const diff = latest && previous ? latest.weight - previous.weight : null

  const minWeight = Math.min(...weightLog.map((e) => e.weight))
  const maxWeight = Math.max(...weightLog.map((e) => e.weight))
  const avgWeight = weightLog.length > 0
    ? (weightLog.reduce((s, e) => s + e.weight, 0) / weightLog.length).toFixed(1)
    : '—'

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Scale size={24} className="text-primary-500" />
          יומן משקל
        </h1>
        <p className="text-gray-500 mt-1">עקוב אחר המשקל שלך לאורך זמן</p>
      </div>

      {/* Stats */}
      {weightLog.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          <div className="card text-center">
            <div className="text-2xl font-bold text-primary-600">{latest?.weight}</div>
            <div className="text-xs text-gray-500 mt-0.5">משקל נוכחי (ק״ג)</div>
            {diff !== null && (
              <div className={`flex items-center justify-center gap-1 mt-1 text-xs font-semibold ${diff < 0 ? 'text-green-500' : diff > 0 ? 'text-red-500' : 'text-gray-400'}`}>
                {diff < 0 ? <TrendingDown size={12} /> : diff > 0 ? <TrendingUp size={12} /> : <Minus size={12} />}
                {diff < 0 ? '' : '+'}{diff?.toFixed(1)} ק״ג
              </div>
            )}
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-green-600">{minWeight}</div>
            <div className="text-xs text-gray-500 mt-0.5">מינימום (ק״ג)</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-gray-600">{avgWeight}</div>
            <div className="text-xs text-gray-500 mt-0.5">ממוצע (ק״ג)</div>
          </div>
        </div>
      )}

      {/* Add Entry Form */}
      <div className="card">
        <h2 className="font-bold text-gray-800 mb-4">הוסף שקילה חדשה</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">תאריך</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="input-field"
              max={new Date().toISOString().slice(0, 10)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">משקל (ק״ג)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => { setWeight(e.target.value); setError('') }}
              placeholder="לדוג׳ 75.5"
              step="0.1"
              min="20"
              max="300"
              className="input-field"
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            />
          </div>
        </div>
        <div className="mt-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">הערה (אופציונלי)</label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="לדוג׳ לאחר אימון, בוקר בצום..."
            className="input-field"
          />
        </div>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        <button
          onClick={handleAdd}
          className="w-full mt-4 btn-primary flex items-center justify-center gap-2"
        >
          <Plus size={16} />
          הוסף שקילה
        </button>
      </div>

      {/* Chart */}
      {chartData.length > 1 && (
        <div className="card">
          <h2 className="font-bold text-gray-800 mb-4">גרף משקל</h2>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis
                  domain={[
                    Math.floor(minWeight - 1),
                    Math.ceil(maxWeight + 1),
                  ]}
                  tick={{ fontSize: 11 }}
                  unit=" ק"
                />
                <Tooltip
                  formatter={(v) => [`${v} ק״ג`, 'משקל']}
                  contentStyle={{ fontFamily: 'inherit', fontSize: 12, direction: 'rtl' }}
                />
                <ReferenceLine y={parseFloat(avgWeight as string)} stroke="#94a3b8" strokeDasharray="4 4" label={{ value: 'ממוצע', position: 'insideTopRight', fontSize: 10 }} />
                <Line
                  type="monotone"
                  dataKey="משקל"
                  stroke="#22c55e"
                  strokeWidth={2.5}
                  dot={{ fill: '#22c55e', strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 6, fill: '#16a34a' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Weight Log Table */}
      <div className="card">
        <h2 className="font-bold text-gray-800 mb-4">היסטוריית שקילות ({weightLog.length})</h2>
        {weightLog.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <Scale size={40} className="mx-auto mb-2 opacity-20" />
            <p>אין שקילות עדיין</p>
          </div>
        ) : (
          <div className="space-y-1">
            {[...weightLog].reverse().map((entry, idx) => {
              const isLatest = idx === 0
              return (
                <div
                  key={entry.id}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl ${isLatest ? 'bg-primary-50' : 'hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-3">
                    {isLatest && (
                      <span className="text-xs bg-primary-100 text-primary-600 px-2 py-0.5 rounded-full font-semibold">
                        אחרון
                      </span>
                    )}
                    <div>
                      <span className="text-sm font-medium text-gray-700">
                        {formatDate(entry.date)}
                      </span>
                      {entry.note && (
                        <span className="text-xs text-gray-400 mr-2">{entry.note}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`font-bold text-lg ${isLatest ? 'text-primary-600' : 'text-gray-800'}`}>
                      {entry.weight} <span className="text-sm font-normal text-gray-400">ק״ג</span>
                    </span>
                    <button
                      onClick={() => removeWeightEntry(entry.id)}
                      className="p-1.5 rounded-lg text-red-300 hover:bg-red-50 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
