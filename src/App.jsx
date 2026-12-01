import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SpotlightOne from './components/SpotlightOne'
import RankingList from './components/RankingList'
import ComparisonTable from './components/ComparisonTable'
import FAQ from './components/FAQ'
import CTABand from './components/CTABand'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <main>
        <Hero />
        <SpotlightOne />
        <RankingList />
        <ComparisonTable />
        <FAQ />
        <CTABand />
      </main>
      <Footer />
    </div>
  )
}
