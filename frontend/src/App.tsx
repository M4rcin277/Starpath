import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import GoalPage from './pages/GoalPage'
import GoalsPage from './pages/GoalsPage'
import InboxPage from './pages/InboxPage'
import NotFoundPage from './pages/NotFoundPage'
import TodayPage from './pages/TodayPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<TodayPage />} />
          <Route path="inbox" element={<InboxPage />} />
          <Route path="goals" element={<GoalsPage />} />
          <Route path="goals/:goalId" element={<GoalPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
