import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import {
  Home,
  Settings,
  Calculator,
  BookOpen,
  History,
  Scale,
  Menu,
  X,
  Leaf,
  Flame,
  ChevronLeft,
} from 'lucide-react'
import { clsx } from 'clsx'
import { useDiet } from '../context/DietContext'
import { getDietById } from '../data/diets'
import { MacroProgress } from './ui/MacroProgress'
import { Badge } from './ui/Badge'

const NAV_ITEMS = [
  { to: '/',           label: 'בית',               Icon: Home },
  { to: '/settings',   label: 'הגדרות דיאטה',       Icon: Settings },
  { to: '/calculator', label: 'מחשבון תזונה',        Icon: Calculator },
  { to: '/log',        label: 'יומן יומי',           Icon: BookOpen },
  { to: '/history',    label: 'היסטוריה',            Icon: History },
  { to: '/weight',     label: 'יומן משקל',           Icon: Scale },
]

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { selectedDiet, totalConsumed, dailyGoals } = useDiet()
  const dietInfo = getDietById(selectedDiet)

  const calPct = Math.min(Math.round((totalConsumed.calories / dailyGoals.calories) * 100), 100)

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* TOP APP BAR */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-4 h-16 max-w-5xl mx-auto">
          {/* Hamburger (mobile) */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors lg:hidden"
            aria-label="פתח תפריט"
          >
            <Menu size={22} />
          </button>

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-2 rounded-xl shadow-sm">
              <Leaf size={18} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-gray-900 text-lg leading-none block">Smart Diet</span>
              <span className="text-xs text-gray-400 leading-none">
                {dietInfo?.nameHe ?? '—'} {dietInfo?.emoji}
              </span>
            </div>
          </div>

          {/* Daily Calories Progress (compact) */}
          <div className="flex items-center gap-3 flex-1 max-w-xs mx-4 hidden sm:flex">
            <Flame size={16} className={clsx('shrink-0', calPct >= 90 ? 'text-red-500' : 'text-primary-500')} />
            <div className="flex-1">
              <div className="flex justify-between text-xs mb-0.5 text-gray-500">
                <span>קלוריות היום</span>
                <span className="font-medium text-gray-700">
                  {Math.round(totalConsumed.calories)} / {dailyGoals.calories}
                </span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={clsx(
                    'h-full rounded-full transition-all duration-500',
                    calPct >= 100 ? 'bg-red-400' : 'bg-primary-500'
                  )}
                  style={{ width: `${calPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* PRO Badge */}
          <Badge variant="gold" size="sm">PRO ⭐</Badge>
        </div>
      </header>

      <div className="flex flex-1 max-w-5xl mx-auto w-full">
        {/* DESKTOP SIDEBAR */}
        <aside className="hidden lg:flex flex-col w-56 shrink-0 py-6 px-3 border-l border-gray-100 bg-white sticky top-16 self-start h-[calc(100vh-4rem)]">
          <nav className="space-y-1">
            {NAV_ITEMS.map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  clsx('nav-link', isActive && 'active')
                }
              >
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Diet quick info */}
          {dietInfo && (
            <div className="mt-auto">
              <div className={clsx('bg-gradient-to-br text-white rounded-xl p-3', dietInfo.color)}>
                <div className="text-lg mb-1">{dietInfo.emoji}</div>
                <div className="font-bold text-sm">{dietInfo.nameHe}</div>
                <div className="text-xs opacity-80 mt-0.5">{dietInfo.description.slice(0, 50)}...</div>
              </div>
            </div>
          )}
        </aside>

        {/* MOBILE SIDEBAR OVERLAY */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="absolute right-0 top-0 bottom-0 w-72 bg-white shadow-2xl flex flex-col py-6 px-4">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-2 rounded-xl">
                    <Leaf size={18} className="text-white" />
                  </div>
                  <span className="font-bold text-gray-900">Smart Diet</span>
                </div>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-2 rounded-xl text-gray-400 hover:bg-gray-100"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Macros (mobile) */}
              <div className="card mb-4 space-y-3">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">סיכום יומי</div>
                <MacroProgress label="קלוריות" current={totalConsumed.calories} goal={dailyGoals.calories} unit="קק״ל" color="bg-orange-400" />
                <MacroProgress label="פחמימות" current={totalConsumed.carbs} goal={dailyGoals.carbs} color="bg-blue-400" />
                <MacroProgress label="חלבון"   current={totalConsumed.protein} goal={dailyGoals.protein} color="bg-primary-500" />
                <MacroProgress label="שומן"    current={totalConsumed.fat} goal={dailyGoals.fat} color="bg-purple-400" />
              </div>

              {/* Nav */}
              <nav className="space-y-1 flex-1">
                {NAV_ITEMS.map(({ to, label, Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === '/'}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      clsx('nav-link', isActive && 'active')
                    }
                  >
                    <Icon size={18} />
                    <span>{label}</span>
                    <ChevronLeft size={14} className="mr-auto text-gray-300" />
                  </NavLink>
                ))}
              </nav>
            </aside>
          </div>
        )}

        {/* MAIN CONTENT */}
        <main className="flex-1 min-w-0 p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
