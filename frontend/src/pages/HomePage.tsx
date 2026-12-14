import { ArrowRight, LoaderCircle, Settings } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BrandMark from '../components/BrandMark'
import { submitResearch } from '../services/api'
import type { ResearchTurn } from '../types'

const examplePrompts = [
  'Compare post-quantum TLS 1.3 migration strategies for enterprise reverse proxies',
  'Evaluate retrieval-augmented generation defenses against indirect prompt injection',
  'Summarize eBPF runtime security overhead in Linux kernel 6.x',
]

export default function HomePage() {
  const [query, setQuery] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedQuery = query.trim()
    if (trimmedQuery.length < 5) return

    setPending(true)
    setError('')
    try {
      const result = await submitResearch(trimmedQuery)
      const initialTurn: ResearchTurn = { query: trimmedQuery, result }
      navigate(`/chat/${encodeURIComponent(result.conversation_id)}`, {
        state: { initialTurn },
      })
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Research could not be started.')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <header className="flex h-16 items-center justify-between border-b border-outline px-gutter-lg sm:px-gutter-xl">
        <Link to="/" aria-label="ResearchForge home">
          <BrandMark />
        </Link>
        <nav aria-label="Utility" className="flex items-center gap-gutter-sm">
          <Link
            to="/chat/new"
            className="rounded-sm px-gutter-md py-gutter-xs font-label text-label-lg text-on-surface-variant transition-colors duration-state-change hover:text-on-surface"
          >
            Research Chat
          </Link>
          <Link
            to="/settings"
            aria-label="Settings"
            className="inline-flex items-center justify-center rounded-sm border border-outline bg-surface-container-high p-gutter-sm text-on-surface-variant transition-colors duration-state-change hover:border-outline-variant hover:text-on-surface"
          >
            <Settings aria-hidden="true" className="h-4 w-4" />
          </Link>
        </nav>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-gutter-lg py-section">
        <div className="flex w-full max-w-2xl flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm text-center">
            <h1 className="font-headline text-display-lg-mobile text-on-surface lg:text-display-lg">
              Research, made simpler.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant">
              An intelligent workspace for exploring ideas and discovering insights.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-gutter-md rounded-lg border border-outline bg-surface-container p-gutter-lg"
          >
            <label htmlFor="home-research-input" className="sr-only">
              What would you like to research today?
            </label>
            <textarea
              id="home-research-input"
              rows={4}
              minLength={5}
              maxLength={2000}
              required
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="What would you like to research today?"
              className="w-full resize-none rounded border border-outline bg-surface px-gutter-md py-gutter-md font-body text-body-lg text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={pending || query.trim().length < 5}
                className="inline-flex items-center justify-center gap-gutter-sm rounded border border-primary bg-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-on-primary transition-opacity duration-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{pending ? 'Starting Research' : 'Start Research'}</span>
                {pending ? (
                  <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
                ) : (
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                )}
              </button>
            </div>
            {error && (
              <p role="alert" className="font-body text-body-md text-on-surface-variant">
                {error}
              </p>
            )}
          </form>

          <section aria-label="Example research prompts" className="flex flex-col gap-gutter-sm">
            <p className="font-label text-label-md text-on-surface-variant">Example prompts</p>
            <div className="flex flex-col gap-gutter-xs">
              {examplePrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => setQuery(prompt)}
                  className="rounded border border-outline bg-surface-container-high px-gutter-md py-gutter-sm text-left font-body text-body-md text-on-surface-variant transition-colors duration-state-change hover:border-outline-variant hover:text-on-surface"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}