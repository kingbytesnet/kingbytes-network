import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import {
  Stats,
  Problem,
  Features,
  Demo,
  HowItWorks,
  Stack,
  Report,
  Comparison,
  Niches,
  Pilot,
  Pricing,
  Guarantee,
  Faq,
  FinalCta,
} from './components/Sections.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Stats />
        <Problem />
        <Features />
        <Demo />
        <HowItWorks />
        <Stack />
        <Report />
        <Comparison />
        <Niches />
        <Pilot />
        <Pricing />
        <Guarantee />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
