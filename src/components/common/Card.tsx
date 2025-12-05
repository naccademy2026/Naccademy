import React from "react";

interface CardProps {
  image: string;
  title: string;
  rating: number;
  reviews: number;
  buttonText?: string;
  onButtonClick?: () => void;
  badgeText?: string;
}

const Card: React.FC<CardProps> = ({
  image,
  title,
  rating,
  reviews,
  buttonText = "Enroll now",
  onButtonClick,
  badgeText = "OFFICIAL",
}) => {
  return (
    <div
      className="
        w-[272px] h-[412px]
        bg-white border border-[#E2E8F0]
        rounded-[20px]
        shadow-[0_4px_16px_rgba(15,23,42,0.08)]
        flex flex-col
        items-center
        pb-5
        overflow-hidden
      "
    >
      {/* Image */}
      <div className="mt-3 w-[252px] h-[165px] rounded-[20px] overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>

      {/* Middle Content */}
      <div className="w-[206px] flex flex-col mt-4 gap-4 flex-grow">
        {/* Badge */}
        <span
          className="
            inline-flex items-center justify-center
            px-3 py-1
            text-[10px] font-semibold
            rounded-full
            bg-[#E6F9EC] text-[#15803D]
            uppercase tracking-[0.08em]
            w-max
          "
        >
          {badgeText}
        </span>

        {/* Title */}
        <h3 className="text-[16px] font-semibold text-[#020617] line-clamp-2 leading-tight">
          {title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <span className="text-yellow-400 text-[14px]">★★★★★</span>
          <span className="text-[13px] font-semibold text-[#020617]">
            {rating.toFixed(1)}
          </span>
          <span className="text-[11px] text-gray-500">
            ({reviews.toLocaleString()})
          </span>
        </div>
      </div>

      {/* Button ALWAYS visible */}
      <div className="mt-4">
        <button
          onClick={onButtonClick}
          className="
            w-[208px] h-[40px]
            rounded-full
            bg-[#0F2346]
            hover:bg-[#122B57]
            transition-colors
            text-white
            font-semibold text-[14px]
          "
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default Card;
