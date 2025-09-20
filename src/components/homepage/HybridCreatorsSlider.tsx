"use client";
import React, { useRef } from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { creatorsSliderData } from "../common/Helper";
import CreatorSliderCard from "./CreatorSliderCard";

const HybridCreators: React.FC = () => {
  const swiperRef = useRef<HTMLDivElement>(null);

  const handleGrabStart = () => {
    swiperRef.current?.classList.add("grabbing");
  };

  const handleGrabEnd = () => {
    swiperRef.current?.classList.remove("grabbing");
  };

  return (
    <div
      ref={swiperRef}
      className="custom-marquee mt-16 sm:mt-14 lg:mt-[102px] max-w-[1920px] w-full mx-auto overflow-hidden"
    >
      <h2 className="max-xs:max-w-[300px] text-custom-2xl md:text-custom-3xl lg:text-custom-4xl font-semibold font-rubik !leading-[100%] text-foreground mx-auto text-center mb-6 lg:mb-7">
        <span className="text-secondary">Featured</span> Hybrid Creators
      </h2>
      <Swiper
        modules={[Autoplay]}
        spaceBetween={10}
        centeredSlides={true}
        loop={true}
        freeMode={true}
        speed={8000}
        grabCursor={true}
        onTouchStart={handleGrabStart}
        onTouchEnd={handleGrabEnd}
        onMouseDown={handleGrabStart}
        onMouseUp={handleGrabEnd}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        slidesPerView={1.6}
        breakpoints={{
          640: { slidesPerView: 3.2, spaceBetween: 16 },
          1024: { slidesPerView: 4.5, spaceBetween: 20 },
          1280: { slidesPerView: 5.6, spaceBetween: 27 },
        }}
      >
        {[...creatorsSliderData, ...creatorsSliderData].map(
          (creator, index) => (
            <SwiperSlide key={index}>
              <CreatorSliderCard data={creator} />
            </SwiperSlide>
          )
        )}
      </Swiper>
    </div>
  );
};

export default HybridCreators;
