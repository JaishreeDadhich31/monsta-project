'use client'

import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import ProductCart from '../common/ProductCart'
import { getBackendImageUrl, getBackendOrigin, normalizeBackendImageUrl } from '@/utils/backendImageUrl'


export default function FeatureProduct() {

    const [activeTab, setActiveTab] = useState("featured");
    const [products, setProducts] = useState([])
    const [imagePath, setImagePath] = useState('')
    const [loading, setLoading] = useState(true)

    /* Previous static tab filters.
    const featuredProducts = products.filter((item) => item.tab === "featured");
    const newArrivalProducts = products.filter((item) => item.tab === "new");
    const saleProducts = products.filter((item) => item.tab === "sale");
    */

    useEffect(() => {
        const websiteApiUrl = process.env.NEXT_PUBLIC_API_URL || ''
        const adminApiUrl = websiteApiUrl.replace('/api/website/', '/api/admin/')

        if (!adminApiUrl) {
            setLoading(false)
            return
        }

        const fetchProducts = async () => {
            try {
                const response = await fetch(`${adminApiUrl}product/view`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ limit: 100 }),
                })
                const result = await response.json()
                setProducts((result._data || []).filter((product) => product.status))
                setImagePath(normalizeBackendImageUrl(result._image_path || `${getBackendOrigin()}/uploads/products`))
            } catch {
                setProducts([])
                setImagePath('')
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    const toCardProduct = (product) => ({
        id: product._id,
        image: product.image
            ? getBackendImageUrl(product.image, imagePath || `${getBackendOrigin()}/uploads/products`)
            : '/image/logo.png',
        category: product.sub_sub_category_id?.name || product.sub_category_id?.name || product.parent_category_id?.name || '',
        title: product.name,
        oldPrice: product.actual_price,
        newPrice: product.sale_price,
    })

    const featuredProducts = products.filter((product) => Number(product.is_trending) === 1)
    const newArrivalProducts = products.filter((product) => Number(product.product_type) === 2)
    const saleProducts = products.filter((product) => Number(product.product_type) === 3)

    let currentProducts = featuredProducts;

    if (activeTab === "new") {
        currentProducts = newArrivalProducts;
    }

    if (activeTab === "sale") {
        currentProducts = saleProducts;
    }

    return (
        <>
            <div className='w-full '>
                <div className="mt-8 mb-8 flex justify-center">
                    <div className="feature-tabs flex items-center gap-3 bg-[#faf7f5] p-2 rounded-full border border-[#e7d6ce] shadow-sm">
 
                        <button
                            onClick={() => setActiveTab("featured")}
                            className={`px-7 py-2 rounded-full text-[15px] font-medium transition-all duration-300 ${activeTab === "featured"
                                    ? "bg-[#b8846b] text-white shadow-md"
                                    : "text-[#555] hover:bg-[#f3e6df] hover:text-[#b8846b]"
                                }`}
                        >
                            Featured
                        </button>

                        <button
                            onClick={() => setActiveTab("new")}
                            className={`px-7 py-2 rounded-full text-[15px] font-medium transition-all duration-300 ${activeTab === "new"
                                    ? "bg-[#b8846b] text-white shadow-md"
                                    : "text-[#555] hover:bg-[#f3e6df] hover:text-[#b8846b]"
                                }`}
                        >
                            New Arrivals
                        </button>

                        <button
                            onClick={() => setActiveTab("sale")}
                            className={`px-7 py-2 rounded-full text-[15px] font-medium transition-all duration-300 ${activeTab === "sale"
                                    ? "bg-[#b8846b] text-white shadow-md"
                                    : "text-[#555] hover:bg-[#f3e6df] hover:text-[#b8846b]"
                                }`}
                        >
                            On Sale
                        </button>

                    </div>
                </div>

                <div className='feature-products-grid max-w-[1120px] mx-auto grid grid-cols-4 gap-6 '>
                    {loading ? (
                        <p className='col-span-4 py-12 text-center text-gray-600'>Loading products...</p>
                    ) : currentProducts.length === 0 ? (
                        <p className='col-span-4 py-12 text-center text-gray-600'>No products are available in this section yet.</p>
                    ) : (
                        currentProducts.map((product) => (
                            <ProductCart key={product._id} {...toCardProduct(product)} />
                        ))
                    )}
                </div>

                {/* trending collection section start */}
                <div>
                    <div className='trending-banner w-full pt-7 relative overflow-hidden'>
                        <img src='image/collection.jpg' className='trending-banner-image w-full h-[510px] object-cover'></img>

                        <div className='trending-banner-content absolute top-[120px] left-[150px] mb-4 font-bold transition-transform duration-400 hover:scale-110 ease-in-out'>
                            <h2 className='text-5xl text-[#242424]'>New Trending Collection</h2>

                            <h2 className='text-[16px] pt-5 text-[#5a5a5a]'>We Believe That Good Design is Always in Season</h2>

                            <div>
                                <Link
                                    href="/trending-collection"
                                >
                                    <button className='border border-[#c98b6b] mt-10 px-10 py-4 text-[#c98b6b] font-semibold hover:bg-[#c98b6b] hover:text-white'>Shopping Now</button>
                                </Link>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
