import Image from "next/image";
import CommonButton from "../common/CommonButton";
import HeroContinueSlider from "./HeroContinueSlider";

const Hero = () => {
  return (
    <div className="relative max-w-[1440px] mx-auto">
      <div className="relative z-20 section-x-gap-homepage pt-[108px] lg:pt-[126px] xl:pt-[156px]">
        <div className="custom-container-homepage">
          <p className="text-foreground text-center font-rubik text-base font-normal !leading-[150%] mx-auto">
            <span className="max-lg:block">Built for Creators.</span> Powered by
            audience demand.
          </p>
          <h1 className="text-foreground font-rubik text-center font-bold !leading-[84%] tracking-[-1.52px] text-custom-5xl md:text-custom-6xl xl:text-custom-8xl mt-5 max-w-[300px] md:max-w-[400px] xl:max-w-[600px] mx-auto">
            Scale without the <span className="text-bean-red">burnout</span>
          </h1>

          <p className="max-w-[453px] lg:max-w-[600px] mt-5 self-stretch text-light-green text-center leading-[125%] mx-auto">
            Creator’s own their ehko to turn their existing content and
            expertise into an{" "}
            <span className="font-bold text-secondary">
              always-on conversational AI
            </span>{" "}
            version of them, so their audience can keep learning, engaging, and
            buying from them... even when they’re offline.
          </p>
          <CommonButton
            href="/pricing"
            className="mx-auto mt-8 relative"
            variant="star"
          >
            Join Waitlist
          </CommonButton>
          <Image
            className="w-full max-w-[349px] max-h-[461px] mx-auto object-cover mt-11 sm:hidden"
            src="/assets/images/homepage/webp/hero-small-screen-phon.webp"
            alt="phone"
            width={349}
            height={461}
          />
          <p className="text-foreground text-center mx-auto font-rubik text-base font-normal !leading-[150%] mt-11 sm:mt-16 md:mt-[102px] lg:mt-16">
            Trusted in the{" "}
            <span className="font-bold text-secondary">Creator Economy</span>
          </p>
        </div>
      </div>
      <HeroContinueSlider />
      <Image
        className="absolute rotate-[-6.24deg] left-10 max-sm:hidden top-[350px] md:top-[360px] lg:top-[160px] xl:top-[156px] w-[160px] h-[400px] md:w-[186px] md:h-[443px] z-10 xl:w-[264px] xl:h-[629px]"
        src="/assets/images/homepage/webp/hero-left-phone.webp"
        width={264}
        height={629}
        unoptimized
        alt="hero-phone"
      />
      <Image
        className="absolute rotate-[6.24deg] right-10 max-sm:hidden top-[350px] md:top-[360px] lg:top-[180px] xl:top-[156px] w-[160px] h-[400px] md:w-[186px] md:h-[443px] z-10 xl:w-[264px] xl:h-[629px]"
        src="/assets/images/homepage/webp/hero-right-phone.webp"
        width={264}
        height={629}
        unoptimized
        alt="hero-phone"
      />
    </div>
  );
};

export default Hero;
