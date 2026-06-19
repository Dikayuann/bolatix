import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import FeaturedMatches from '../components/FeaturedMatches'
import PopularLeagues from '../components/PopularLeagues'
import CommunitySection from '../components/CommunitySection'
import Footer from '../components/Footer'

export default function LandingPage() {
  return (
    <div className="page-enter">
      <Navbar />
      <main className="pt-16">
        <HeroSection />
        <FeaturedMatches />
        <PopularLeagues />
        <CommunitySection />
      </main>
      <Footer />
    </div>
  )
}
