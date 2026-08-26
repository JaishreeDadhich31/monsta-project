'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { toast } from 'react-toastify'

export default function ProductCart({ id, image, category, title, oldPrice, newPrice }) {
  const [isWishlisted, setIsWishlisted] = useState(false)

  const makeNumber = (value) => Number(String(value || 0).replace(/,/g, ''))
  const finalOldPrice = makeNumber(oldPrice)
  const finalNewPrice = makeNumber(newPrice)
  const productId = id || category

  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || []
    setIsWishlisted(wishlist.some((item) => item.id === productId))
  }, [productId])

  const toggleWishlist = () => {
    const product = { id: productId, image, category, title, oldPrice: finalOldPrice, newPrice: finalNewPrice }
    const currentWishlist = JSON.parse(localStorage.getItem('wishlist')) || []
    const alreadySaved = currentWishlist.some((item) => item.id === product.id)
    const updatedWishlist = alreadySaved
      ? currentWishlist.filter((item) => item.id !== product.id)
      : [...currentWishlist, product]

    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist))
    setIsWishlisted(!alreadySaved)
    window.dispatchEvent(new Event('wishlistUpdated'))
    toast.success(alreadySaved ? 'Product removed from wishlist' : 'Product added to wishlist')
  }

  const addToCart = () => {
    const product = { id: productId, image, category, title, oldPrice: finalOldPrice, newPrice: finalNewPrice, quantity: 1 }
    const oldCart = JSON.parse(localStorage.getItem('cart')) || []
    const exist = oldCart.find((item) => item.id === product.id)
    const newCart = exist
      ? oldCart.map((item) => item.id === product.id ? { ...item, quantity: Number(item.quantity) + 1 } : item)
      : [...oldCart, product]

    localStorage.setItem('cart', JSON.stringify(newCart))
    toast.success('Product added to cart')
  }

  return (
    <div className="product-card w-[260px] bg-white shadow-lg">
      <Link href={`/product/${productId}`}>
        <img src={image} alt={category} className="product-card-image w-full h-[180px] object-cover" />
      </Link>

      <div className="text-center py-5 px-5">
        <p className="text-[15px] text-gray-700 mb-4">{category}</p>
        <Link href={`/product/${productId}`} className="block text-[18px] font-serif font-bold mb-5 cursor-pointer hover:text-[#c98b6b]">{title}</Link>
        <div className="border-b border-gray-200 mb-5" />

        <div className="mb-5">
          <span className="text-gray-700 line-through mr-2 text-[18px]">Rs. {finalOldPrice.toLocaleString()}</span>
          <span className="text-[#c98b6b] font-bold text-[20px]">Rs. {finalNewPrice.toLocaleString()}</span>
        </div>

        <div className="flex justify-center gap-1">
          <button
            onClick={toggleWishlist}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`w-[42px] h-[42px] text-[20px] flex items-center justify-center ${isWishlisted ? 'bg-[#c98b6b] text-white' : 'bg-gray-100 hover:bg-[#c98b6b] hover:text-white'}`}
          >
            {isWishlisted ? <FaHeart /> : <FaRegHeart />}
          </button>

          <button onClick={addToCart} className="h-[42px] px-5 bg-gray-100 text-[14px] hover:bg-[#c98b6b] hover:text-white">
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  )
}
