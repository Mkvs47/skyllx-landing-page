import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsBar from './components/StatsBar'
import WhySection from './components/WhySection'
import Curriculum from './components/Curriculum'
import PlacementSupport from './components/PlacementSupport'
import SuccessSection from './components/SuccessSection'
import CareerStories from './components/CareerStories'
import Certification from './components/Certification'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <StatsBar />
      <WhySection />
      <Curriculum />
      <PlacementSupport />
      <SuccessSection />
      <CareerStories />
      <Certification />
      <FAQ />
      <Footer />
    </>
  )
}
