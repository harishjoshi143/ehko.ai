import React from "react";

interface ParagraphProps {
  startingText?: string;
  boldText?: string;
  className?: string;
  endingText?: string;
  tooltip?: string;
  highlightedText?: string;
  endingTextClass?: string;
  startingTextClass?: string;
  boldTextClass?: string;
  wrapClass?:string
}

const Paragraph: React.FC<ParagraphProps> = ({
  startingText,
  boldText,
  className,
  endingText,
  tooltip,
  highlightedText,
  endingTextClass,
  startingTextClass,
  boldTextClass,
  wrapClass,
}) => {
  return (
    <p
      className={`text-light-green text-center font-rubik text-base font-normal !leading-[125%] mx-auto ${className}`}
    >
      <span className={`${wrapClass}`}>
        <span className={`${startingTextClass}`}>{startingText}</span>&nbsp;
        <span className="relative group font-bold text-secondary cursor-pointer">
          <span className={`${boldTextClass}`}>{boldText}</span>
          {tooltip && (
            <span
              className="
                absolute bottom-full left-1/2 -translate-x-1/2 mb-2
                w-max max-w-[200px] px-2 py-1
                bg-black text-white text-xs rounded
                opacity-0 group-hover:opacity-100
                pointer-events-none transition-opacity duration-200
                whitespace-normal
              "
            >
              {tooltip}
            </span>
          )}
        </span>
      </span>
      &nbsp;
      {highlightedText && (
        <span
          className={`text-secondary font-rubik text-base font-normal !leading-[150%] bg-blue-lily px-1 pb-0.5 rounded-full`}
        >
          {highlightedText}
        </span>
      )}
      &nbsp;<span className={`${endingTextClass}`}>{endingText}</span>
    </p>
  );
};

export default Paragraph;
