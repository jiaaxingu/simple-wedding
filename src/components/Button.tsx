import type { ReactNode } from 'react'

type ButtonProps = {
  children: ReactNode
  full?: boolean
}

export default function Button({ children, full = false }: ButtonProps) {
  return (
    <button
      type="button"
      className={`rounded-[5px] bg-white/10 px-[75px] py-[15px] text-center font-sans text-[18px] leading-[1.2] tracking-[0.1em] text-white transition-colors duration-200 hover:bg-white hover:text-black ${
        full ? 'w-full md:w-auto' : ''
      }`}
    >
      {children}
    </button>
  )
}
