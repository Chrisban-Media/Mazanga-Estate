"use client";
import Link from "next/link";

export default function GlassButton({ href = "/contact", label = "Contact Us" }) {
  return (
    <Link
      href={href}
      className="
        relative 
        inline-flex 
        items-center 
        justify-center 
        px-6 
        py-3 
        text-white 
        font-semibold 
        rounded-xl 
        backdrop-blur-md 
        bg-black/50
        hover:bg-black/20 
        border 
        border-white/30 
        shadow-lg 
        transition 
        duration-300 
        ease-out
      "
    >
      {label}
    </Link>
  );
}

