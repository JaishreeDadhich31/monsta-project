'use client'

import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { FaSearch } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { FaAngleDown } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import { useSelector } from 'react-redux';

export default function Header() {
  const [cartOpen, setCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState([])

  const islogin = useSelector((data) => {
    return data.login.value;
  })

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || []
    setCartItems(cart)
  }, [cartOpen])

  const removeItem = (id) => {
    const newCart = cartItems.filter((item) => item.id !== id)
    setCartItems(newCart)
    localStorage.setItem('cart', JSON.stringify(newCart))
  }

  const subtotal = cartItems.reduce((total, item) => {
    return total + Number(item.newPrice) * Number(item.quantity)
  }, 0)

  return (
    <>
      <header className='w-full bg-white'>
        <div className='w-full border border-gray-300 '>
          <div className='flex justify-between p-3 px-30'>
            <p className=' text-[14px]'>
              Contact us 24/7 : +91-98745612330 / furniture@gmail.com
            </p>

            {
              islogin
                ?
                <Link href='/my-dashboard' className=' text-[14px] cursor-pointer hover:text-[#C09578]'>
                  My Dashboard
                </Link>
                :
                <Link href='/login-register' className=' text-[14px] cursor-pointer hover:text-[#C09578]'>
                  Login / Register
                </Link>
            }
          </div>
        </div>

        <div className='w-full border-b border-gray-300 flex justify-between '>
          <div className='p-5 px-30'>
            <img src="/image/logo.png" className='w-[130px]' />
          </div>

          <div className='flex items-center gap-[20px]'>
            <div className='w-[300px] h-[40px] flex items-center border border-gray-300 px-3 mt-3 mx-auto'>
              <input
                placeholder='Search product...'
                type='text'
                className='w-full outline-none'
              />
              <FaSearch className='cursor-pointer hover:text-[#C09578]' />
            </div>

            <div className='ml-auto mt-3 w-[40px] border border-gray-400 p-2'>
              <FaHeart className='text-[20px] hover:text-[#C09578]' />
            </div>

            <button
              onClick={() => setCartOpen(true)}
              className='relative mt-3 text-center mr-20 w-[40px] border border-gray-400 p-2'
            >
              <FaCartShopping className='text-[20px] hover:text-[#C09578]' />

              {cartItems.length > 0 && (
                <span className='absolute -top-3 -left-3 bg-[#c09578] text-white w-[22px] h-[22px] rounded-full text-[12px] flex items-center justify-center'>
                  {cartItems.length}
                </span>
              )}
            </button>
          </div>
        </div>

        <div>
          <nav>
            <ul className='flex gap-8 justify-center pt-5 border-b border-gray-400 pb-5 font-semibold'>

              <Link href="/">
                <li className='text-[#C09578]'>HOME</li>
              </Link>

              <div className="relative group flex items-center">
                <li className="hover:text-[#C09578] group hover cursor-pointer">LIVING</li>
                <FaAngleDown className='text-[10px] ml-1' />

                <div className="absolute left-0 top-full w-[600px] bg-white border-t border-gray-200 shadow-lg mt-5 p-8 z-50 opacity-0 pointer-events-none origin-top [transform:perspective(1000px)_rotateX(-90deg)] transition-all duration-500 ease-out group-hover:opacity-100 group-hover:pointer-events-auto group-hover:[transform:perspective(1000px)_rotateX(0deg)]">
                  <div className="grid grid-cols-3 gap-10">
                    <div>
                      <h5 className="font-bold mb-4">TABLES</h5>
                      <ul className="space-y-2 text-gray-500 text-sm">
                        <li>Side And End Tables</li>
                        <li>Nest Of Tables</li>
                        <li>Coffee Table Sets</li>
                        <li>Coffee Tables</li>
                      </ul>
                    </div>

                    <div>
                      <h5 className="font-bold mb-4">MIRROR</h5>
                      <ul className="space-y-2 text-gray-500 text-sm">
                        <li>Wooden Mirrors</li>
                      </ul>
                    </div>

                    <div>
                      <h5 className="font-bold mb-4">LIVING STORAGE</h5>
                      <ul className="space-y-2 text-gray-500 text-sm">
                        <li>Prayer Units</li>
                        <li>Display Unit</li>
                        <li>Shoe Racks</li>
                        <li>Bookshelves</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative group flex items-center">
                <li className="hover:text-[#C09578] cursor-pointer">SOFA</li>
                <FaAngleDown className='text-[10px] ml-1' />

                <div className="absolute left-0 top-full w-[600px] bg-white border-t border-gray-200 shadow-lg mt-5 p-8 z-50 opacity-0 pointer-events-none origin-top [transform:perspective(1000px)_rotateX(-90deg)] transition-all duration-500 ease-out group-hover:opacity-100 group-hover:pointer-events-auto group-hover:[transform:perspective(1000px)_rotateX(0deg)]">
                  <div className="grid grid-cols-3 gap-10">
                    <div>
                      <h5 className="font-bold mb-4">SOFA CUM BED</h5>
                      <ul className="space-y-2 text-gray-500 text-sm">
                        <li>Wooden Sofa Cum Bed</li>
                      </ul>
                    </div>

                    <div>
                      <h5 className="font-bold mb-4">SOFA SETS</h5>
                      <ul className="space-y-2 text-gray-500 text-sm">
                        <li>Sofa Cover</li>
                        <li>L Shape Sofa</li>
                        <li>1 Seater Sofa</li>
                        <li>2 Seater Sofa</li>
                        <li>3 Seater Sofa</li>
                        <li>Wooden Sofa Sets</li>
                        <li>Normal</li>
                      </ul>
                    </div>

                    <div>
                      <h5 className="font-bold mb-4">SWING JHULA</h5>
                      <ul className="space-y-2 text-gray-500 text-sm">
                        <li>Wooden Jhoola</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative group flex items-center">
                <li className="hover:text-[#C09578] cursor-pointer">PAGES</li>
                <FaAngleDown className='text-[10px] ml-1' />

                <div className="absolute left-0 top-full w-[220px] bg-white border-t border-gray-200 shadow-lg mt-5 p-5 z-50 opacity-0 pointer-events-none origin-top [transform:perspective(1000px)_rotateX(-90deg)] transition-all duration-500 ease-out group-hover:opacity-100 group-hover:pointer-events-auto group-hover:[transform:perspective(1000px)_rotateX(0deg)]">
                  <ul className="space-y-2 text-gray-500 text-sm">
                    <li>About Us</li>
                    <li>
                      <Link href="/cart">Cart</Link>
                    </li>
                    <li>Checkout</li>
                    <li>Frequently Questions</li>
                  </ul>
                </div>
              </div>

              <Link href="/contactUs">
                <li className='hover:text-[#C09578]'>CONTACT US</li>
              </Link>

            </ul>
          </nav>
        </div>
      </header>

      {cartOpen && (
        <div className="fixed inset-0 z-[9999]">
          <div
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-black/30"
          ></div>

          <div className="absolute right-0 top-0 w-[370px] h-full bg-white shadow-xl p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-[22px] font-serif">Cart</h2>

              <button onClick={() => setCartOpen(false)}>
                <FaTimes />
              </button>
            </div>

            {cartItems.length === 0 ? (
              <p className="text-center py-10">Your cart is empty!</p>
            ) : (
              <>
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 border-b pb-5 mb-5 relative"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-[95px] h-[70px] object-cover"
                    />

                    <div className="pr-5">
                      <h3 className="font-serif text-[15px]">
                        {item.title}
                      </h3>

                      <p className="text-[14px]">
                        Qty: {item.quantity}
                      </p>

                      <p className="text-[#c09578] font-bold">
                        Rs. {Number(item.newPrice).toLocaleString()}
                      </p>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="absolute right-0 top-0 text-[20px]"
                    >
                      ×
                    </button>
                  </div>
                ))}

                <div className="flex justify-between font-semibold mb-6">
                  <span>Subtotal:</span>
                  <span>Rs. {subtotal.toLocaleString()}</span>
                </div>

                <div className="bg-[#1f1f1f] p-5">
                  <Link
                    href="/cart"
                    onClick={() => setCartOpen(false)}
                    className="block text-center bg-[#2c2c2c] text-white py-4 mb-4 font-bold"
                  >
                    VIEW CART
                  </Link>

                  <Link
                    href="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="block text-center bg-[#c09578] text-white py-4 font-bold"
                  >
                    CHECKOUT
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}