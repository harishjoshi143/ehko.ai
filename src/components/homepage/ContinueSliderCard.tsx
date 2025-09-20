import Image from "next/image";

type ContinueSliderCardProps = {
  item: string;
  idx: number;
};

const ContinueSliderCard = ({ item, idx }: ContinueSliderCardProps) => {
  return (
    <article className="min-w-[191px] max-w-[191px] p-4 h-[99px] bg-white/15 border border-white rounded-2xl backdrop-blur-md flex justify-center items-center">
      <Image
        src={item}
        width={150}
        height={58}
        unoptimized
        alt={`logo-${idx}`}
        className="w-fit h-fit object-contain"
      />
    </article>
  );
};

export default ContinueSliderCard;
