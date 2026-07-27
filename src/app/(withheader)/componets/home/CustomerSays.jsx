import React from 'react'
import { FaStar } from "react-icons/fa";

export default function CustomerSays() {
  return (
    <>
      <div>
        <div>
          <div className='text-center pt-10'>
            <h3 className='text-[26px] text-[#242424] font-semibold pb-8'>What Our Custumers Say ?</h3>
            <p className='max-w-[790px] m-auto text-gray-700 leading-7'>These guys have been absolutely outstanding. Perfect Themes and the best of all that you have many options to choose! Best Support team ever! Very fast responding! Thank you very much! I highly recommend this theme and these people!</p>
          </div>

          <div className='text-center pt-10'>
            <div>
              <img src='/image/women1.jpg' className='m-auto' />
            </div>
            <div>
              <p className='py-4'>KATHY YOUNG</p>
              <p className='text-gray-700'>CEO of SunPark</p>
              <div className='flex justify-center pt-4'>

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

              </div>
            </div>
          </div>

          <div className='bg-[#ebebeb] mt-15'>
            <div className=''>
              <h3 className='pt-15 text-center text-[#242424] text-[25px] font-semibold'>Our Newsletter</h3>

              <p className='pt-3 text-center text-[#5a5a5a] text-[15px]'>Get E-mail updates about our latest shop and special offers</p>

              <div className='px-80 py-10'>
                <input
                  type='email'
                  placeholder='Email address...'
                  className='w-[450px] h-[48px] bg-white border border-[#dcdcdc] px-5 outline-none text-[15px] rounded-sm'
                />

                <button className='w-[200px] h-[48px] bg-[#c89a74] text-white text-[18px] font-semibold cursor-pointer hover:bg-black rounded-sm'> Subscribe</button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  )
}
