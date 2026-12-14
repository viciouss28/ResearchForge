export default function BrandMark() {
  return (
    <div className="flex items-center gap-gutter-sm">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-outline bg-surface">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z"
            stroke="#9CAF80"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.25" stroke="#F3F2EA" strokeWidth="1.75" />
        </svg>
      </div>
      <span className="font-headline text-title-md text-on-surface">ResearchForge</span>
    </div>
  )
}