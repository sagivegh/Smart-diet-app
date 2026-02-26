import { clsx } from 'clsx'

interface MacroProgressProps {
  label: string
  current: number
  goal: number
  unit?: string
  color: string
  compact?: boolean
}

export function MacroProgress({ label, current, goal, unit = 'ג', color, compact }: MacroProgressProps) {
  const pct = Math.min((current / goal) * 100, 100)
  const over = current > goal

  if (compact) {
    return (
      <div className="text-center">
        <div className={clsx('text-xs font-medium mb-1', over ? 'text-red-500' : 'text-gray-500')}>
          {label}
        </div>
        <div className="text-sm font-bold text-gray-800">
          {Math.round(current)}<span className="text-xs font-normal text-gray-400">/{goal}{unit}</span>
        </div>
        <div className="w-full h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden">
          <div
            className={clsx('h-full rounded-full transition-all duration-500', color, over && 'bg-red-400')}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className={clsx('text-sm font-semibold', over ? 'text-red-500' : 'text-gray-600')}>
          {Math.round(current)} / {goal} {unit}
        </span>
      </div>
      <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={clsx('h-full rounded-full transition-all duration-700', color, over && '!bg-red-400')}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="mt-1 text-xs text-gray-400 text-left">
        {Math.round(pct)}%
      </div>
    </div>
  )
}
