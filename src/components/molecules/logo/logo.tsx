import React from "react";
import Image from "next/image";

const Logo = (props: {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
}) => {
  const { src = "/logo/logo.png", alt = "Logo", width = 42, height = 42 } = props;

  return (
    <div className="flex justify-center items-baseline">
      <Image src={src} alt={alt} width={width} height={height} />
      <p className="text-2xl font-bold text-white">{alt}</p>
    </div>
  );
};

export default Logo;
