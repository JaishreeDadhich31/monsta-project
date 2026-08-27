'use client'

import React, { useEffect, useState } from 'react'
import SlideBar from '../category/[...slug]/SlideBar'
import ProductCart from '../componets/common/ProductCart'
import { products } from '../data/products'
import { filterProducts } from '../data/productFilters'
import { getBackendImageUrl, getBackendOrigin, normalizeBackendImageUrl } from '@/utils/backendImageUrl'

export default function OnlineStore() {
  const productsPerPage = 9
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedMaterials, setSelectedMaterials] = useState([])
  const [selectedColors, setSelectedColors] = useState([])
  const [availableColors, setAvailableColors] = useState([])
  const [priceLimit, setPriceLimit] = useState(200000)
  const [catalogProducts, setCatalogProducts] = useState(products)
  const [currentPage, setCurrentPage] = useState(1)
  const storeProducts = filterProducts(catalogProducts, selectedCategories, selectedMaterials, selectedColors, priceLimit)
  const totalPages = Math.ceil(storeProducts.length / productsPerPage)
  const currentProducts = storeProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  )

  const handleCategoryChange = (categories) => {
    setSelectedCategories(categories)
    setCurrentPage(1)
  }

  const handleMaterialChange = (materials) => {
    setSelectedMaterials(materials)
    setCurrentPage(1)
  }

  const handleColorChange = (colors) => {
    setSelectedColors(colors)
    setCurrentPage(1)
  }

  const applyPriceFilter = () => {
    setCurrentPage(1)
  }

  const handlePriceChange = (price) => {
    setPriceLimit(price)
    setCurrentPage(1)
  }

  useEffect(() => {
    const websiteApiUrl = process.env.NEXT_PUBLIC_API_URL || ''
    const adminApiUrl = websiteApiUrl.replace('/api/website/', '/api/admin/')

    if (!adminApiUrl) return

    const loadProducts = async () => {
      try {
        const [productResponse, colorResponse] = await Promise.all([
          fetch(`${adminApiUrl}product/view`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ limit: 100 }),
          }),
          fetch(`${adminApiUrl}color/view`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ limit: 100 }),
          }),
        ])
        const [productResult, colorResult] = await Promise.all([productResponse.json(), colorResponse.json()])
        const colorLookup = (colorResult._data || []).reduce((lookup, color) => {
          lookup[color._id] = color.name || ''
          return lookup
        }, {})
        const hiddenFilterColors = new Set(['sky blue', 'purple', 'green', 'pink', 'yellow'])
        setAvailableColors((colorResult._data || [])
          .filter((color) => color.status && !hiddenFilterColors.has(String(color.name).trim().toLowerCase()))
          .map((color) => color.name)
          .filter(Boolean))
        const imageBaseUrl = normalizeBackendImageUrl(productResult._image_path || `${getBackendOrigin()}/uploads/products`)
        const remoteProducts = (productResult._data || [])
          .filter((product) => product.status)
          .map((product) => {
            const category = product.sub_sub_category_id || product.sub_category_id || product.parent_category_id

            return {
              id: product._id,
              image: product.image ? getBackendImageUrl(product.image, imageBaseUrl) : '/image/logo.png',
              title: category?.name || '',
              category: product.name,
              filterCategories: [
                product.name,
                product.parent_category_id?.name,
                product.sub_category_id?.name,
                product.sub_sub_category_id?.name,
              ].filter(Boolean),
              oldPrice: product.actual_price,
              newPrice: product.sale_price,
              material: product.material_id?.name || product.material || '',
              color: product.color_id?.name || product.color || colorLookup[product.color_id] || '',
            }
          })

        if (remoteProducts.length > 0) setCatalogProducts(remoteProducts)
      } catch {
        // Keep the existing product cards visible when the catalog API is unavailable.
      }
    }

    loadProducts()
  }, [])

  return (
    <>
      <section>
        <div className='border-b border-gray-300 w-[83%] mx-auto pb-8'>
          <h1 className='text-center pt-10 text-4xl text-[#242424] font-bold'>All Products</h1>
          <p className='text-center mt-3 text-sm text-gray-600'>Home <span className='mx-2 text-[#c89a74]'>&gt;</span> All Products</p>
        </div>

        <div className='w-[83%] mx-auto flex gap-10 pt-10'>
          <aside className='w-[270px] shrink-0'>
            <SlideBar
              selectedCategories={selectedCategories}
              selectedMaterials={selectedMaterials}
              selectedColors={selectedColors}
              colorOptions={availableColors.length > 0 ? availableColors : undefined}
              onCategoryChange={handleCategoryChange}
              onMaterialChange={handleMaterialChange}
              onColorChange={handleColorChange}
              priceLimit={priceLimit}
              onPriceChange={handlePriceChange}
              onPriceFilter={applyPriceFilter}
            />
          </aside>

          <div className='flex-1 min-w-0'>
            <div className='border border-gray-200 px-4 py-3 mb-7 flex justify-end items-center gap-7'>
              <div className='flex items-center gap-3'>
                <label htmlFor='product-sort' className='text-sm text-gray-700'>Sort By :</label>
                <select id='product-sort' className='border border-gray-200 px-4 py-2 text-sm outline-none'>
                  <option>Sort By</option>
                  <option>Latest</option>
                  <option>Price Low to High</option>
                  <option>Price High to Low</option>
                </select>
              </div>
              <p className='text-sm text-gray-700'>Showing {storeProducts.length} results</p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7'>
              {currentProducts.map((product) => <ProductCart key={product.id || product.category} {...product} />)}
            </div>

            {totalPages > 1 && (
              <nav className='mt-10 flex justify-center items-center gap-2' aria-label='Product pagination'>
                <button
                  type='button'
                  onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
                  disabled={currentPage === 1}
                  className='border border-gray-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50 hover:border-[#c89a74] hover:text-[#c89a74]'
                >
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                  <button
                    key={page}
                    type='button'
                    onClick={() => setCurrentPage(page)}
                    aria-current={currentPage === page ? 'page' : undefined}
                    className={`border px-4 py-2 text-sm ${
                      currentPage === page
                        ? 'border-[#c89a74] bg-[#c89a74] text-white'
                        : 'border-gray-300 hover:border-[#c89a74] hover:text-[#c89a74]'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  type='button'
                  onClick={() => setCurrentPage((page) => Math.min(page + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className='border border-gray-300 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50 hover:border-[#c89a74] hover:text-[#c89a74]'
                >
                  Next
                </button>
              </nav>
            )}
          </div>
        </div>
      </section>

      <div className='w-full border-b border-gray-300 mt-8' />
    </>
  )
}
