'use client'

import React, { useState } from 'react'
import { useParams } from 'next/navigation'
import SlideBar from './SlideBar'
import ProductCart from '../../componets/common/ProductCart'
import { products } from '../../data/products'
import { filterProductsByCategory, filterProductsBySlug } from '../../data/productFilters'

export default function SideAndTables() {
  const [selectedCategories, setSelectedCategories] = useState([])
  const params = useParams()
  const slug = Array.isArray(params.slug) ? params.slug.at(-1) : params.slug
  const categoryProducts = filterProductsBySlug(products, slug)
  const filteredProducts = filterProductsByCategory(categoryProducts, selectedCategories)

  return (
    <>
      <div>
        <div className='border-b border-gray-300 w-[83%] mx-auto pb-8'>
          <h3 className='text-center pt-10 text-4xl text-[#242424] font-bold'>Product Listing</h3>
        </div>

        <div className='w-[83%] mx-auto flex gap-10 pt-10'>
          <div className='w-[270px]'>
            <SlideBar selectedCategories={selectedCategories} onCategoryChange={setSelectedCategories} />
          </div>

          <div className='flex-1'>
            <div className='border border-gray-200 px-4 py-3 mb-7 flex justify-end items-center gap-7'>
              <div className='flex items-center gap-3'>
                <span className='text-sm text-gray-700'>Sort By :</span>
                <select className='border border-gray-200 px-4 py-2 text-sm outline-none'>
                  <option>Sort By</option>
                  <option>Latest</option>
                  <option>Price Low to High</option>
                  <option>Price High to Low</option>
                </select>
              </div>
              <p className='text-sm text-gray-700'>Showing {filteredProducts.length} results</p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7'>
              {filteredProducts.map((product, index) => (
                <ProductCart key={product.id || product.category || index} {...product} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className='w-full border-b border-gray-300 mt-8' />
    </>
  )
}
