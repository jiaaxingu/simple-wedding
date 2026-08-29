export default function Header() {
  return (
    <header className="flex flex-col items-stretch">
      <div className="flex justify-center px-7 pt-10 md:pt-[55px]">
        <p className="text-center font-serif text-[30px] uppercase leading-[1.2] tracking-[-0.03em] text-white">
          You are cordially invited to the wedding of
        </p>
      </div>

      <div className="flex flex-col items-center gap-5 px-7 pt-14 md:gap-6 md:pt-[88px]">
        <h1 className="text-center font-script text-[110px] leading-[1.1] text-white xl:text-[160px]">
          Maggie R. Smith
        </h1>
        <span className="font-serif text-[30px] uppercase leading-[1.2] tracking-[-0.03em] text-white">
          and
        </span>
        <h1 className="text-center font-script text-[110px] leading-[1.1] text-white xl:text-[160px]">
          Bryan B. Jons
        </h1>
      </div>
    </header>
  )
}
