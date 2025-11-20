import { Button } from "@/components/atoms/button/button";
import Image from "next/image";
import React from "react";

const CTA = () => {
  const decriptioncta =
    "I&apos;m open to new opportunities and collaborations, so feel free to reach out if you have any questions or would like to discuss potential projects. I look forward to connecting with you soon!";
  return (
    <div className="relative px-[130px] py-[70px]">
      <div className="w-full h-[358px] bg-gradient-to-b from-[#D2D2D2] to-[#FFF5F5] rounded-2xl" />
      <section className="absolute inset-0 z-10 flex items-center justify-between px-[200px]">
        <div className="flex flex-col mt-[10px]">
          <span className="text-black text-4xl w-[500px] font-semibold">
            Let&apos;s Build Something Truly Meaningful Together!
          </span>
          <span className="w-[500px] text-gray-600 mt-5">{decriptioncta}</span>
          <div className="mt-5">
          <Button className="bg-[#006190] w-fit rounded-full px-10 hover:bg-[#006190]/80 transition-all duration-300 py-3 text-white">Get In Toch!</Button>
          </div>
        </div>
        <div className="relative w-[320px] h-[320px]">
          <Image src="/cta.png" alt="cta" fill className="object-contain" />
        </div>
      </section>
    </div>
  );
};

export default CTA;
