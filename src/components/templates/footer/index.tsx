import React from "react";
import Image from "next/image";
import Logo from "@/components/molecules/logo";
import SocialLinks from "@/components/molecules/social-links/social-links";
const menuMetadata = [
  {
    title: "Product",
    items: ["Overview", "Pricing", "Use Cases", "Testimonials"],
  },
  {
    title: "Company",
    items: ["About", "Careers", "Press", "Partners"],
  },
  {
    title: "Resources",
    items: ["Blog", "Guides", "Support", "FAQs"],
  },
  {
    title: "Legal",
    items: ["Terms", "Privacy", "Cookies", "Licenses"],
  },
];

const Footer = () => {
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
    <footer className="bg-[#006190] text-white py-10 px-20 rounded-2xl mx-30 mb-100">
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-4 items-start w-[25%]">
          <Logo alt="Agni" />
          <p className="text-sm font-light">
            Empowering ideas through design, code, and innovation.
          </p>
        </div>

        <div className="flex gap-10">
          {menuMetadata.map(({ title, items }, index) => (
            <ul key={index} className="flex flex-col gap-2">
              <li className="font-bold cursor-pointer">{title}</li>
              {items.map((item, subIndex) => (
                <li key={subIndex} className="cursor-pointer">{item}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="mt-10 border-t border-white pt-4 text-sm">
        2025 Agni. All rights reserved
      </div>
    </footer>
  );
};

export default Footer;
