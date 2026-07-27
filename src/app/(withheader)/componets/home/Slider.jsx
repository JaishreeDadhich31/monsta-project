import React from 'react'

export default function Slider() {
  return (
    <>
      <div>
        {/* banner section */}
        <div className='w-full flex'>
            <img src='image/slider1.jpg'></img>
        </div>
        {/* banner section end */}

        {/* chair section start */}

        <div className='flex justify-center gap-5 py-10 border-b-2 border-[#ebebeb]'>
          <div className='w-[350px] relative overflow-hidden '>
              <img src='image/chair1.webp' className = 'transition-transform duration-500 hover:scale-110 ease-in-out'/>
              <div className=' absolute top-[25px] left-[25px]'>
                <p className='text-[15px]'>Design Creative</p>
                <h2 className='text-[22px] font-semibold'>Chair Collection</h2>
              </div>
          </div>

          <div className='w-[350px] relative overflow-hidden'>
              <img src='image/chair2.webp' className = 'transition-transform duration-500 hover:scale-110 ease-in-out'/>
              <div className=' absolute top-[25px] left-[25px]'>
                <p className='text-[15px]'>Bestselling Products</p>
                <h2 className='text-[22px] font-semibold'>Chair Collection</h2>
              </div>
          </div>

          <div className='w-[350px] relative overflow-hidden'>
              <img src='image/chair3.webp' className = 'transition-transform duration-500 hover:scale-110 ease-in-out'/>
              <div className=' absolute top-[25px] left-[25px]'>
                <p className='text-[15px]'>Onsale Products</p>
                <h2 className='text-[22px] font-semibold'>Chair Collection</h2>
              </div>
          </div>

          <div className='border-b border-gray-600'>

          </div>
        </div>

        {/* chair section end */}
      </div>
    </>
  )
}
