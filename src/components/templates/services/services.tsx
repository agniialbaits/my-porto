import CardServices from "@/components/organisms/card-services/card-services";
import React from "react";
import Image from "next/image";

const Services = () => {
  const services = [
    {
      number: "01",
      title: "Web Development",
      description: "Modern, fast, and scalable websites built to convert.",
    },
    {
      number: "02",
      title: "AI Agent Build",
      description: "Smart automation that saves time and boosts productivity.",
    },
  ];
  const servicess = [
    {
      number: "03",
      title: "UI/UX Design",
      description: "Beautiful, intuitive designs that users love.",
    },
    {
      number: "04",
      title: "Branding & Creative",
      description: "Strong visuals that make your brand unforgettable.",
    },
  ];
  return (
    <div className="">
      <div className="flex flex-col md:flex-row px-6 md:px-[130px] pt-20 gap-y-6 md:gap-y-0 md:gap-x-10">
        <div
          className="flex flex-col text-[#3B3B3B] w-full md:w-[50%] text-center md:text-left"
          id="text-left"
        >
          <span className="font-bold">Service</span>
          <span className="text-4xl font-bold">
            Building Digital Solutions That Truly Work
          </span>
        </div>
        <div
          className="text-[#3B3B3B] mt-5 w-full md:w-[50%] text-center md:text-left text-2xl"
          id="text-right"
        >
          <span className="">
            We build websites and AI systems that don’t just look good — they
            make your business faster, smarter, and more efficient.
          </span>
        </div>
      </div>
      <div className="flex flex-col md:flex-row pt-10 gap-y-6 md:gap-y-0 md:gap-x-10 w-full h-auto px-6 md:px-[130px] justify-start md:justify-between items-center md:items-stretch">
        {services.map((item, index) => (
          <CardServices
            key={index}
            number={item.number}
            title={item.title}
            description={item.description}
          />
        ))}
        <div className="flex justify-center md:justify-end w-full md:w-auto">
          <Image
            src="/img/services.png"
            alt=""
            width={399}
            height={430}
            className="w-full max-w-[399px] h-auto"
          />
        </div>
      </div>
      <div className="flex flex-col md:flex-row pt-10 gap-y-6 md:gap-y-0 md:gap-x-10 w-full h-auto px-6 md:px-[130px] justify-start md:justify-between items-center md:items-stretch">
        <div className="flex justify-center md:justify-start w-full md:w-auto">
          <Image
            src="/img/servces2.png"
            alt=""
            width={430}
            height={430}
            className="w-full max-w-[430px] h-auto"
          />
        </div>
        {servicess.map((item, index) => (
          <CardServices
            key={index}
            number={item.number}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
};

export default Services;
