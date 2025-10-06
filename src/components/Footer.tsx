import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-gray-300 pt-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-6">
        {/* Logo + Newsletter */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
           <Image className='lg:scale-90 scale-50' src="/logo.png" alt="Picture of the author" width={50} height={50} />
            <span className="text-xl font-bold text-white">Mazanga-Estate</span>
          </div>

          {/* Newsletter input */}
          <div className="flex items-center bg-white/10 border border-white/20 rounded-md px-3 py-2 backdrop-blur-md">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-gray-400 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12H8m8 0l-4-4m4 4l-4 4" />
            </svg>
            <input
              type="email"
              placeholder="Enter Your Email"
              className="bg-transparent outline-none w-full text-sm text-white placeholder-gray-400"
            />
            <button className="ml-2 bg-purple-600 p-2 rounded-md hover:bg-purple-700 transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Footer Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Home</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:text-white transition">Hero Section</Link></li>
            <li><Link href="#" className="hover:text-white transition">Features</Link></li>
            <li><Link href="#" className="hover:text-white transition">Properties</Link></li>
            <li><Link href="#" className="hover:text-white transition">Testimonials</Link></li>
            <li><Link href="#" className="hover:text-white transition">FAQ&apos;s</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">About Us</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:text-white transition">Our Story</Link></li>
            <li><Link href="#" className="hover:text-white transition">Our Works</Link></li>
            <li><Link href="#" className="hover:text-white transition">How It Works</Link></li>
            <li><Link href="#" className="hover:text-white transition">Our Team</Link></li>
            <li><Link href="#" className="hover:text-white transition">Our Clients</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Properties</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:text-white transition">Portfolio</Link></li>
            <li><Link href="#" className="hover:text-white transition">Categories</Link></li>
          </ul>

          <h3 className="text-white font-semibold mt-6 mb-4">Services</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:text-white transition">Valuation Mastery</Link></li>
            <li><Link href="#" className="hover:text-white transition">Strategic Marketing</Link></li>
            <li><Link href="#" className="hover:text-white transition">Negotiation Wizardry</Link></li>
            <li><Link href="#" className="hover:text-white transition">Closing Success</Link></li>
            <li><Link href="#" className="hover:text-white transition">Property Management</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:text-white transition">Contact Form</Link></li>
            <li><Link href="#" className="hover:text-white transition">Our Offices</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 border-t bg-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            ©2023 Estatein. All Rights Reserved. <Link href="#" className="hover:text-white">Terms & Conditions</Link>
          </p>

          <div className="flex gap-3">
            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-purple-600 transition">
              <FaFacebookF className="text-white w-4 h-4" />
            </Link>
            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-purple-600 transition">
              <FaLinkedinIn className="text-white w-4 h-4" />
            </Link>
            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-purple-600 transition">
              <FaTwitter className="text-white w-4 h-4" />
            </Link>
            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-purple-600 transition">
              <FaYoutube className="text-white w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
import React from "react";