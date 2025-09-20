'use client'
import { useEffect, useState } from 'react'
import { Swiper as SwiperType } from 'swiper'
import { Swiper, SwiperSlide } from 'swiper/react'
import { benefitsBody, benefitsHeaders } from '../common/Helper'
import { QuestionIcon } from '../common/Icons'
import Tooltip from './Tooltip'

interface BenefitItem {
  text: string
  highlight?: boolean
  suffix?: string
  tooltip?: string
}

interface BenefitsComparisonProps {
  onSwiperInit?: (swiper: SwiperType) => void
  onSlideChange?: (index: number, fromAutoplay: boolean) => void
  autoplayEnabled?: boolean
}

export default function BenefitsComparison({
  onSwiperInit,
  onSlideChange,
  autoplayEnabled = true,
}: BenefitsComparisonProps) {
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
    <section className="relative">
      <h5 className="text-base text-foreground font-medium mb-2">Benefits</h5>

      <div className="mt-3 benefits">
        <Swiper
          modules={[]}
          spaceBetween={12}
          slideToClickedSlide
          onSwiper={setSwiperInstance}
          breakpoints={{
            0: { slidesPerView: 1 },
            375: { slidesPerView: 1.5 },
            640: { slidesPerView: 2.5 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className="overflow-visible"
        >
          {benefitsHeaders.map((header: string, idx: number) => (
            <SwiperSlide key={idx} className="!h-auto overflow-visible">
              <p className="monitize-head benefits-data-bg whitespace-nowrap">
                {header}
              </p>

              <div className="space-y-1.5 mt-1.5 text-dark-gray">
                {benefitsBody[idx].map((item: BenefitItem, rowIdx: number) =>
                  item.tooltip ? (
                    <Tooltip
                      key={rowIdx}
                      content={item.tooltip}
                      className="w-full"
                      bgColor="bg-[rgba(157,238,238,0.01)]"
                    >
                      <p className="benefits-data-bg whitespace-nowrap w-full flex justify-between items-center">
                        {item.highlight ? (
                          <>
                            <span>
                              <span className="font-medium">{item.text}</span>
                              {item.suffix}
                            </span>
                          </>
                        ) : (
                          item.text
                        )}
                        <QuestionIcon />
                      </p>
                    </Tooltip>
                  ) : (
                    <p
                      key={rowIdx}
                      className="benefits-data-bg whitespace-nowrap"
                    >
                      {item.highlight ? (
                        <>
                          <span className="font-medium">{item.text}</span>
                          {item.suffix}
                        </>
                      ) : (
                        item.text
                      )}
                    </p>
                  ),
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
