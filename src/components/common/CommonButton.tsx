import Link from "next/link";
import React from "react";
import { GreenStarIcon } from "./Icons";

interface CommonButtonProps {
  children: React.ReactNode;
  variant?: "normal" | "star";
  className?: string;
  href: string;
}

const commonClasses =
  "cursor-pointer text-secondary block group text-base w-fit font-medium !leading-[100%] font-inter rounded-2xl border-2 border-secondary duration-300 transition-all hover:bg-secondary hover:text-white";

const normalClasses = "py-[10.4px] px-4";
const starClasses = "flex items-center gap-2 py-[14.4px] px-4";

const CommonButton: React.FC<CommonButtonProps> = ({
  children,
  variant = "normal",
  className,
  href,
}) => {
  const variantClasses = variant === "star" ? starClasses : normalClasses;

  return (
    <Link
      href={href || "/"}
      className={`${className} ${commonClasses} ${variantClasses}`}
    >
      {variant === "star" && <GreenStarIcon />}
      {children}
      {variant === "star" && <GreenStarIcon />}
    </Link>
  );
};

export default CommonButton;
