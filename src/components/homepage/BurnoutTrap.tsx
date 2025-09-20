'use client'
import React from 'react'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { burnoutSliderData } from '../common/Helper'
import { BurnoutLeftArrow } from '../common/Icons'
import Paragraph from '../common/Paragraph'
import BurnoutSliderCard from './BurnoutSliderCard'

const BurnoutTrap: React.FC = () => {
  return (
    <div className="relative mt-16 sm:mt-[157px] md:mt-[246px] lg:mt-[157px] section-x-gap-homepage max-w-[1920px] mx-auto">
      <div className="">
        <h2 className="max-sm:max-w-[500px] text-custom-2xl md:text-custom-3xl lg:text-4xl text-center mx-auto font-semibold !leading-[100%] text-foreground">
          <span className="text-bean-red sm:block">
            90% of Creators report burnout
          </span>
          &nbsp; from the pressure to be “always-on”
        </h2>
        <Paragraph
          wrapClass="max-xs:block"
          className="mt-4 sm:mt-[22px] max-xs:!max-w-[300px] max-md:max-w-[500px]"
          endingTextClass="sm:block"
          startingText="ehko is for you, the"
          boldText="Hybrid Creator"
          highlightedText="part educator, part entrepreneur, part community builder"
          endingText="to protect your time and amplify your voice"
        />
        <div className="relative mt-10">
          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: '.custom-prev',
              nextEl: '.custom-next',
            }}
            slidesPerView={1}
            spaceBetween={30}
            initialSlide={0}
            breakpoints={{
              0: {
                slidesPerView: 1,
                centeredSlides: false,
                spaceBetween: 30,
              },
              1440: {
                slidesPerView: 2.5,
                centeredSlides: true,
                spaceBetween: 12,
              },
              1740: {
                slidesPerView: 3,
                centeredSlides: true,
                spaceBetween: 12,
              },
            }}
          >
            {burnoutSliderData.map((slide, index) => (
              <SwiperSlide
                className="rounded-xl pb-28 sm:pb-[87px] "
                key={index}
              >
                <BurnoutSliderCard data={slide} />
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="relative max-w-[720px] mx-auto w-full">
            <div className="flex max-sm:mt-5 sm:absolute z-30 left-0 bottom-3.5 justify-center sm:justify-start gap-1">
              <button className="custom-prev group burnout-slider-navigation group">
                <BurnoutLeftArrow
                  pathClass="stroke-foreground group-disabled:stroke-muted-foreground"
                  className="mr-1"
                />
              </button>
              <button className="custom-next group burnout-slider-navigation group">
                <BurnoutLeftArrow
                  pathClass="stroke-foreground group-disabled:stroke-muted-foreground"
                  className="ml-0.5 rotate-180"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute z-0 pointer-events-none -left-[30%] lg:-left-[10%] -bottom-[50%] sm:-bottom-[100%] w-[483px] h-[799px] bg-secondary/20 blur-[200px]"></div>
      <div className="absolute z-0 pointer-events-none -right-[10%] max-xl:hidden -bottom-[50%] w-[448px] h-[483px] bg-secondary/20 blur-[200px]"></div>
    </div>
  )
}

export default BurnoutTrap
