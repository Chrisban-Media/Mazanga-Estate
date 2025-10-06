import Link from 'next/link'
import React from 'react'
import Image from 'next/image'

const page = () => {
  return (
    <div className='w-full h-screen flex flex-col items-center justify-center text-white gap-y-50 p-4'>
      {/* hero Image */}
      <div>
        <Image className='lg:scale-500 scale-650 -mt-20 rounded-[2px]' src="/Container.png" alt="Picture of the author" width={50} height={50} /> 
        </div>

        {/* hero text */}
        <div className='flex flex-col gap-5'>
   <h1 className='text-3xl font-semibold'>Discover Your Dream Property with Mazanga</h1>
   <p className='text-[#989898]'>Your journey to finding the perfect property begins here. Explore our listings to find the home that matches your dreams.</p></div>
    </div>
  )
}

export default page
