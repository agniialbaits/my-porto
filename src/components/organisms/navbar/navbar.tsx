"use client";
import React, { useEffect, useState } from "react";
import Logo from "../../molecules/logo";
import { Button } from "../../atoms/button/button";

const Navbar = () => {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={
        `fixed top-0 left-0 right-0 z-50 px-4 py-3 transition-all duration-500 ease-out ` +
        `${scrolled ? "" : ""} ` +
        `${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`
      }
    >
      <div className="mx-auto max-w-7xl flex items-center justify-center">
        <div
          className={
            `text-white bg-[#006190] w-fit px-6 h-fit flex justify-center items-center rounded-2xl gap-x-[27px] py-2 font-bold text-xl ` +
            `transition-all duration-500 ease-out ` +
            `${scrolled ? "scale-[0.98] shadow-lg" : "scale-100 shadow-none"}`
          }
        >
          <span className="transition-colors duration-300">Home</span>
          <div>
            <Logo alt="gni" />
          </div>
          <div>
            <Button
              onClick={() =>
                window.open(
                  "https://mail.google.com/mail/?view=cm&fs=1&to=agni@levanadigital.com&su=Project%20Inquiry&body=Hi%20Agni%2C%0A%0AI'd%20like%20to%20discuss%20a%20project%20with%20you.",
                  "_blank"
                )
              }
              className="bg-white text-[#F97316] text-lg font-semibold hover:translate-y-[-1px] active:translate-y-[0px] transition-transform duration-200"
            >
              Hire Me!
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
