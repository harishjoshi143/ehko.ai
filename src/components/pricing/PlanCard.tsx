import React from "react";
import { Plan } from "./Plans";
import CommonButton from "../common/CommonButton";

type PlanCardProps = {
  plan: Plan;
  isAnnual: boolean;
};

const PlanCard: React.FC<PlanCardProps> = ({ plan, isAnnual }) => {
  return (
    <article className="px-4 py-5 border max-w-[360px] md:max-w-full mx-auto flex flex-col h-full border-white backdrop-blur-md rounded-xl bg-white/30">
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <h4 className="text-xl font-semibold text-foreground">{plan.name}</h4>
          {plan.popular && (
            <span className="h-[22px] flex leading-none justify-center items-center px-1.5  text-sm font-medium text-primary bg-chat-list rounded-full">
              Popular
            </span>
          )}
        </div>
        <h3 className="text-3xl font-semibold  text-secondary mt-3.5">
          ${isAnnual ? plan.annual : plan.monthly}
        </h3>
        <p className="text-dark-gray/60 mb-5 text-xs min-h-8">{plan.time}</p>
        <p className="text-sm text-dark-gray">{plan.description}</p>
      </div>

      <div className="space-y-3 mt-12">
        <p className="rounded-md py-1 px-1.5 min-h-14 text-primary bg-primary/5 text-xs ">
          {plan.forWhom}
        </p>
        <CommonButton href={plan.href}>{plan.cta}</CommonButton>
      </div>
    </article>
  );
};

export default PlanCard;
