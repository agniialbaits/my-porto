"use client";
import Image from "next/image";
import React, { useState, useMemo, useCallback } from "react";
import SocialLinks from "@/components/molecules/social-links/social-links";
import { Button } from "@/components/atoms/button/button";

const Hero = () => {
  // state untuk menentukan pane mana yang aktif (kiri penuhi layar atau kanan penuhi layar)
  // null = kedua 50/50, "left" = kiri 0% (ditutup), "right" = kanan 0% (ditutup)
  const [mode, setMode] = useState<null | "left" | "right">(null);

  const sizes = useMemo(() => {
    if (mode === "left") {
      return { left: "0%", right: "100%" };
    }
    if (mode === "right") {
      return { left: "100%", right: "0%" };
    }
    return { left: "50%", right: "50%" };
  }, [mode]);

  const closeLeftOpenRight = useCallback(() => setMode("left"), []);
  const closeRightOpenLeft = useCallback(() => setMode("right"), []);

  const socialLinks = [
    {
      href: "https://linkedin.com",
      src: "/icons/social-icons/pixel_linkedin.png",
      alt: "LinkedIn",
    },
    {
      href: "https://github.com/agniialbaits",
      src: "/icons/social-icons/pixel_github.png",
      alt: "GitHub",
    },
    {
      href: "https://instagram.com/agniialatas",
      src: "/icons/social-icons/pixel_instagram.png",
      alt: "Instagram",
    },
    {
      href: "https://tiktok.com",
      src: "/icons/social-icons/pixel_tiktok.png",
      alt: "TikTok",
    },
  ];
  return (
    <div>
      <div className="flex h-screen relative overflow-hidden">
        <div
          id="leftPane"
          className="bg-[#FDF3F3] text-white text-center relative overflow-hidden transition-all duration-1000 ease-in-out"
          style={{ width: sizes.left }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[172px] h-[72px] flex items-center justify-center">
            <button
              id="leftPaneButton"
              type="button"
              onClick={closeLeftOpenRight}
              className="w-full h-full rounded-l-2xl flex items-center justify-center cursor-pointer transition duration-500 hover:bg-gray-700 bg-[#FF9708] text-white"
            >
              <Image src="/left.png" alt="" width={31} height={31} />
              <span className="pl-2 text-xl font-semibold">Chatbot</span>
            </button>
          </div>
          <div className="flex flex-col justify-center bg-[#D9D9D9] bg-cover bg-center px-48 pt-20 h-screen">
            <h1 className="text-3xl mt-[-150px] sm:text-4xl md:text-5xl lg:text-6xl text-[#006190] font-bold">
              Frontend Developer
            </h1>
            <div>
              <SocialLinks links={socialLinks} />
            </div>
            <div className="">

            <Button className="bg-[#FF9708] cursor-pointer px-10 text-white h-[48px] w-fit text-lg font-semibold rounded-2xl">
              My Portofolio
            </Button>
            </div>
          </div>
        </div>
        <div
          id="rightPane"
          className="bg-white text-black text-center relative overflow-hidden transition-all duration-1000 ease-in-out"
          style={{ width: sizes.right }}
        >
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[172px] h-[72px] flex items-center justify-center">
            <button
              id="rightPaneButton"
              type="button"
              onClick={closeRightOpenLeft}
              className="w-full h-full rounded-r-2xl flex items-center justify-center cursor-pointer transition duration-500 hover:bg-gray-700 bg-[#006190] text-white"
            >
              <span className="pr-2 text-xl font-semibold">Frontend</span>
              <Image src="/right.png" alt="" width={31} height={31} />
            </button>
          </div>
          <div className="flex flex-col justify-center bg-[#FDF3F3] bg-cover bg-center px-48 pt-20 h-screen">
            <h1 className="text-3xl mt-[-150px] sm:text-4xl md:text-5xl lg:text-6xl text-[#FF9708] font-bold">
              Chatbot Developer
            </h1>
            <div>
              <SocialLinks links={socialLinks} />
            </div>
            <div className="">

            <Button className="bg-[#006190] cursor-pointer px-10 text-white h-[48px] w-fit text-lg font-semibold rounded-2xl">
              Contact With Me
            </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
