import Image from "next/image";
import React from "react";

interface SocialLink {
  href: string;
  src: string;
  alt: string;
}

const SocialLinks: React.FC<{ links: SocialLink[] }> = ({ links }) => {
  return (
    <div className="mt-10 mb-5 flex flex-row justify-center items-center gap-5">
      {links.map((link, index) => (
        <a
          key={index}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src={link.src}
            alt={link.alt}
            width={34}
            height={34}
            className="cursor-pointer"
          />
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
