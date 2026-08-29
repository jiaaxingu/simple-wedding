export default function Footer() {
  return (
    <footer className="flex flex-col items-center gap-[15px] px-7 py-20 md:px-[135px]">
      <p className="text-center font-serif text-[36px] uppercase leading-[1.2] tracking-[-0.03em] text-white">
        Maggie &amp; Bryan
      </p>
      <p className="text-center font-sans text-[24px] leading-[1.2] tracking-[-0.03em] text-white">
        10.14.25 — The Celestial gardens, lorienvale
      </p>
      <a
        href="mailto:hello@figma.com"
        className="font-sans text-[18px] leading-[1.2] text-white underline"
      >
        hello@figma.com
      </a>
    </footer>
  )
}
