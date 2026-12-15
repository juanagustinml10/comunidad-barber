import type { ReactNode } from 'react'

type SectionLabelProps = {
  index: string
  children: ReactNode
  tone?: 'dark' | 'light'
}

export default function SectionLabel({
  index,
  children,
  tone = 'dark',
}: SectionLabelProps) {
  const isLight = tone === 'light'

  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] sm:text-xs ${
        isLight ? 'text-[#8a6a2f]' : 'text-brass'
      }`}
    >
      <span className={`tabular-nums ${isLight ? 'text-ink/45' : 'text-muted'}`}>
        {index}
      </span>
      <span
        aria-hidden="true"
        className={`h-px w-8 ${isLight ? 'bg-[#8a6a2f]/40' : 'bg-brass/50'}`}
      />
      <span>{children}</span>
    </p>
  )
}
