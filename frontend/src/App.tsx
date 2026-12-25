import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import BoardPage from './pages/BoardPage'
import FocusPage from './pages/FocusPage'
import GoalPage from './pages/GoalPage'
import GoalsPage from './pages/GoalsPage'
import InboxPage from './pages/InboxPage'
import NotFoundPage from './pages/NotFoundPage'
import SkyPage from './pages/SkyPage'
import TodayPage from './pages/TodayPage'
import WeekPage from './pages/WeekPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Tryb skupienia bez menu, dlatego poza Layout */}
        <Route path="focus" element={<FocusPage />} />
        <Route element={<Layout />}>
          <Route index element={<TodayPage />} />
          <Route path="inbox" element={<InboxPage />} />
          <Route path="goals" element={<GoalsPage />} />
          <Route path="goals/:goalId" element={<GoalPage />} />
          <Route path="board" element={<BoardPage />} />
          <Route path="week" element={<WeekPage />} />
          <Route path="sky" element={<SkyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
