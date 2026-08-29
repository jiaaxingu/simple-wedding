import Button from './Button'
import Subhead from './Subhead'
import PhotoUpload from './PhotoUpload'

export default function OurStory() {
  return (
    <section className="bg-black/20 backdrop-blur-[100px]">
      <div className="flex flex-col items-center gap-7 pt-20 md:gap-[10px] md:pt-[141px]">
        <Subhead>OUR STORY</Subhead>
      </div>

      <div className="flex flex-col items-center gap-10 px-7 md:flex-row md:justify-center md:gap-[85px] md:px-[50px]">
        <div className="flex flex-col gap-10 md:h-[600px] md:w-[513px] md:justify-between md:gap-0 md:py-6">
          <h2 className="font-serif text-[32px] leading-[1.2] tracking-[-0.03em] text-white">
            An unlikely mix-up
          </h2>
          <p className="font-sans text-[18px] leading-[1.2] text-white">
            Maggie and Charlie’s love story began with a mix-up at a coffee shop
            when Maggie accidentally grabbed Charlie’s caramel latte. That small
            mistake sparked a conversation that turned into hours of laughter
            and connection. Over time, their bond deepened through weekend
            hikes, cooking mishaps, and late-night talks that stretched until
            morning.
          </p>
        </div>
        <img
          src="/images/story-photo.png"
          alt=""
          className="h-[300px] w-full rounded-[15px] object-cover md:h-[600px] md:w-auto md:flex-1"
        />
      </div>

      <div className="flex flex-col items-center gap-[15px] px-7 pb-[60px] pt-10 md:flex-row md:items-center md:gap-[85px] md:px-[50px] md:pb-[60px] md:pt-[140px]">
        <div className="order-2 w-full md:order-1 md:flex-1">
          <PhotoUpload />
        </div>
        <div className="order-1 flex flex-col gap-10 md:order-2 md:flex-1 md:gap-[88px] md:py-12 md:pr-[34px]">
          <p className="font-sans text-[18px] leading-[1.2] text-white">
            This fall, they’ll tie the knot in a cozy outdoor ceremony
            surrounded by colorful leaves and loved ones. With heartfelt vows
            and their favorite songs playing in the background, Maggie and
            Charlie are excited to begin their next adventure — one that started
            with a simple cup of coffee.
          </p>
          <div className="flex flex-col gap-5 md:flex-row md:gap-5">
            <Button full>RSVP</Button>
            <Button full>REGISTRY</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
