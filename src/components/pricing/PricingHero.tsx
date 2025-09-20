"use client";
import { QuestionIcon } from "../common/Icons";
import Tooltip from "./Tooltip";

const PricingHero = () => {
  return (
    <section className="pt-[126px] md:pt-[134px] lg:pt-[125px] pb-8 xl:pb-10 relative">
      <div className="mx-auto w-full relative px-4">
        <h2 className="text-3xl xs:text-[39px] md:text-5xl xl:text-[52px] tracking-[-0.78px] md:tracking-[-1px] xl:-tracking-[1.04px] text-center font-bold leading-none md:leading-[92%]">
          The first drop goes <br />
          <span className="text-primary">live October 15</span>
        </h2>

        <p className="text-light-green max-w-[450px] mx-auto leading-[125%] text-center mt-5">
          100 new{" "}
          <Tooltip content="YOU! Part educator, part entrepreneur, part community builder">
            <span className="text-secondary font-semibold inline-flex items-center gap-1">
              Hybrid Creators <QuestionIcon />
            </span>
          </Tooltip>{" "}
          per week, every week. The waitlist below is how you reserve your spot
          in the next drop.
        </p>
      </div>
    </section>
  );
};
export default PricingHero;
