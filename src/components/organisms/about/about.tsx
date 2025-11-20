"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/atoms/button/button";

const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const name = "Hello! My Name is Agnia Albaitsah";

  const desc =
    "I’m a Frontend Developer & AI Automation Engineer passionate about blending elegant design with functional technology. My background started at Vocational High School (SMK) majoring in Software Engineering (RPL), where I built a strong foundation in programming, software development, and problem-solving.";

  return (
    <div className="flex flex-col md:flex-row mt-15 gap-x-10 gap-y-10 px-6 md:px-[130px] items-center md:items-start">
      <div
        className={`w-full md:w-1/2 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} transition-all duration-700 ease-out flex justify-center md:justify-start`}
        id="about-left"
      >
        <Image
          src="/img/about-image.png"
          alt="Hero image"
          width={441}
          height={281}
          className="w-full max-w-[441px] h-auto"
        />
      </div>

      <div
        className={`w-full md:w-1/2 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} transition-all duration-700 ease-out mt-10 md:mt-0 text-center md:text-left`}
        id="about-right"
        style={{ transitionDelay: "150ms" }}
      >
        <div className="bg-[#FF9708] items-center justify-center flex w-[229px] h-[50px] rounded-tr-xl rounded-tl-xl rounded-bl-xl rounded-br-0 font-bold mx-auto md:mx-0">
          <span className="text-black text-xl">About me</span>
        </div>
        <div className="mt-5">
          <span className="text-3xl font-bold text-[#3B3B3B]">{name}</span>
          <div className="mt-2">
            <span className="pt-2 text-[#3B3B3B]">{desc}</span>
          </div>
          <div className="flex justify-center md:justify-start">
            <Button className="text-lg bg-[#006190] hover:bg-[#006190] mt-5 h-[42px] w-[172px]">Read More</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
