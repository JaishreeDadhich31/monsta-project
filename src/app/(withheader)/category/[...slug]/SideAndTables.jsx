 import React from 'react'
import SlideBar from './SlideBar'
import ProductCart from '@/app/componets/common/ProductCart'

export default function SideAndTables() {

  const sideTable = [{
    title: 'Side and End Tables',
    category: 'Hrithvik Stool',
    oldPrice: '7,000',
    newPrice: '6,000',
    image: '/image/Hrithvik Stool.jpg'
  }]
  return (
    <>
      <div>

        <div className='border-b border-gray-300 w-[83%] mx-auto pb-8'>
          <h3 className='text-center pt-10 text-4xl text-[#242424] font-bold'>
            Product Listing
          </h3>
        </div>


        {/* MAIN SECTION */}
        <div className='w-[83%] mx-auto flex gap-10 pt-10'>

          {/* left side  */}
          <div className='w-[270px]'>
            <SlideBar />
          </div>
            {/* right side  */}
          <div className="flex-1">

            {/* SORT BOX */}
            <div className="border border-gray-200 px-4 py-3 mb-7 flex justify-end items-center gap-7">

              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-700">
                  Sort By :
                </span>

                <select className="border border-gray-200 px-4 py-2 text-sm outline-none">
                  <option>Sort By</option>
                  <option>Latest</option>
                  <option>Price Low to High</option>
                  <option>Price High to Low</option>
                </select>
              </div>

              <p className="text-sm text-gray-700">
                Showing 1–1 of 1 results
              </p>

            </div>


            {/* PRODUCT CARD */}
            <div>
              {
                sideTable.map((item, index) => {
                  return <ProductCart key={index} {...item} />
                })
              }
            </div>

          </div>

        </div>

      </div>

      <div className='w-full border-b border-gray-300 mt-8'></div>
    </>
  )
}