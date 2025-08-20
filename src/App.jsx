import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import ProjectPage from './pages/ProjectPage'

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<AppShell variant="default"><HomePage /></AppShell>} />
        <Route path="/dashboard" element={<AppShell variant="dashboard"><DashboardPage /></AppShell>} />
        <Route path="/project/:id" element={<AppShell variant="dashboard"><ProjectPage /></AppShell>} />
      </Routes>
    </AppProvider>
  )
}

export default App