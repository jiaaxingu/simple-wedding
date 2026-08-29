import Subhead from './Subhead'

export default function Details() {
  return (
    <section className="flex flex-col items-center gap-[50px] pb-20 pt-[120px] md:pt-[50px] xl:h-[552px]">
      <Subhead>DETAILS</Subhead>

      <div className="flex w-full flex-col gap-10 px-7 md:px-[50px] xl:px-10">
        <p className="font-serif text-[32px] leading-[1.2] tracking-[-0.03em] text-white">
          Musical Guest: The Starlight Quartet, followed by a surprise jazz
          ensemble.
        </p>
        <p className="font-serif text-[32px] leading-[1.2] tracking-[-0.03em] text-white">
          Dinner: A seasonal farm-to-table menu featuring dishes inspired by our
          favorite travels.
        </p>
      </div>
    </section>
  )
}
