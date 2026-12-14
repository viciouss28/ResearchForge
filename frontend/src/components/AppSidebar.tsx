import { Home, MessageSquare, Plus, Settings } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import type { ConnectionState } from '../types'
import BrandMark from './BrandMark'

interface AppSidebarProps {
  redisState: ConnectionState
}

const navClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-gutter-sm rounded-sm border px-gutter-sm py-gutter-sm font-label text-label-lg transition-colors duration-state-change ${
    isActive
      ? 'border-outline bg-surface text-primary'
      : 'border-transparent text-on-surface-variant hover:bg-surface/40 hover:text-on-surface'
  }`

export default function AppSidebar({ redisState }: AppSidebarProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col justify-between border-b border-outline bg-surface-container lg:sticky lg:top-0 lg:h-dvh lg:min-h-0 lg:w-56 lg:border-b-0 lg:border-r">
      <div className="flex flex-col gap-gutter-lg p-gutter-md">
        <div className="px-gutter-xs pt-gutter-xs">
          <BrandMark />
        </div>
        <Link
          to="/"
          className="inline-flex w-full items-center justify-center gap-gutter-sm rounded border border-primary bg-primary px-gutter-md py-gutter-sm font-label text-label-lg text-on-primary transition-opacity duration-state-change hover:opacity-90"
        >
          <Plus aria-hidden="true" className="h-4 w-4" />
          <span>New Research</span>
        </Link>
        <nav aria-label="Primary" className="flex flex-col gap-gutter-xs">
          <NavLink to="/" end className={navClass}>
            <Home aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>Home</span>
          </NavLink>
          <NavLink to="/chat/new" className={navClass}>
            <MessageSquare aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>Research Chat</span>
          </NavLink>
          <NavLink to="/settings" className={navClass}>
            <Settings aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>Settings</span>
          </NavLink>
        </nav>
      </div>
      <div className="border-t border-outline p-gutter-md">
        <p className="font-label text-label-md text-on-surface-variant">
          Redis memory {redisState}
        </p>
      </div>
    </aside>
  )
}