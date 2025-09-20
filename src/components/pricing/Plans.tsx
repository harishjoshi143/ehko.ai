'use client'
import React, { useState, useEffect } from 'react'
import { Swiper as SwiperType } from 'swiper'
import PlanCard from './PlanCard'
import ToggleButton from './ToggleButton'
import { plans } from '../common/Helper'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'

export type Plan = {
  name: string
  monthly: number
  annual: number
  description: string
  popular?: boolean
  forWhom: string
  time: string
  href: string
  cta: string
}

interface PlansProps {
  onSwiperInit?: (swiper: SwiperType) => void
  onSlideChange?: (index: number, fromAutoplay: boolean) => void
  autoplayEnabled?: boolean
  isMainSlider?: boolean
}

const Plans: React.FC<PlansProps> = ({
  onSwiperInit,
  onSlideChange,
  autoplayEnabled = true,
  isMainSlider = false,
}) => {
  const [active, setActive] = useState<'monthly' | 'annual'>('annual')
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null)

  useEffect(() => {
    if (swiperInstance && onSwiperInit) {
      onSwiperInit(swiperInstance)

      // Add slide change listener
      const handleSlideChange = () => {
        if (onSlideChange) {
          // Check if this change is from autoplay
          const isFromAutoplay = swiperInstance.autoplay?.running || false
          onSlideChange(swiperInstance.activeIndex, isFromAutoplay)
        }
      }

      swiperInstance.on('slideChange', handleSlideChange)

      // Cleanup
      return () => {
        swiperInstance.off('slideChange', handleSlideChange)
      }
    }
  }, [swiperInstance, onSwiperInit, onSlideChange])

  return (
    <section className="space-y-8 xl:space-y-[62px] md:space-y-14">
      <ToggleButton active={active} setActive={setActive} />

      <div className="pricing flex flex-col gap-4 relative">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{
            el: '.swiper-pagination-pricing',
            clickable: true,
          }}
          spaceBetween={12}
          autoplay={
            isMainSlider
              ? {
                  delay: 2500,
                  disableOnInteraction: true,
                  pauseOnMouseEnter: true,
                }
              : false
          }
          slideToClickedSlide
          onSwiper={setSwiperInstance}
          breakpoints={{
            0: { slidesPerView: 1 },
            375: { slidesPerView: 1.5 },
            640: { slidesPerView: 2.5 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
        >
          {plans.map((plan, index) => (
            <SwiperSlide key={index} className="!h-auto flex">
              <div className="flex-1 flex h-full">
                <PlanCard plan={plan} isAnnual={active === 'annual'} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="swiper-pagination-pricing min-w-[60px] relative flex items-center justify-center gap-1" />
      </div>
    </section>
  )
}

export default Plans
