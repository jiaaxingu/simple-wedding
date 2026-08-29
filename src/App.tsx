import Header from './components/Header'
import Information from './components/Information'
import OurStory from './components/OurStory'
import SaveTheDate from './components/SaveTheDate'
import Details from './components/Details'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 -z-10 bg-ink">
        <img
          src="/images/hero-bg.png"
          alt=""
          className="h-full w-full object-cover object-top"
        />
      </div>

      <main className="mx-auto w-full max-w-[1280px]">
        <Header />
        <Information />
        <OurStory />
        <SaveTheDate />
        <Details />
        <Footer />
      </main>
    </div>
  )
}
