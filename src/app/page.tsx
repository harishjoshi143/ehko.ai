import CommonFooter from '@/components/common/CommonFooter'
import Navbar from '@/components/common/Navbar'
import BurnoutTrap from '@/components/homepage/BurnoutTrap'
import Faqs from '@/components/homepage/Faqs'
import Hero from '@/components/homepage/Hero'
import HybridCreator from '@/components/homepage/HybridCreatorsSlider'

const Homepage = () => {
  return (
    <main className="bg-white-smoke overflow-hidden relative">
      <Navbar />
      <Hero />
      <BurnoutTrap />
      <HybridCreator />
      <Faqs />
      <CommonFooter />
      <div className="max-w-[1160px] pointer-events-none w-full z-0 absolute top-0 left-1/2 -translate-x-1/2 bg-secondary blur-[126px] h-[200px] sm:h-[150px] rounded-b-full"></div>{' '}
      <div className="blue-radial max-h-[483px] h-full min-h-[480px] absolute  max-w-[1155px] w-full left-1/2 -translate-x-1/2 top-[16%] opacity-20 blur-[130px] z-0 pointer-events-none"></div>
    </main>
  )
}

export default Homepage
