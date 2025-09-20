"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import CommonButton from "./CommonButton";
import { CrossIcon, EhkoLogo } from "./Icons";
import { navLinks } from "./Helper";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <div className="section-x-gap-homepage">
        <nav
          className={`fixed  top-0 left-1/2 -translate-x-1/2 z-50 custom-container-homepage bg-white/80 rounded-[20px] mt-[20px] py-[5px] pl-2.5 pr-4 md:pr-1 flex items-center justify-between`}
        >
          <Link href="/" className="cursor-pointer">
            <EhkoLogo />
          </Link>
          {/* Desktop Nav Links */}
          <ul className="hidden md:flex space-x-6 items-center">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  className="text-muted-foreground font-rubik text-sm font-normal !leading-[100%] duration-300 transition-all hover:text-secondary"
                  href={link.href}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          {/* Desktop Button */}
          <div className="flex items-center gap-[18px]">
            <CommonButton href="/pricing" variant="normal">
              Join Waitlist
            </CommonButton>
            {/* Mobile Menu Button (Custom Hamburger to X) */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col gap-1.5 relative z-50 cursor-pointer"
              aria-label="Toggle menu"
            >
              <span
                className={`block w-4 border-1 border-dark-gray rounded-full`}
              />
              <span
                className={`block w-4 border-1 border-dark-gray rounded-full`}
              />
            </button>
          </div>
        </nav>
      </div>
      <div
        className={`fixed top-0 right-0 h-full z-[90] w-[250px] bg-white shadow-lg transform transition-transform duration-300 md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div
          onClick={() => setMenuOpen(!menuOpen)}
          className="px-6 pt-9 pb-6 flex flex-col gap-6"
        >
          <div className="flex justify-end">
            <CrossIcon className="w-6 h-6" />
          </div>
          <div className="-ml-3.5">
            <EhkoLogo />
          </div>{" "}
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground font-rubik text-base font-medium hover:text-secondary transition-all"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <CommonButton
            href="/pricing"
            className="w-fit !rounded-md"
            variant="normal"
          >
            Join Waitlist
          </CommonButton>
        </div>
      </div>
    </>
  );
};

export default Navbar;
