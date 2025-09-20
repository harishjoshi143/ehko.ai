"use client";
import React, { useState } from "react";
import { DownIcon } from "../common/Icons";

interface FaqItem {
  question: string;
  answer: string;
}

const faqData: FaqItem[] = [
  {
    question: "Do I need to create new content for this to work?",
    answer:
      "No! We start with what you’ve already created. Your public content, frameworks, and internal documents are used to train your ehko. You’re not starting over, you’re activating what you’ve already built.",
  },
  {
    question: "How do I make money with ehko?",
    answer:
      "Monetization is built in. Your audience can subscribe and pay for exclusive access to content, purchase affiliate products, and engage with branded promotional material all through your ehko. It’s easy to set up and always under your control.",
  },
  {
    question: "What if I want to stay involved in conversations?",
    answer:
      "You can drop in live anytime. ehko offers “Live Mode,” letting you jump into conversations with your ehko subscribers to connect and engage even further.",
  },
  {
    question: "What is involved with setting up my ehko?",
    answer:
      "Setting up your ehko means shaping how it speaks, responds, and earns in your voice. Define your ehko’s personality, monetization options, and what topics it can or can’t cover so it always stays true to your values. It’s not just smart, it’s completely governed by you.",
  },
];

const Faqs: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="relative section-x-gap-homepage pt-16 pb-[75px] md:pt-20 md:pb-16 lg:py-20 xl:pt-28 xl:pb-[120px]">
      <div className="custom-container-homepage relative z-20">
        <div className="backdrop-blur-md rounded-2xl border border-white bg-smoke-white p-5 sm:p-6 md:p-10">
          <h2 className="text-custom-2xl md:text-custom-3xl lg:text-custom-4xl font-rubik text-foreground font-semibold !leading-[100%] text-center mx-auto mb-6">
            FAQ
          </h2>
          <div className="">
            {faqData.map((faq, index) => (
              <div
                key={index}
                className={`pt-[15px] pb-1.5 border-t border-mercury`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className={`${
                    openIndex === index && "max-sm:!pb-5 sm:pb-6"
                  } w-full flex cursor-pointer pt-[15px] pb-6 justify-between items-center text-left focus:outline-none`}
                >
                  <span className="text-slate-900 font-rubik text-lg font-medium !leading-[100%]">
                    {faq.question}
                  </span>
                  <div
                    className={`transform transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  >
                    <DownIcon />
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? "max-h-40 mt-2" : "max-h-0"
                  }`}
                >
                  <p className="text-dark-gray font-rubik text-base font-normal !leading-[130%] opacity-80 pb-2.5">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute pointer-events-none right-0 lg:-left-[10%] -bottom-[50%] blur-[200px] lg:rotate-[135deg] bg-secondary/20 z-0 w-[483px] lg:w-[700px] h-[799px] lg:h-[1000px]"></div>
      <div className="absolute pointer-events-none max-lg:hidden -right-[30%] xl:-right-[0%] -bottom-[10%] blur-[200px] rotate-[-45deg] bg-secondary/20 z-0 w-[388px] h-[1000px]"></div>
    </div>
  );
};

export default Faqs;
