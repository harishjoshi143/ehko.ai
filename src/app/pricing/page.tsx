'use client'
import CommonFooter from '@/components/common/CommonFooter'
import Navbar from '@/components/common/Navbar'
import BenefitsComparison from '@/components/pricing/BenefitsComparison'
import HybridCreator from '@/components/pricing/HybridCreator'
import MonetizationTable from '@/components/pricing/MonetizationTable'
import Plans from '@/components/pricing/Plans'
import PricingHero from '@/components/pricing/PricingHero'
import { useRef, useState, useCallback } from 'react'
import { Swiper as SwiperType } from 'swiper'

const PricingPage: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [autoplayEnabled, setAutoplayEnabled] = useState<boolean>(true)

  // Refs for all swipers
  const plansSwiper = useRef<SwiperType | null>(null)
  const monetizationSwiper1 = useRef<SwiperType | null>(null)
  const monetizationSwiper2 = useRef<SwiperType | null>(null)
  const benefitsSwiper = useRef<SwiperType | null>(null)
  const isUpdating = useRef<boolean>(false)

  // Stop all autoplays when user interacts
  const stopAllAutoplays = useCallback(() => {
    const swipers = [
      plansSwiper.current,
      monetizationSwiper1.current,
      monetizationSwiper2.current,
      benefitsSwiper.current,
    ]

    swipers.forEach((swiper) => {
      if (swiper?.autoplay) {
        swiper.autoplay.stop()
      }
    })
    setAutoplayEnabled(false)
  }, [])

  // Start all autoplays
  const startAllAutoplays = useCallback(() => {
    const swipers = [
      plansSwiper.current,
      monetizationSwiper1.current,
      monetizationSwiper2.current,
      benefitsSwiper.current,
    ]

    swipers.forEach((swiper) => {
      if (swiper?.autoplay) {
        swiper.autoplay.start()
      }
    })
    setAutoplayEnabled(true)
  }, [])

  // Sync all sliders to the same index
  const syncSliders = useCallback(
    (index: number, fromAutoplay: boolean = false): void => {
      if (isUpdating.current) return

      // If this is a manual interaction, stop all autoplays
      if (!fromAutoplay) {
        stopAllAutoplays()
      }

      isUpdating.current = true
      setActiveIndex(index)

      const swipers: (SwiperType | null)[] = [
        plansSwiper.current,
        monetizationSwiper1.current,
        monetizationSwiper2.current,
        benefitsSwiper.current,
      ]

      swipers.forEach((swiper) => {
        if (swiper && swiper.activeIndex !== index) {
          swiper.slideTo(index, 300, false) // false to not trigger callbacks
        }
      })

      setTimeout(() => {
        isUpdating.current = false
      }, 350) // Slightly longer than transition duration
    },
    [stopAllAutoplays],
  )

  return (
    <main className="overflow-hidden relative bg-white-smoke">
      <div className="md:max-w-[1160px] pointer-events-none max-w-[570px] max-h-[570px] -rotate-135 md:max-h-[1185px] w-full h-full blue-radial absolute -top-[300px] sm:-top-[600px] md:-top-[700px] xl:-top-[890px] -translate-x-1/2 left-1/2 blur-[126px] z-0"></div>
      <div className="w-[800px] h-[500px] pointer-events-none absolute top-[25%] -rotate-3 -left-[3%] bg-primary opacity-25 blur-[200px]"></div>
      <div className="w-[780px] h-[500px] pointer-events-none absolute top-[70%] xl:top-[55%] right-[20%] bg-primary opacity-20 blur-[200px] rotate-45"></div>

      <Navbar />
      <PricingHero />

      <div className="max-w-5xl px-4 mx-auto">
        <Plans
          onSwiperInit={(swiper: SwiperType) => {
            plansSwiper.current = swiper
          }}
          onSlideChange={syncSliders}
          autoplayEnabled={autoplayEnabled}
          isMainSlider={true}
        />
        <div className="space-y-[41px]">
          <MonetizationTable
            onSwiper1Init={(swiper: SwiperType) => {
              monetizationSwiper1.current = swiper
            }}
            onSwiper2Init={(swiper: SwiperType) => {
              monetizationSwiper2.current = swiper
            }}
            onSlideChange={syncSliders}
            autoplayEnabled={autoplayEnabled}
          />
          <BenefitsComparison
            onSwiperInit={(swiper: SwiperType) => {
              benefitsSwiper.current = swiper
            }}
            onSlideChange={syncSliders}
            autoplayEnabled={autoplayEnabled}
          />
        </div>
        <HybridCreator />
      </div>
      <CommonFooter />
    </main>
  )
}

export default PricingPage
