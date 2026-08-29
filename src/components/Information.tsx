import Button from './Button'

export default function Information() {
  return (
    <section className="flex flex-col items-center justify-center gap-10 px-7 pt-14 md:pt-16 xl:h-[370px] xl:px-[144px]">
      <p className="text-center font-serif text-[36px] uppercase leading-[1.2] tracking-[-0.03em] text-white">
        Saturday the 10th of October, 2025
        <br />
        —
        <br />
        The Celestial gardens, lorienvale
      </p>
      <Button>RSVP</Button>
    </section>
  )
}
