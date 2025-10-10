"use client";
import Image from "next/image";

interface Feature {
  icon: string;
  label: string;
}

interface PropertyCardProps {
  image: string;
  title: string;
  description: string;
  price: string;
  features: Feature[];
}

export default function PropertyCard({
  image,
  title,
  description,
  price,
  features,
}: PropertyCardProps) {
  return (
    <div
      className="
        bg-[#0f0f0f] 
        rounded-xl 
        overflow-hidden 
        border 
        border-white/10 
        shadow-lg 
        flex 
        flex-col 
        transition 
        duration-300 
        hover:scale-[1.02] 
        hover:shadow-xl
      "
    >
      {/* Image */}
      <div className="relative w-full h-56 sm:h-64 md:h-48 lg:h-56 xl:h-64">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-lg md:text-xl font-semibold mb-1">{title}</h3>
        <p className="text-sm text-gray-400 mb-3">
          {description}{" "}
          <span className="text-[#703BF7] cursor-pointer hover:underline">
            Read More
          </span>
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-4">
          {features.map((f, i) => (
            <div
              key={i}
              className="
                flex items-center gap-1 
                bg-[#1a1a1a] 
                rounded-full 
                px-3 
                py-1 
                text-sm 
                text-gray-300 
                border border-white/10
              "
            >
              <Image
                src={f.icon}
                alt={f.label}
                width={16}
                height={16}
                className="object-contain"
              />
              <span>{f.label}</span>
            </div>
          ))}
        </div>

        {/* Price + Button */}
        <div className="mt-auto flex items-center justify-between">
          <p className="text-lg font-semibold">${price}</p>
          <button
            className="
              bg-[#703BF7] 
              text-white 
              px-4 
              py-2 
              rounded-md 
              text-sm 
              font-medium 
              hover:bg-[#8254f8] 
              transition
            "
          >
            View Property Details
          </button>
        </div>
      </div>
    </div>
  );
}
