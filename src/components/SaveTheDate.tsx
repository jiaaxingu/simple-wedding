import Subhead from './Subhead'

export default function SaveTheDate() {
  return (
    <section className="flex flex-col items-center gap-14 pt-[120px] md:gap-[50px] md:pt-[50px] xl:h-[657px]">
      <Subhead>SAVE THE DATE</Subhead>

      <div className="flex flex-col items-center gap-[22px] px-7 text-center md:gap-10">
        <p className="font-serif text-[32px] leading-[1.2] tracking-[-0.03em] text-white">
          Saturday, September 20, 2025
        </p>
        <p className="font-serif text-[32px] leading-[1.2] tracking-[-0.03em] text-white">
          3:00 PM – Midnight
        </p>
        <p className="font-serif text-[32px] leading-[1.2] tracking-[-0.03em] text-white">
          The Celestial gardens
        </p>
        <a
          href="#"
          className="font-serif text-[32px] leading-[1.2] tracking-[-0.03em] text-white underline xl:text-[36px]"
        >
          139 Candyland Lane
          <br />
          Lorienvale, ME 04617
        </a>
      </div>
    </section>
  )
}
