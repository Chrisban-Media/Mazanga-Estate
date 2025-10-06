"use client"
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import GlassButton from './Button'

const Header = () => {

    const [menu, setMenu] = React.useState(false)   
  return (
    <>
    
 
    <div className='w-full flex flex-row items-center justify-between h-20 bg-white/10  text-white'>
        {/* header logo and website name */}
    <div className='flex items-center lg:gap-3 lg:ml-5 justify-center'>
  <Image className='lg:scale-90 scale-50' src="/logo.png" alt="Picture of the author" width={50} height={50} />
  <h1>Mazanga-Estate</h1>
  </div>
        {/* navigation links */}
  <div className='hidden md:flex'>
    <nav className='flex w-full flex-row gap-8 text-md font-md items-center justify-center'>
       <Link className='backdrop-blur-md p-1.5 px-4 rounded-xl

        hover:bg-black/50 
         hover:border 
        hover:border-white/30 
        hover:shadow-lg 
         hover:transition 
         hover:duration-300 
       hover:ease-out' href="/home">Home</Link>
       <Link className='backdrop-blur-md p-1.5 px-4 rounded-xl

        hover:bg-black/50 
         hover:border 
        hover:border-white/30 
        hover:shadow-lg 
         hover:transition 
         hover:duration-300 
       hover:ease-out' href="/about">About</Link>
         <Link className='backdrop-blur-md p-1.5 px-4 rounded-xl

        hover:bg-black/50 
         hover:border 
        hover:border-white/30 
        hover:shadow-lg 
         hover:transition 
         hover:duration-300 
       hover:ease-out' href="/properties">Properties</Link>
            <Link className='backdrop-blur-md p-1.5 px-4 rounded-xl

        hover:bg-black/50 
         hover:border 
        hover:border-white/30 
        hover:shadow-lg 
         hover:transition 
         hover:duration-300 
       hover:ease-out' href="/services">Services</Link>
    </nav>
  </div>
    
    {/* contact button */}
    <div className='mr-4 hidden md:block'>
      <GlassButton /> 
    </div>

    {/* Hambuger menu for mobile */}
    <div className='md:hidden mr-4' onClick={() => setMenu(!menu)}>
    <button><svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><g fill="none" stroke="currentColor" strokeDasharray={16} strokeDashoffset={16} strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}><path d="M5 5h14"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.2s" values="16;0"></animate></path><path d="M5 12h14"><animate fill="freeze" attributeName="stroke-dashoffset" begin="0.2s" dur="0.2s" values="16;0"></animate></path><path d="M5 19h14"><animate fill="freeze" attributeName="stroke-dashoffset" begin="0.4s" dur="0.2s" values="16;0"></animate></path></g></svg></button>
    </div>



</div>
      {/* Mobile Nav */}
          <div 
      className={`
        ${menu ? "flex" : "hidden"}
        flex-col gap-3 
        fixed top-16 right-4 left-4  h-full
        transition-all duration-500 
        ease-in-out 
       
      `} onClick={() => setMenu(false)}/>
<nav
      className={`
        ${menu ? "flex" : "hidden"}
        flex-col gap-3 
        fixed top-25 right-4 left-4 
        p-5 rounded-2xl 
        bg-white/10 
        z-50
        backdrop-blur-lg 
        border border-white/20 
        shadow-lg 
        transition-all duration-500 
        ease-in-out 
        animate-[slideDown_0.4s_ease-out]
      `}

    >
      <Link
        href="/home"
        className="text-white text-lg font-medium hover:text-gray-200 hover:translate-x-1 transition-all duration-300"
      >
        Home
      </Link>
      <Link
        href="/about"
        className="text-white text-lg font-medium hover:text-gray-200 hover:translate-x-1 transition-all duration-300"
      >
        About
      </Link>
      <Link
        href="/properties"
        className="text-white text-lg font-medium hover:text-gray-200 hover:translate-x-1 transition-all duration-300"
      >
        Properties
      </Link>
      <Link
        href="/services"
        className="text-white text-lg font-medium hover:text-gray-200 hover:translate-x-1 transition-all duration-300"
      >
        Services
      </Link>
      <Link
        href="/contact"
        className="text-white text-lg font-medium hover:text-gray-200 hover:translate-x-1 transition-all duration-300"
      >
        Contact
      </Link>
    </nav>

   </>
  )
}

export default Header
