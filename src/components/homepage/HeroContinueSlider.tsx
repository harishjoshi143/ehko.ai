import { continueLogoSliderData } from "../common/Helper";
import ContinueSliderCard from "./ContinueSliderCard";

const HeroContinueSlider = () => {
  const duplicatedData = [
    ...continueLogoSliderData,
    ...continueLogoSliderData,
    ...continueLogoSliderData,
  ];

  return (
    <div className="relative">
      <div className="relative w-full px-3 sm:px-5">
        <div className="relative w-full mt-4 overflow-hidden pb-[1px] sm:max-w-[430px] md:max-w-[600px] custom-lg:max-w-[720px] lg:max-w-[850px] xl:max-w-[920px] sm:mx-auto">
          <div className="flex items-center gap-3.5 continue-slider-track">
            {duplicatedData.map((item, idx) => (
              <ContinueSliderCard key={idx} item={item} idx={idx} />
            ))}
          </div>
          <div className="pointer-events-none absolute top-0 left-0 h-full w-12 blur-xl bg-white"></div>
          <div className="pointer-events-none absolute top-0 right-0 h-full w-12 blur-xl bg-white"></div>
        </div>
      </div>
      {/* <div className="max-w-[1100px] pointer-events-none -z-10 w-full h-[250px] bg-secondary/60 sm:bg-secondary/50 absolute top-0 left-1/2 -translate-x-1/2 blur-[250px]"></div> */}
    </div>
  );
};

export default HeroContinueSlider;
