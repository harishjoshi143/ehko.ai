import Image from "next/image";
import React from "react";

type CreatorSliderCardProps = {
  data: {
    image: string;
    username: string;
    description: string;
  };
};

const CreatorSliderCard: React.FC<CreatorSliderCardProps> = ({ data }) => {
  return (
    <article className="rounded-xl overflow-hidden max-w-[500px] max-h-[500px] 2xl:max-h-[600px]">
      <div className="relative w-full aspect-[231/338] rounded-xl">
        <Image
          src={data.image}
          alt={data.username}
          fill
          className="object-cover w-full h-full rounded-xl"
          unoptimized
        />
      </div>
      <div className="mt-[18px]">
        <h3 className="text-secondary font-medium font-rubik text-base !leading-[130%] tracking-[-0.48px]">
          {data.username}
        </h3>
        <p className="text-dark-gray font-normal text-sm font-rubik leading-[130%] tracking-[-0.42px] opacity-80 mt-0.5">
          {data.description}
        </p>
      </div>
    </article>
  );
};

export default CreatorSliderCard;
