import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { DietProvider } from './context/DietContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import SettingsPage from './pages/SettingsPage'
import CalculatorPage from './pages/CalculatorPage'
import DailyLogPage from './pages/DailyLogPage'
import HistoryPage from './pages/HistoryPage'
import WeightPage from './pages/WeightPage'

export default function App() {
  return (
    <BrowserRouter>
      <DietProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="settings"   element={<SettingsPage />} />
            <Route path="calculator" element={<CalculatorPage />} />
            <Route path="log"        element={<DailyLogPage />} />
            <Route path="history"    element={<HistoryPage />} />
            <Route path="weight"     element={<WeightPage />} />
            <Route path="*"          element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </DietProvider>
    </BrowserRouter>
  )
}
