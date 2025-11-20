import React from "react";

interface CardServicesProps {
  number: string;
  title: string;
  description: string;
}

const CardServices: React.FC<CardServicesProps> = ({
  number,
  title,
  description,
}) => {
  return (
    <div className="flex flex-col text-left justify-center py-[45px] px-[37px] shadow-lg shadow-gray-400 gap-4 bg-gradient-to-b from-[#D2D2D2] to-[#FFF5F5] rounded-3xl w-[400px]">
      <span className="text-[#686868] text-[64px] font-bold" id="number-card">
        {number}
      </span>
      <div className="border-b-1 border-gray-400 pb-5">
        <span className="text-[#202020] text-2xl" id="title-card">
          {title}
        </span>
      </div>
      <span className="text-black" id="description-card">
        {description}
      </span>
    </div>
  );
};

export default CardServices;
