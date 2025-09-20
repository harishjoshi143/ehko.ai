import React from "react";
import { EhkoLogo, RoundedArrow } from "../common/Icons";

interface BurnoutSliderCardData {
  title: string;
  description: string;
  message: string;
  icon: React.ReactNode;
}

interface BurnoutSliderCardProps {
  data: BurnoutSliderCardData;
}

const BurnoutSliderCard: React.FC<BurnoutSliderCardProps> = ({ data }) => {
  return (
    <article className="bg-medium-white border max-w-[720px] mx-auto border-white rounded-2xl p-6 md:p-10 h-[315px] sm:h-[343px] relative">
      <div className="flex items-start max-sm:flex-col gap-4">
        <div className="w-12 h-12 rounded-full bg-bean-red flex justify-center items-center">
          {data.icon}
        </div>
        <div className="flex-1 mt-3">
          <i className="text-foreground font-rubik  font-semibold !leading-[100%] text-lg sm:text-2xl">
            {data.title}
          </i>
          <i className="text-base sm:text-lg text-bean-red  font-normal !leading-[130%] opacity-80 max-w-[463px] line-clamp-4 mt-3 sm:ml-1">
            {data.description}
          </i>
        </div>
      </div>
      <div className="absolute max-xs:left-3.5 right-9 top-[265px] sm:top-[215px]">
        <div className="max-w-[409px] rotate-[3.298deg] w-full p-6 burnout-gradient-card rounded-xl backdrop-blur-xs pt-2 pr-2 pb-7 pl-7 sm:pb-8 sm:pl-8">
          <div className="flex justify-end">
            <EhkoLogo className="w-[42px] h-[21px]" />
          </div>
          <div className="flex justify-between items-start">
            <strong className="block text-foreground text-lg sm:text-2xl font-rubik italic font-semibold !leading-[100%]">
              Now with your ehko...
            </strong>
          </div>
          <p className="text-secondary font-rubik text-base font-normal !leading-[130%] max-w-[350px] mt-3 sm:mt-[22px] max-sm:line-clamp-4">
            {data.message}
          </p>
        </div>
      </div>
      <div className="absolute max-sm:hidden left-[13%] md:left-[25%] lg:left-[28%] bottom-[8%]">
        <RoundedArrow />
      </div>
    </article>
  );
};

export default BurnoutSliderCard;
