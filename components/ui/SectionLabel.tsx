import type { ReactNode } from 'react'

type SectionLabelProps = {
  index: string
  children: ReactNode
}

export default function SectionLabel({ index, children }: SectionLabelProps) {
  return (
    <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-brass sm:text-xs">
      <span className="tabular-nums text-muted">{index}</span>
      <span aria-hidden="true" className="h-px w-8 bg-brass/50" />
      <span>{children}</span>
    </p>
  )
}
