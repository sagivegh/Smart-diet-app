import { useState, useRef } from 'react'
import { Camera, ImagePlus, MessageSquare, CheckCircle2, XCircle, Plus, Loader2, Flame, Wheat, Drumstick, Droplets } from 'lucide-react'
import { clsx } from 'clsx'
import { useDiet } from '../context/DietContext'
import { getDietById } from '../data/diets'
import { analyzeFood, analyzeFoodByText } from '../services/aiService'
import { AnalysisResult } from '../types'
import { MacroProgress } from '../components/ui/MacroProgress'
import { Badge } from '../components/ui/Badge'

type AnalysisState = 'idle' | 'loading' | 'result'

const MACRO_CONFIGS = [
  { key: 'calories' as const, label: 'קלוריות', unit: 'קק״ל', color: 'bg-orange-400', textColor: 'text-orange-600', Icon: Flame },
  { key: 'carbs'    as const, label: 'פחמימות', unit: 'ג',    color: 'bg-blue-400',   textColor: 'text-blue-600',   Icon: Wheat },
  { key: 'protein'  as const, label: 'חלבון',   unit: 'ג',    color: 'bg-primary-500', textColor: 'text-primary-600', Icon: Drumstick },
  { key: 'fat'      as const, label: 'שומן',    unit: 'ג',    color: 'bg-purple-400', textColor: 'text-purple-600', Icon: Droplets },
]

