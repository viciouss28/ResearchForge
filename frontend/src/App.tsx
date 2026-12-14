import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppSidebar from './components/AppSidebar'
import { getHealth } from './services/api'
import type { ConnectionState, HealthResponse } from './types'
import HomePage from './pages/HomePage'
import ResearchChatPage from './pages/ResearchChatPage'
import SettingsPage from './pages/SettingsPage'

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null)
  const [healthLoading, setHealthLoading] = useState(true)
  const [healthError, setHealthError] = useState(false)

  async function refreshHealth() {
    setHealthLoading(true)
    setHealthError(false)
    try {
      setHealth(await getHealth())
    } catch {
      setHealth(null)
      setHealthError(true)
    } finally {
      setHealthLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    getHealth()
      .then((response) => {
        if (active) setHealth(response)
      })
      .catch(() => {
        if (active) {
          setHealth(null)
          setHealthError(true)
        }
      })
      .finally(() => {
        if (active) setHealthLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const serviceState = (service?: ConnectionState): ConnectionState => {
    if (healthLoading) return 'checking'
    if (healthError) return 'unknown'
    return service ?? 'unknown'
  }
  const backendState: ConnectionState = healthLoading
    ? 'checking'
    : healthError || health?.status !== 'online'
      ? 'disconnected'
      : 'connected'

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/chat/:conversationId"
          element={
            <div className="flex h-dvh flex-col overflow-hidden bg-surface text-on-surface lg:flex-row">
              <AppSidebar redisState={serviceState(health?.connections.redis)} />
              <ResearchChatPage />
            </div>
          }
        />
        <Route
          path="/settings"
          element={
            <div className="flex h-dvh flex-col overflow-hidden bg-surface text-on-surface lg:flex-row">
              <AppSidebar redisState={serviceState(health?.connections.redis)} />
              <SettingsPage
                health={health}
                backendState={backendState}
                redisState={serviceState(health?.connections.redis)}
                postgresState={serviceState(health?.connections.postgresql)}
                onRefresh={refreshHealth}
              />
            </div>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
