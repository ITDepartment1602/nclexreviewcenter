import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SpotlightOne from './components/SpotlightOne'
import RankingList from './components/RankingList'
import Categories from './components/Categories'
import ComparisonTable from './components/ComparisonTable'
import Guide from './components/Guide'
import FAQ from './components/FAQ'
import CTABand from './components/CTABand'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen bg-paper">
      {/* sentinel watched by enhance.js to give the header a surface once scrolled */}
      <div id="top-sentinel" aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-3 w-px" />
      <Navbar />
      <main>
        <Hero />
        <SpotlightOne />
        <RankingList />
        <Categories />
        <ComparisonTable />
        <Guide />
        <FAQ />
        <CTABand />
      </main>
      <Footer />
    </div>
  )
}
