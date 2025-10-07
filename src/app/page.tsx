import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const page = () => {
  return (
   <div className='lg:flex lg:flex-row flex flex-col-reverse lg:w-full lg:gap-10 lg:h-100 h-full items-center justify-center mt-20 mb-20'>
   {/* Hero text */}
    <div className='lg:w-1/2 w-full lg:text-left text-left px-5 lg:gap-5 gap-3 flex flex-col items-start justify-center'>
    <h1 className='lg:font-semibold font-bold lg:text-5xl text-2xl'>Discover Your Dream Property with Mazanga</h1>
    <p className='font-gray text-1xl'>Your journey to finding the perfect property begins here. Explore our listings to find the home that matches your dreams.</p>
    
    {/* hero buttons */}
    <div className='lg:flex lg:flex-row w-full flex flex-col lg:gap-5 gap-3 items-center  justify-left'>
       <Link
      href='/'
      className="
        relative 
        inline-flex 
         w-full lg:w-max
        px-6 
        py-3 
        text-white 
        font-semibold 
        rounded-xl 
        backdrop-blur-md 
        bg-black/50
        hover:bg-[#212121]
        justify-center

        border 
        border-white/30 
        shadow-lg 
        transition 
        duration-300 
        ease-out
      "
    >
     Learn More
    </Link>
        <Link
      href='/'
      className="
        relative
        flex                /* full-width stretch */
        w-full              /* take full width on mobile */
         lg:w-max    /* revert to natural width from small screens and up */
        items-center
        justify-center
        px-6 
        py-3 
        text-white 
        font-semibold 
        rounded-xl 
        backdrop-blur-md 
        bg-[#703BF7]
        hover:bg-[#9971ff]
        border 
        border-white/30 
        shadow-lg 
        transition 
        duration-300 
        ease-out
      "
    >
      Browse Properties
    </Link> 

  </div>
          
{/* Service Rates */}
<div className="w-full mt-10 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row lg:justify-start justify-center gap-4 lg:gap-5 items-center">
  {[
    { number: "200+", label: "Happy Customers" },
    { number: "10k+", label: "Properties For Clients" },
    { number: "16+", label: "Years of Experience" },
  ].map((item, index) => (
    <div
      key={index}
      className="
        flex 
        flex-col 
        items-left 
        justify-center 
        bg-[#101010] 
        p-5 
        rounded-md 
        border 
        border-white/30 
        backdrop-blur-md 
        transition 
        duration-300 
        ease-out 
        hover:scale-105 
        hover:bg-[#1a1a1a] 
        hover:shadow-lg 
        w-full 
        lg:w-[180px]
        h-[120px]
      "
    >
      <h3 className="text-2xl font-bold">{item.number}</h3>
      <p className="text-gray-400 text-base">{item.label}</p>
    </div>
  ))}
</div>

            
            </div>
    {/* hero image */}
    <div className='lg:w-1/2  w-full flex lg:mb-0 mb-20 items-center justify-center lg:flow-hidden'>
       <Image className='lg:scale-[1] scale-[0.90] lg:rounded-[0] rounded-[3]' src="/Container.png" alt="Picture of a house" sizes='fill' width={600} height={600} quality={100}/>
    </div>
    
    
    </div>
   
  )}
export default page 
