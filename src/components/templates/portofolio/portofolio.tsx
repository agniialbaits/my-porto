"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const Portofolio = () => {
  const projects = [
    {
      title: "Nusantara Estates",
      role: "Frontend Developer, Website",
      year: "2025",
      image: "/img/NE.png",
    },
    {
      title: "Sawala Learnhub",
      role: "Frontend Developer, Mobile App",
      year: "2025",
      image: "/img/SL.png",
    },
    {
      title: "Desa Hegarmanah",
      role: "Frontend Developer, Website",
      year: "2025",
      image: "/img/DH.png",
    },
    {
      title: "Smart Whatsapp AI CS",
      role: "Chatbot Developer, N8N",
      year: "2025",
      image: "/img/aics.png",
    },
  ];

  return (
    <div>
      <div className="flex px-[130px] pt-50 gap-x-10">
        <div className="flex flex-col text-white w-[50%]" id="text-left">
          <span className="font-bold">Portofolio</span>
          <span className="text-4xl font-bold">
            Where Ideas Turn Into Results
          </span>
        </div>
        <div
          className="text-white mt-5 w-[50%] items-center text-2xl"
          id="text-right"
        >
          <span>
            We create digital experiences that combine strategy, design, and technology — crafted to help businesses grow.
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-20 gap-y-10 w-full px-[130px] pt-10 justify-items-center">
        {projects.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            viewport={{ once: true, amount: 0.3 }} // animasi muncul sekali aja
            className="relative overflow-hidden rounded-2xl"
          >
            <Image
              src={item.image}
              alt={item.title}
              width={551}
              height={569}
              className="rounded-xl object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 w-full bg-black/60 text-white py-6 px-5 rounded-b-2xl transition-all duration-500">
              <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
              <div className="flex justify-between text-base opacity-90">
                <span>{item.role}</span>
                <span>{item.year}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Portofolio;
