import type { ReactNode } from 'react'

export default function Subhead({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-[5px] bg-white/10 px-12 py-6">
      <span className="font-serif text-[36px] uppercase leading-[1.2] tracking-[-0.03em] text-white">
        {children}
      </span>
    </div>
  )
}
