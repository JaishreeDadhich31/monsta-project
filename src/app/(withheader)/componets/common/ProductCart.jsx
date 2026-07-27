'use client'

import React from 'react'
import { toast } from 'react-toastify'

export default function ProductCart({
  id,
  image,
  category,
  title,
  oldPrice,
  newPrice
}) {
  const makeNumber = (value) => {
    return Number(String(value || 0).replace(/,/g, ''))
  }

  const finalOldPrice = makeNumber(oldPrice)
  const finalNewPrice = makeNumber(newPrice)

  const addToCart = () => {
    const product = {
      id: id || category,
      image,
      category,
      title,
      oldPrice: finalOldPrice,
      newPrice: finalNewPrice,
      quantity: 1
    }

    const oldCart = JSON.parse(localStorage.getItem('cart')) || []
    const exist = oldCart.find((item) => item.id === product.id)

    let newCart

    if (exist) {
      newCart = oldCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: Number(item.quantity) + 1 }
          : item
      )
    } else {
      newCart = [...oldCart, product]
    }

    localStorage.setItem('cart', JSON.stringify(newCart))
    toast.success('Product added to cart')
  }

  return (
    <div className="w-[260px] bg-white shadow-lg">
      <img src={image} alt={category} className="w-full h-[180px] object-cover" />

      <div className="text-center py-5 px-5">
        <p className="text-[15px] text-gray-700 mb-4">
          {category}
        </p>

        <h3 className="text-[18px] font-serif font-bold mb-5 cursor-pointer">
          {title}
        </h3>

        <div className="border-b border-gray-200 mb-5"></div>

        <div className="mb-5">
          <span className="text-gray-700 line-through mr-2 text-[18px]">
            Rs. {finalOldPrice.toLocaleString()}
          </span>

          <span className="text-[#c98b6b] font-bold text-[20px]">
            Rs. {finalNewPrice.toLocaleString()}
          </span>
        </div>

        <div className="flex justify-center gap-1">
          <button className="w-[42px] h-[42px] bg-gray-100 text-[24px] flex items-center justify-center hover:bg-[#c98b6b] hover:text-white">
            ♡
          </button>

          <button
            onClick={addToCart}
            className="h-[42px] px-5 bg-gray-100 text-[14px] hover:bg-[#c98b6b] hover:text-white"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  )
}