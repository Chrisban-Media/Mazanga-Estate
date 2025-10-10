"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// ✅ Reusable PropertyCard component (inline for now — can move to components folder if you want)
const PropertyCard = ({ image, title, description, price, features }) => {
  return (
    <div className="bg-[#111] rounded-xl border border-white/10 overflow-hidden hover:shadow-lg hover:border-purple-500/40 transition duration-300 flex flex-col">
      {/* Image */}
      <div className="relative w-full h-56 sm:h-64 md:h-72 lg:h-60 xl:h-64">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-400 text-sm flex-grow">
          {description} <Link href="/" className="underline">Read More</Link>
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mt-4">
          {features.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#1a1a1a] text-sm"
            >
              <Image src={f.icon} alt={f.label} width={16} height={16} />
              <span>{f.label}</span>
            </div>
          ))}
        </div>

        {/* Price + Button */}
        <div className="mt-5 flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm">Price</p>
            <p className="font-semibold text-white text-lg">${price}</p>
          </div>
          <Link
            href="/"
            className="bg-[#703BF7] hover:bg-[#8a63f9] text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            View Property Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default function Page() {
  const featureBoxes = [
    {
      icon: "/Icon-(6).png",
      title: "Find Your Dream Home",
    },
    {
      icon: "/Icon-(5).png",
      title: "Unlock Property Value",
    },
    {
      icon: "/Icon-(4).png",
      title: "Effortless Property Management",
    },
    {
      icon: "/Icon-(3).png",
      title: "Smart Investments, Informed Decisions",
    },
  ];

  const properties = [
    {
      image: "/Houseimage/House1.png",
      title: "Seaside Serenity Villa",
      description:
        "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood...",
      price: "300,900,000",
      features: [
        { icon: "/Icony/Icon (2).png", label: "4-Bedroom" },
        { icon: "/Icony/Icon (1).png", label: "3-Bathroom" },
        { icon: "/Icony/Icon.png", label: "Villa" },
      ],
    },
    {
      image: "/Houseimage/House2.png",
      title: "Metropolitan Haven",
      description:
        "A chic and fully-furnished 2-bedroom apartment with panoramic city views...",
      price: "500,000,000",
      features: [
        { icon: "/Icony/Icon (2).png", label: "2-Bedroom" },
        { icon: "/Icony/Icon (1).png", label: "2-Bathroom" },
        { icon: "/Icony/Icon.png", label: "Villa" },
      ],
    },
    {
      image: "/Houseimage/House.png",
      title: "Rustic Retreat Cottage",
      description:
        "An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community...",
      price: "700,000,000",
      features: [
         { icon: "/Icony/Icon (2).png", label: "3-Bedroom" },
        { icon: "/Icony/Icon (1).png", label: "3-Bathroom" },
        { icon: "/Icony/Icon.png", label: "Villa" },
      ],
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <div className="lg:flex lg:flex-row flex flex-col-reverse lg:w-full lg:gap-10 lg:h-100 h-full items-center justify-center mt-20 mb-20">
        {/* Hero Text */}
        <div className="lg:w-1/2 w-full lg:text-left text-left px-5 lg:gap-5 gap-3 flex flex-col items-start justify-center">
          <h1 className="lg:font-semibold font-bold lg:text-5xl text-2xl">
            Discover Your Dream Property with Mazanga
          </h1>
          <p className="font-gray text-1xl">
            Your journey to finding the perfect property begins here. Explore
            our listings to find the home that matches your dreams.
          </p>

          {/* Hero Buttons */}
          <div className="lg:flex lg:flex-row w-full flex flex-col lg:gap-5 gap-3 items-center justify-left">
            <Link
              href="/"
              className="relative inline-flex w-full lg:w-max px-6 py-3 text-white font-semibold rounded-xl backdrop-blur-md bg-black/50 hover:bg-[#212121] justify-center border border-white/30 shadow-lg transition duration-300 ease-out"
            >
              Learn More
            </Link>

            <Link
              href="/"
              className="relative flex w-full lg:w-max items-center justify-center px-6 py-3 text-white font-semibold rounded-xl backdrop-blur-md bg-[#703BF7] hover:bg-[#9971ff] border border-white/30 shadow-lg transition duration-300 ease-out"
            >
              Browse Properties
            </Link>
          </div>

          {/* Service Rates */}
          <div className="w-full mt-10 grid grid-cols-2 sm:grid-cols-2 lg:flex lg:flex-row lg:justify-start justify-center gap-4 lg:gap-5 items-center">
            {[
              { number: "200+", label: "Happy Customers" },
              { number: "10k+", label: "Properties For Clients" },
              { number: "16+", label: "Years of Experience" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-left justify-center bg-[#101010] p-5 rounded-md border border-white/30 backdrop-blur-md transition duration-300 ease-out hover:scale-105 hover:bg-[#1a1a1a] hover:shadow-lg w-full lg:w-[180px] h-[120px]"
              >
                <h3 className="text-2xl font-bold">{item.number}</h3>
                <p className="text-gray-400 text-base">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Image */}
        <div className="lg:w-1/2 w-full flex lg:mb-0 mb-20 items-center justify-center lg:overflow-hidden">
          <Image
            className="lg:scale-[1] scale-[0.90] lg:rounded-[0] rounded-[3]"
            src="/Container.png"
            alt="Picture of a house"
            width={600}
            height={600}
            quality={100}
            priority
          />
        </div>
      </div>

      {/* Feature Boxes Section */}
      <div className="w-full px-5 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
        {featureBoxes.map((feature, index) => (
          <div
            key={index}
            className="group relative flex flex-col items-center justify-center bg-[#111] rounded-xl border border-white/10 p-8 transition duration-300 hover:bg-[#1a1a1a] hover:border-purple-500/40 hover:shadow-lg"
          >
            <div className="absolute top-4 right-4 opacity-50 group-hover:opacity-100 transition">
              <ArrowUpRight className="w-5 h-5 text-gray-400" />
            </div>

            <div className="relative mb-4">
              <div className="absolute inset-0 rounded-full border border-purple-400/30 animate-spin-slow"></div>
              <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-black border border-purple-400/40">
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={50}
                  height={50}
                  className="object-contain"
                />
              </div>
            </div>

            <h3 className="text-white text-center text-base sm:text-lg font-medium">
              {feature.title}
            </h3>
          </div>
        ))}
      </div>

      {/* Featured Properties Section */}
      <div className="lg:w-full lg:gap-10 lg:h-100 h-full items-center justify-center mt-20 mb-10 px-5">
        <h1 className="font-semibold text-2xl mb-2">Featured Properties</h1>
        <div className="lg:w-full w-full lg:flex lg:flex-row flex flex-col lg:gap-50 gap-5">
          <p className="lg:w-[70%] text-1xl text-gray-400 text-base text-justify">
            Explore our handpicked selection of featured properties. Each
            listing offers a glimpse into exceptional homes and investments
            available through Estatein. Click {"View Details"} for more
            information.
          </p>
          <Link
            href="/"
            className="relative inline-flex w-full lg:w-max px-6 py-3 text-white font-semibold rounded-xl backdrop-blur-md bg-black/50 hover:bg-[#212121] justify-center border border-white/30 shadow-lg transition duration-300 ease-out"
          >
            Learn More
          </Link>
        </div>
      </div>

      {/* Property Cards */}
      <div className="w-full px-5 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
        {properties.map((property, index) => (
          <PropertyCard key={index} {...property} />
        ))}
      </div>
    </>
  );
}
