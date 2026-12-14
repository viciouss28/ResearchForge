import { Cpu, Database, RefreshCw, Server } from 'lucide-react'
import { API_BASE_URL } from '../services/api'
import type { ConnectionState, HealthResponse } from '../types'

interface SettingsPageProps {
  health: HealthResponse | null
  backendState: ConnectionState
  redisState: ConnectionState
  postgresState: ConnectionState
  onRefresh: () => Promise<void>
}

interface StatusRowProps {
  icon: typeof Server
  label: string
  state: ConnectionState
}

function StatusRow({ icon: Icon, label, state }: StatusRowProps) {
  const statusLabel = {
    checking: 'Checking',
    connected: 'Connected',
    disconnected: 'Disconnected',
    unknown: 'Unknown',
  }[state]

  return (
    <div className="flex items-center justify-between gap-gutter-md py-gutter-md">
      <div className="flex items-center gap-gutter-sm">
        <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-on-surface-variant" />
        <span className="font-body text-body-lg text-on-surface">{label}</span>
      </div>
      <span className="inline-flex items-center gap-gutter-xs rounded-sm border border-primary bg-surface px-gutter-sm py-gutter-xs font-label text-label-md text-primary">
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full ${state === 'connected' ? 'bg-primary' : 'bg-on-surface-variant'}`}
        />
        {statusLabel}
      </span>
    </div>
  )
}

export default function SettingsPage({
  health,
  backendState,
  redisState,
  postgresState,
  onRefresh,
}: SettingsPageProps) {
  return (
    <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-surface">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-outline px-gutter-lg">
        <h1 className="font-headline text-title-md text-on-surface">Settings</h1>
      </header>
      <main className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col gap-gutter-xl overflow-y-auto overscroll-contain px-gutter-lg py-gutter-xl">
        <section className="flex flex-col gap-gutter-md rounded-lg border border-outline bg-surface-container-high p-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline pb-gutter-sm">
            <h2 className="font-headline text-headline-md text-on-surface">System Connections</h2>
            <button
              type="button"
              onClick={() => void onRefresh()}
              className="inline-flex items-center justify-center gap-gutter-xs rounded-sm border border-secondary bg-secondary px-gutter-md py-gutter-xs font-label text-label-md text-on-secondary transition-opacity duration-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Check Connections</span>
            </button>
          </div>
          <div className="divide-y divide-outline">
            <StatusRow icon={Server} label="FastAPI Backend" state={backendState} />
            <StatusRow icon={Cpu} label="Redis" state={redisState} />
            <StatusRow icon={Database} label="PostgreSQL" state={postgresState} />
          </div>
        </section>

        <section className="flex flex-col gap-gutter-md rounded-lg border border-outline bg-surface-container-high p-gutter-lg">
          <h2 className="border-b border-outline pb-gutter-sm font-headline text-title-md text-on-surface">
            Application Details
          </h2>
          <dl className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <dt className="font-label text-label-md text-on-surface-variant">Backend API URL</dt>
              <dd className="break-all font-mono text-mono-sm text-on-surface">{API_BASE_URL}</dd>
            </div>
            <div className="flex items-center justify-between gap-gutter-md">
              <dt className="font-label text-label-md text-on-surface-variant">Application Name</dt>
              <dd className="font-body text-body-md text-on-surface">
                {health?.application ?? 'Unavailable'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-gutter-md">
              <dt className="font-label text-label-md text-on-surface-variant">Version</dt>
              <dd className="font-mono text-mono-sm text-on-surface">
                {health ? `v${health.version}` : 'Unavailable'}
              </dd>
            </div>
          </dl>
        </section>
      </main>
    </div>
  )
}