import React from "react";
import { AnnualIcon } from "../common/Icons";

type ToggleButtonProps = {
  active: "monthly" | "annual";
  setActive: (value: "monthly" | "annual") => void;
};

const ToggleButton: React.FC<ToggleButtonProps> = ({ active, setActive }) => {
  return (
    <div className="w-[264px] mx-auto">
      <div className="relative flex bg-white/35 border-2 border-white rounded-full p-1">
        {/* Sliding highlight background */}
        <span
          className="absolute top-1 left-1 h-[calc(100%-8px)] w-[126px] bg-primary rounded-full transition-transform duration-300 ease-in-out"
          style={{
            transform:
              active === "monthly" ? "translateX(0)" : "translateX(125px)",
          }}
        />

        {/* Monthly Button */}
        <button
          onClick={() => setActive("monthly")}
          className={`relative z-10 py-2 px-3 w-[126px] cursor-pointer text-sm font-medium rounded-full transition-colors duration-300 ${
            active === "monthly" ? "text-white" : "text-muted-foreground"
          }`}
        >
          Monthly
        </button>

        {/* Annual Button */}
        <button
          onClick={() => setActive("annual")}
          className={`relative z-10 py-2 flex gap-1 cursor-pointer items-center justify-center px-3 w-[126px] text-sm font-medium rounded-full transition-colors duration-300 ${
            active === "annual" ? "text-white" : "text-muted-foreground"
          }`}
        >
          <AnnualIcon /> Annual
        </button>
      </div>

      <p className="h-[22px] backdrop-blur-3xl z-10 ml-auto mr-2 w-full max-w-[123px] mt-1 flex leading-none justify-center items-center px-1.5  text-sm font-medium text-secondary bg-chat-list rounded-full">
        Save up to 20%
      </p>
    </div>
  );
};

export default ToggleButton;
