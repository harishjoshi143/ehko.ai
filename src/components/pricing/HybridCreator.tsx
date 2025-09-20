import CommonButton from "../common/CommonButton";

const HybridCreator = () => {
  return (
    <section className="p-6 md:px-10 md:py-11 border bg-white/30 rounded-2xl border-white backdrop-blur-md mt-16 mb-16 md:mb-8">
      <h3 className="text-2xl xl:text-[28px] font-semibold leading-none text-ruined-smores">
        Not a Hybrid Creator?
      </h3>
      <h3 className="text-2xl xl:text-[28px] leading-none font-medium mt-4 text-dark-gray">
        <span className="text-secondary">
          We&apos;re building with Partners who want to shape the future
        </span>{" "}
        of AI-powered Creator tools that support not just growth and
        monetization, but Creators’ overall well-being and longevity.
      </h3>
      <div className="flex mt-4 gap-8 flex-col md:flex-row justify-between md:items-center">
        <p className="text-dark-gray text-base">
          Let’s explore if we’re the right fit: <br />
          for your community, your business, and your AI roadmap.
        </p>
        <CommonButton
          href="https://api.leadconnectorhq.com/widget/booking/BrEikNdiF45PTUDRY9hV"
          className="max-w-[116px] w-full"
        >
          Contact us
        </CommonButton>
      </div>
    </section>
  );
};

export default HybridCreator;
