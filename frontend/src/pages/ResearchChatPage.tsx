import { Check, LoaderCircle, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import ReportView from '../components/ReportView'
import { submitResearch } from '../services/api'
import type { ResearchResponse, ResearchTurn } from '../types'

interface ChatLocationState {
  initialTurn?: ResearchTurn
}

export default function ResearchChatPage() {
  const { conversationId = '' } = useParams()
  return <ResearchChatSession key={conversationId} conversationId={conversationId} />
}

interface ResearchChatSessionProps {
  conversationId: string
}

function ResearchChatSession({ conversationId }: ResearchChatSessionProps) {
  const location = useLocation()
  const locationState = location.state as ChatLocationState | null
  const [turns, setTurns] = useState<ResearchTurn[]>(() =>
    locationState?.initialTurn ? [locationState.initialTurn] : [],
  )
  const [query, setQuery] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedQuery = query.trim()
    if (trimmedQuery.length < 5) return

    setPending(true)
    setError('')
    try {
      const result: ResearchResponse = await submitResearch(trimmedQuery, conversationId)
      setTurns((current) => [...current, { query: trimmedQuery, result }])
      setQuery('')
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Follow-up research failed.')
    } finally {
      setPending(false)
    }
  }

  const title = turns[0]?.query ?? 'Research Chat'

  return (
    <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-surface text-on-surface">
      <header className="flex min-h-14 shrink-0 items-center justify-between gap-gutter-md border-b border-outline px-gutter-lg py-gutter-sm">
        <h1 className="min-w-0 truncate font-headline text-title-md text-on-surface">{title}</h1>
        {turns[0] && (
          <span className="shrink-0 font-label text-label-md text-primary">
            {turns[0].result.sources} sources · {turns[0].result.decision}
          </span>
        )}
      </header>

      <main className="flex min-h-0 w-full flex-1 overflow-y-auto overscroll-contain">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-gutter-xl px-gutter-lg py-gutter-xl">
        {turns.length === 0 ? (
          <p className="font-body text-body-md text-on-surface-variant">
            This conversation is not loaded. Ask a follow-up question to continue with its saved memory.
          </p>
        ) : (
          turns.map((turn, index) => (
            <section key={`${turn.result.conversation_id}-${index}`} className="flex flex-col gap-gutter-md">
              <div className="flex justify-end">
                <div className="max-w-xl rounded-lg border border-outline bg-surface-container px-gutter-md py-gutter-md">
                  <p className="font-body text-body-lg text-on-surface">{turn.query}</p>
                </div>
              </div>
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-md font-label text-label-md text-on-surface-variant">
                  <span className="inline-flex items-center gap-gutter-xs text-primary">
                    <Check aria-hidden="true" className="h-3.5 w-3.5" />
                    Research {turn.result.status}
                  </span>
                </div>
                <ReportView result={turn.result} />
              </div>
            </section>
          ))
        )}
        {error && (
          <p role="alert" className="font-body text-body-md text-on-surface-variant">
            {error}
          </p>
        )}
        </div>
      </main>

      <footer className="shrink-0 border-t border-outline bg-surface px-gutter-lg py-gutter-md">
        <form onSubmit={handleSubmit} className="mx-auto flex max-w-3xl items-end gap-gutter-sm">
          <label htmlFor="chat-followup-input" className="sr-only">
            Ask a follow-up question
          </label>
          <textarea
            id="chat-followup-input"
            rows={2}
            minLength={5}
            maxLength={2000}
            required
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ask a follow-up question..."
            className="flex-1 resize-none rounded border border-outline bg-surface-container-high px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <button
            type="submit"
            disabled={pending || query.trim().length < 5}
            className="inline-flex shrink-0 items-center justify-center gap-gutter-xs rounded border border-primary bg-primary px-gutter-md py-gutter-sm font-label text-label-lg text-on-primary transition-opacity duration-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{pending ? 'Sending' : 'Send'}</span>
            {pending ? (
              <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
            ) : (
              <Send aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </form>
      </footer>
    </div>
  )
}