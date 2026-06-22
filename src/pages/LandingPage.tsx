import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import ValuePropsSection from '../components/ValuePropsSection'
import FeaturedMatches from '../components/FeaturedMatches'
import CommunitySection from '../components/CommunitySection'
import Footer from '../components/Footer'

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Container - responsive width */}
      <div className="w-full max-w-[430px] mx-auto relative h-full min-h-screen bg-[#fff8f6] shadow-2xl">
        <Navbar />
        <main className="pb-[48px]">
          <HeroSection />
          <ValuePropsSection />
          <FeaturedMatches />
          <div className="px-[16px] -mt-[16px]">
            <CommunitySection />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}