export default function HomePage() {
  const { selectedDiet, totalConsumed, dailyGoals, addFoodItem } = useDiet()
  const dietInfo = getDietById(selectedDiet)

  const [analysisState, setAnalysisState] = useState<AnalysisState>('idle')
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [textInput, setTextInput] = useState('')
  const [showTextInput, setShowTextInput] = useState(false)
  const [added, setAdded] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const runAnalysis = async (input: File | string) => {
    setAnalysisState('loading')
    setAdded(false)
    try {
      const res = await analyzeFood(input, selectedDiet)
      setResult(res)
      setAnalysisState('result')
    } catch {
      setAnalysisState('idle')
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) runAnalysis(file)
  }

  const handleTextSubmit = async () => {
    if (!textInput.trim()) return
    setAnalysisState('loading')
    setAdded(false)
    setShowTextInput(false)
    try {
      const res = await analyzeFoodByText(textInput, selectedDiet)
      setResult(res)
      setAnalysisState('result')
    } catch {
      setAnalysisState('idle')
    }
    setTextInput('')
  }

  const handleAddToLog = () => {
    if (!result) return
    addFoodItem({
      name: result.name,
      nameHe: result.nameHe,
      nutrition: result.nutrition,
      grams: 100,
    })
    setAdded(true)
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Diet Badge Header */}
      {dietInfo && (
        <div className={clsx('bg-gradient-to-br text-white rounded-2xl p-5 shadow-md', dietInfo.color)}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-3xl mb-1">{dietInfo.emoji}</div>
              <h1 className="text-xl font-bold">{dietInfo.nameHe}</h1>
              <p className="text-sm opacity-85 mt-0.5">{dietInfo.description}</p>
            </div>
            <Badge variant="gold" size="sm">PRO ⭐</Badge>
          </div>
        </div>
      )}

      {/* Daily Progress Summary */}
      <div className="card">
        <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Flame size={18} className="text-orange-500" />
          סיכום יומי
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 mb-4">
          {MACRO_CONFIGS.map(({ key, label, unit, color, textColor, Icon }) => (
            <div key={key} className="text-center p-3 rounded-xl bg-gray-50">
              <Icon size={18} className={clsx('mx-auto mb-1', textColor)} />
              <div className="text-xs text-gray-500 mb-0.5">{label}</div>
              <div className="font-bold text-gray-800 text-sm">
                {Math.round(totalConsumed[key])}
                <span className="text-xs font-normal text-gray-400">/{dailyGoals[key]}{unit}</span>
              </div>
              <div className="w-full h-1.5 bg-gray-200 rounded-full mt-1.5 overflow-hidden">
                <div
                  className={clsx('h-full rounded-full', color)}
                  style={{ width: `${Math.min((totalConsumed[key] / dailyGoals[key]) * 100, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-2.5">
          <MacroProgress label="קלוריות" current={totalConsumed.calories} goal={dailyGoals.calories} unit="קק״ל" color="bg-orange-400" />
        </div>
      </div>

      {/* Analysis Buttons */}
      <div className="card">
        <h2 className="font-bold text-gray-800 mb-4 text-center">ניתוח מזון</h2>

        <div className="grid grid-cols-3 gap-3 mb-4">
          {/* Camera */}
          <button
            onClick={() => { fileInputRef.current?.click() }}
            disabled={analysisState === 'loading'}
            className="flex flex-col items-center gap-2 p-4 rounded-xl bg-gradient-to-b from-primary-50 to-primary-100 hover:from-primary-100 hover:to-primary-200 border border-primary-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
          >
            <Camera size={28} className="text-primary-600" />
            <span className="text-xs font-semibold text-primary-700 text-center leading-tight">סריקת מאכל</span>
          </button>

          {/* Upload Image */}
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={analysisState === 'loading'}
            className="flex flex-col items-center gap-2 p-4 rounded-xl bg-gradient-to-b from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 border border-blue-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
          >
            <ImagePlus size={28} className="text-blue-600" />
            <span className="text-xs font-semibold text-blue-700 text-center leading-tight">העלאת תמונה</span>
          </button>

          {/* Text Description */}
          <button
            onClick={() => setShowTextInput(!showTextInput)}
            disabled={analysisState === 'loading'}
            className="flex flex-col items-center gap-2 p-4 rounded-xl bg-gradient-to-b from-violet-50 to-violet-100 hover:from-violet-100 hover:to-violet-200 border border-violet-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
          >
            <MessageSquare size={28} className="text-violet-600" />
            <span className="text-xs font-semibold text-violet-700 text-center leading-tight">תיאור מאכל</span>
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleFileChange}
        />

        {/* Text Input */}
        {showTextInput && (
          <div className="flex gap-2 mt-2">
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleTextSubmit()}
              placeholder="תאר את המאכל... (לדוג׳ פיצה, סלט, המבורגר)"
              className="input-field flex-1"
              autoFocus
            />
            <button onClick={handleTextSubmit} className="btn-primary px-4">
              נתח
            </button>
          </div>
        )}
      </div>

      {/* Loading State */}
      {analysisState === 'loading' && (
        <div className="card flex flex-col items-center py-10 gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
              <Loader2 size={32} className="text-primary-500 animate-spin" />
            </div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-gray-800">מנתח את המאכל...</div>
            <div className="text-sm text-gray-500 mt-1">הבינה המלאכותית בודקת את הנתונים התזונתיים</div>
          </div>
        </div>
      )}

      {/* Analysis Result */}
      {analysisState === 'result' && result && (
        <div className="card border-2 border-transparent" style={{ borderColor: result.suitableForDiet ? '#86efac' : '#fca5a5' }}>
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold text-xl text-gray-900">{result.nameHe}</h3>
              <p className="text-sm text-gray-500 mt-0.5">{result.description}</p>
            </div>
            <div className={clsx(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold text-sm',
              result.suitableForDiet
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            )}>
              {result.suitableForDiet
                ? <CheckCircle2 size={16} />
                : <XCircle size={16} />
              }
              {result.dietFeedback}
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {result.tags.map((tag) => (
              <Badge key={tag} variant="gray" size="sm">{tag}</Badge>
            ))}
          </div>

          {/* Nutrition Grid */}
          <div className="grid grid-cols-4 gap-2 mb-5">
            {MACRO_CONFIGS.map(({ key, label, unit, textColor, Icon }) => (
              <div key={key} className="text-center p-3 rounded-xl bg-gray-50">
                <Icon size={16} className={clsx('mx-auto mb-1', textColor)} />
                <div className="font-bold text-lg text-gray-900">{Math.round(result.nutrition[key])}</div>
                <div className="text-xs text-gray-500">{label}</div>
                <div className="text-xs text-gray-400">{unit}</div>
              </div>
            ))}
          </div>

          {/* Per 100g note */}
          <p className="text-xs text-gray-400 mb-4 text-center">* ערכים ל-100 גרם</p>

          {/* Add to Log Button */}
          {added ? (
            <div className="flex items-center justify-center gap-2 py-3 rounded-xl bg-green-50 text-green-600 font-semibold">
              <CheckCircle2 size={18} />
              נוסף ליומן היומי!
            </div>
          ) : (
            <button
              onClick={handleAddToLog}
              className="w-full flex items-center justify-center gap-2 btn-primary py-3 text-base"
            >
              <Plus size={18} />
              הוסף ליומן היומי
            </button>
          )}

          {/* Analyze another */}
          <button
            onClick={() => { setAnalysisState('idle'); setResult(null); setAdded(false) }}
            className="w-full mt-2 btn-secondary py-2 text-sm"
          >
            ניתוח מאכל חדש
          </button>
        </div>
      )}
    </div>
  )
}
