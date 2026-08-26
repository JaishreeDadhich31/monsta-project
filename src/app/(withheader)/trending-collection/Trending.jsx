'use client'

import React, { useState } from 'react'
import SlideBar from '../category/[...slug]/SlideBar'
import ProductCart from '../componets/common/ProductCart'
import { products } from '../data/products'
import { filterProductsByCategory } from '../data/productFilters'

const productsPerPage = 6
const trendingProducts = products

export default function Trending() {
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedCategories, setSelectedCategories] = useState([])
  const filteredProducts = filterProductsByCategory(trendingProducts, selectedCategories)
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / productsPerPage))
  const firstProductIndex = (currentPage - 1) * productsPerPage
  const currentProducts = filteredProducts.slice(firstProductIndex, firstProductIndex + productsPerPage)
  const lastProductIndex = firstProductIndex + currentProducts.length

  const changePage = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCategoryChange = (categories) => {
    setSelectedCategories(categories)
    setCurrentPage(1)
  }

  return (
    <>
      <section>
        <div className='border-b border-gray-300 w-[83%] mx-auto pb-8'>
          <h1 className='text-center pt-10 text-4xl text-[#242424] font-bold'>Trending Collection</h1>
          <p className='text-center mt-3 text-sm text-gray-600'>Home <span className='mx-2 text-[#c89a74]'>&gt;</span> Trending Collection</p>
        </div>

        <div className='store-listing-layout w-[83%] mx-auto flex gap-10 pt-10'>
          <aside className='store-listing-sidebar w-[270px] shrink-0'>
            <SlideBar selectedCategories={selectedCategories} onCategoryChange={handleCategoryChange} />
          </aside>

          <div className='flex-1 min-w-0'>
            <div className='store-sort-bar border border-gray-200 px-4 py-3 mb-7 flex justify-end items-center gap-7'>
              <div className='flex items-center gap-3'>
                <label htmlFor='trending-product-sort' className='text-sm text-gray-700'>Sort By :</label>
                <select id='trending-product-sort' className='border border-gray-200 px-4 py-2 text-sm outline-none'>
                  <option>Sort By</option>
                  <option>Latest</option>
                  <option>Price Low to High</option>
                  <option>Price High to Low</option>
                </select>
              </div>
              <p className='text-sm text-gray-700'>Showing {filteredProducts.length === 0 ? 0 : firstProductIndex + 1}-{lastProductIndex} of {filteredProducts.length} results</p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7'>
              {currentProducts.map((product, index) => (
                <ProductCart key={`${product.id || product.category}-${firstProductIndex + index}`} {...product} />
              ))}
            </div>

            <div className='border border-gray-200 mt-8 py-3 flex justify-center items-center gap-1'>
              <button type='button' onClick={() => changePage(currentPage - 1)} disabled={currentPage === 1} className='bg-gray-100 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50 hover:bg-[#c89a74] hover:text-white'>&lt;&lt; Previous</button>
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                <button key={page} type='button' onClick={() => changePage(page)} className={`px-4 py-2 text-sm ${currentPage === page ? 'bg-[#c89a74] text-white' : 'bg-gray-100 hover:bg-[#c89a74] hover:text-white'}`}>{page}</button>
              ))}
              <button type='button' onClick={() => changePage(currentPage + 1)} disabled={currentPage === totalPages} className='bg-gray-100 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50 hover:bg-[#c89a74] hover:text-white'>Next &gt;&gt;</button>
            </div>
          </div>
        </div>
      </section>

      <div className='w-full border-b border-gray-300 mt-8' />
    </>
  )
}
