import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { ResearchResponse } from '../types'

interface ReportViewProps {
  result: ResearchResponse
}

export default function ReportView({ result }: ReportViewProps) {
  const validationLabel = result.validation_passed
    ? 'Verified'
    : result.validation_passed === false
      ? 'Needs review'
      : 'Not provided'

  return (
    <div className="flex flex-col gap-gutter-md">
      <section
        aria-label="Research evaluation"
        className="flex flex-col gap-gutter-sm rounded-lg border border-outline bg-surface-container-high p-gutter-md"
      >
        <div className="flex flex-wrap items-center gap-gutter-md border-b border-outline pb-gutter-sm">
          <span className="font-label text-label-md text-on-surface">Status: {result.status}</span>
          <span className="font-label text-label-md tabular-nums text-on-surface-variant">
            Sources: {result.sources}
          </span>
          <span className="font-label text-label-md text-on-surface-variant">
            Validation: {validationLabel}
          </span>
          <span className="rounded-sm border border-primary bg-surface px-gutter-sm py-gutter-xs font-label text-label-md text-primary">
            Decision: {result.decision}
          </span>
        </div>
        {result.validation_issues && result.validation_issues.length > 0 && (
          <ul className="list-disc space-y-gutter-xs pl-gutter-lg font-body text-body-md text-on-surface-variant">
            {result.validation_issues.map((issue, index) => (
              <li key={`${index}-${issue}`}>{issue}</li>
            ))}
          </ul>
        )}
      </section>

      <article className="flex flex-col gap-gutter-md rounded-lg border border-outline bg-surface-container-high p-gutter-lg">
        <div className="border-b border-outline pb-gutter-sm">
          <h2 className="font-headline text-headline-md text-on-surface">Research Report</h2>
        </div>
        <div className="flex flex-col gap-gutter-md break-words font-body text-body-md text-on-surface-variant [&_a]:break-words [&_a]:text-primary [&_a]:no-underline [&_a:hover]:underline [&_h1]:font-headline [&_h1]:text-headline-lg [&_h1]:text-on-surface [&_h2]:font-headline [&_h2]:text-headline-md [&_h2]:text-on-surface [&_h3]:font-headline [&_h3]:text-title-md [&_h3]:text-on-surface [&_li]:ml-gutter-lg [&_ol]:list-decimal [&_p]:text-pretty [&_pre]:overflow-x-auto [&_pre]:rounded-sm [&_pre]:bg-surface [&_pre]:p-gutter-md [&_strong]:text-on-surface [&_ul]:list-disc">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              a: ({ href, children }) => (
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {children}
                </a>
              ),
            }}
          >
            {result.report || 'No report was returned.'}
          </ReactMarkdown>
        </div>
      </article>
    </div>
  )
}