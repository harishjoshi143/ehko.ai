import Link from "next/link";
import { footerArray, footerSocialsIcon } from "./Helper";
import { EhkoLogo } from "./Icons";

const CommonFooter = () => {
  return (
    <footer className="relative bg-white backdrop-blur-md z-20 rounded-t-2xl xl:rounded-t-[42px]">
      <div className="w-full relative max-w-[782px] px-4 mx-auto">
        <div className="px-4 sm:px-6 md:px-8 lg:px-10 py-6 sm:py-8 md:py-10 grid max-xs:grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 max-sm:gap-y-6  sm:gap-7 md:gap-10 text-sm ">
          <div className="max-xs:col-span-2 max-sm:col-span-3">
            <EhkoLogo />
          </div>
          {footerArray.map((section, idx) => (
            <div
              className={`${idx === 2 && "max-xs:col-span-2 "} ${
                idx === 1 && "max-xs:text-right"
              }`}
              key={idx}
            >
              <h4 className="font-medium text-base text-foreground !leading-[150%] tracking-normal mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <Link
                      href={link.href}
                      className=" hover:text-muted-foreground duration-300 transition-all font-normal text-sm !leading-[142%] tracking-normal"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex xs:items-center max-xs:flex-col flex-wrap justify-between gap-6 w-full px-4 sm:px-6 md:px-8 lg:px-10 pb-6">
          <p className="text-mirage-black text-xs font-normal !leading-[133%] tracking-normal">
            © <span>{new Date().getFullYear()}</span> All rights reserved.
          </p>
          <div className="flex max-xs:flex-col gap-3 flex-row relative max-xs:absolute max-xs:right-8 max-xs:bottom-4 bottom-0 right-0 items-center  z-20">
            {footerSocialsIcon.map((social, idx) => (
              <Link
                key={idx}
                href={social.href}
                className="w-6 h-6 flex items-center justify-center bg-primary text-white yellow:text-foreground rounded-full hover:-translate-y-2 duration-300 ease-linear transition"
              >
                {social.icon}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-[1000px] pointer-events-none w-full h-[60px] bg-primary absolute bottom-0 z-0 -translate-x-1/2 left-1/2 blur-[100px] rounded-t-full"></div>
    </footer>
  );
};

export default CommonFooter;
