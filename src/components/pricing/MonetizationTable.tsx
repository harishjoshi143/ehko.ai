'use client'
import { useEffect, useState } from 'react'
import { Swiper as SwiperType } from 'swiper'
import { Swiper, SwiperSlide } from 'swiper/react'
import { ourSplits, yourSplits } from '../common/Helper'

interface SliderData {
  label?: string
  value: string
}

interface SliderProps {
  data: SliderData[]
  head?: boolean
  className?: string
  onSwiperInit?: (swiper: SwiperType) => void
  onSlideChange?: (index: number, fromAutoplay: boolean) => void
  autoplayEnabled?: boolean
}

function Slider({
  data,
  head = false,
  className = '',
  onSwiperInit,
  onSlideChange,
  autoplayEnabled = true,
}: SliderProps) {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null)

  useEffect(() => {
    if (swiperInstance && onSwiperInit) {
      onSwiperInit(swiperInstance)

      // Add slide change listener
      const handleSlideChange = () => {
        if (onSlideChange) {
          onSlideChange(swiperInstance.activeIndex, false)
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
    <Swiper
      modules={[]}
      spaceBetween={12}
      slideToClickedSlide
      onSwiper={setSwiperInstance}
      breakpoints={{
        0: { slidesPerView: 1 },
        375: { slidesPerView: 1.7 },
        640: { slidesPerView: 2.7 },
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 4 },
      }}
      className={`w-full rounded-xl bg-white/10 border border-white/40 ${className}`}
    >
      {data.map((item, i) => (
        <SwiperSlide
          key={i}
          className="!flex items-center whitespace-nowrap !gap-3 px-4 py-2"
        >
          {item.label && (
            <p
              className={`text-sm ${
                head
                  ? 'font-medium text-dark-gray'
                  : 'text-dark-gray/60 leading-none'
              }`}
            >
              {item.label}
            </p>
          )}
          <p
            className={`w-full ${
              head
                ? i === 0
                  ? 'text-start monitize-head'
                  : 'text-center monitize-head'
                : i === 0
                ? '!text-left monitize-body'
                : 'text-center monitize-body'
            }`}
          >
            {item.value}
          </p>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

interface MonetizationTableProps {
  onSwiper1Init?: (swiper: SwiperType) => void
  onSwiper2Init?: (swiper: SwiperType) => void
  onSlideChange?: (index: number, fromAutoplay: boolean) => void
  autoplayEnabled?: boolean
}

export default function MonetizationTable({
  onSwiper1Init,
  onSwiper2Init,
  onSlideChange,
  autoplayEnabled = true,
}: MonetizationTableProps) {
  return (
    <section className="mt-8 md:mt-12 xl:mt-8">
      <h5 className="text-base text-foreground font-medium mb-2">
        Monetization
      </h5>
      <p className="text-sm text-dark-gray/80 mb-3">
        You set your ehko trial limits and subscription price for recurring
        revenue
      </p>

      {/* Your Split */}
      <Slider
        data={yourSplits}
        head
        onSwiperInit={onSwiper1Init}
        onSlideChange={onSlideChange}
        autoplayEnabled={autoplayEnabled}
      />

      {/* Our Split */}
      <Slider
        data={ourSplits}
        className="mt-1"
        onSwiperInit={onSwiper2Init}
        onSlideChange={onSlideChange}
        autoplayEnabled={autoplayEnabled}
      />
    </section>
  )
}
