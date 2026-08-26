'use client'

import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { FaSearch } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { FaAngleDown } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import { FaBars } from "react-icons/fa6";
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';

export default function Header() {
  const [cartOpen, setCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState([])
  const [wishlistCount, setWishlistCount] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [categories, setCategories] = useState([])
  const [subCategories, setSubCategories] = useState([])
  const [subSubCategories, setSubSubCategories] = useState([])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()

  const islogin = useSelector((data) => {
    return data.login.value;
  })

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || []
    setCartItems(cart)
  }, [cartOpen])

  useEffect(() => {
    const updateWishlistCount = () => {
      const wishlist = JSON.parse(localStorage.getItem('wishlist')) || []
      setWishlistCount(wishlist.length)
    }

    updateWishlistCount()
    window.addEventListener('wishlistUpdated', updateWishlistCount)
    window.addEventListener('storage', updateWishlistCount)

    return () => {
      window.removeEventListener('wishlistUpdated', updateWishlistCount)
      window.removeEventListener('storage', updateWishlistCount)
    }
  }, [])

  useEffect(() => {
    const websiteApiUrl = process.env.NEXT_PUBLIC_API_URL || ''
    const adminApiUrl = websiteApiUrl.replace(
      '/api/website/',
      '/api/admin/'
    )

    if (!adminApiUrl) {
      return
    }

    const fetchCategories = async () => {
      try {
        const responseOptions = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ limit: 100 }),
        }
        const [categoryResponse, subCategoryResponse, subSubCategoryResponse] = await Promise.all([
          fetch(`${adminApiUrl}category/view`, responseOptions),
          fetch(`${adminApiUrl}sub-category/view`, responseOptions),
          fetch(`${adminApiUrl}sub-sub-category/view`, responseOptions),
        ])
        const [categoryResult, subCategoryResult, subSubCategoryResult] = await Promise.all([
          categoryResponse.json(),
          subCategoryResponse.json(),
          subSubCategoryResponse.json(),
        ])
        const activeAndOrdered = (items) => (items || [])
          .filter((item) => item.status === true)
          .sort((firstItem, secondItem) => Number(firstItem.order || 0) - Number(secondItem.order || 0))

        setCategories(activeAndOrdered(categoryResult._data))
        setSubCategories(activeAndOrdered(subCategoryResult._data))
        setSubSubCategories(activeAndOrdered(subSubCategoryResult._data))
      } catch {
        setCategories([])
        setSubCategories([])
        setSubSubCategories([])
      }
    }

    fetchCategories()
  }, [])

  const removeItem = (id) => {
    const newCart = cartItems.filter((item) => item.id !== id)
    setCartItems(newCart)
    localStorage.setItem('cart', JSON.stringify(newCart))
  }

  const subtotal = cartItems.reduce((total, item) => {
    return total + Number(item.newPrice) * Number(item.quantity)
  }, 0)

  const handleSearch = (event) => {
    event.preventDefault()
    const query = searchQuery.trim()
    router.push(query ? `/search?q=${encodeURIComponent(query)}` : '/search')
  }

  return (
    <>
      <header className='w-full bg-white'>
        <div className='w-full border border-gray-300 '>
          <div className='mx-auto flex max-w-7xl flex-col gap-1 px-4 py-2 text-center sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 sm:text-left'>
            <p className='text-[12px] sm:text-[14px]'>
              Contact us 24/7 : +91-98745612330 / furniture@gmail.com
            </p>

            {
              islogin
                ?
                <Link href='/my-dashboard' className='text-[12px] sm:text-[14px] cursor-pointer hover:text-[#C09578]'>
                  My Dashboard
                </Link>
                :
                <Link href='/login-register' className='text-[12px] sm:text-[14px] cursor-pointer hover:text-[#C09578]'>
                  Login / Register
                </Link>
            }
          </div>
        </div>

        <div className='w-full border-b border-gray-300'>
          <div className='mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8'>
          <div>
            <Link href="/">
              <img src="/image/logo.png" alt="Furniture" className='w-[105px] sm:w-[130px]' />
            </Link>
          </div>

          <div className='flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-4'>
            <form onSubmit={handleSearch} className='hidden h-[40px] max-w-[300px] flex-1 items-center border border-gray-300 px-3 md:flex'>
              <input
                placeholder='Search product...'
                type='text'
                className='w-full outline-none'
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              <button type='submit' aria-label='Search products' className='cursor-pointer hover:text-[#C09578]'>
                <FaSearch />
              </button>
            </form>

            <Link href='/wishlist' aria-label='View wishlist' className='relative w-[40px] border border-gray-400 p-2'>
              <FaHeart className='text-[20px] hover:text-[#C09578]' />
              {wishlistCount > 0 && (
                <span className='absolute -top-3 -left-3 bg-[#c09578] text-white w-[22px] h-[22px] rounded-full text-[12px] flex items-center justify-center'>
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setCartOpen(true)}
              className='relative text-center w-[40px] border border-gray-400 p-2'
            >
              <FaCartShopping className='text-[20px] hover:text-[#C09578]' />

              {cartItems.length > 0 && (
                <span className='absolute -top-3 -left-3 bg-[#c09578] text-white w-[22px] h-[22px] rounded-full text-[12px] flex items-center justify-center'>
                  {cartItems.length}
                </span>
              )}
            </button>
            <button
              type='button'
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label='Toggle navigation menu'
              aria-expanded={mobileMenuOpen}
              className='border border-gray-400 p-2 text-[20px] md:hidden'
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
          </div>
        </div>

        <div className='hidden md:block'>
          <nav>
            <ul className='flex gap-8 justify-center pt-5 border-b border-gray-400 pb-5 font-semibold'>

              <Link href="/">
                <li className='text-[#C09578]'>HOME</li>
              </Link>

              {categories.map((category) => {
                const categorySubCategories = subCategories.filter(
                  (subCategory) => subCategory.parent_category_id?._id === category._id
                )

                return (
                  <div key={category._id} className='relative group flex items-center pb-5 -mb-5'>
                    <span className='cursor-default hover:text-[#C09578]'>
                      {category.name.toUpperCase()}
                    </span>
                    {categorySubCategories.length > 0 && <FaAngleDown className='text-[10px] ml-1' />}

                    {categorySubCategories.length > 0 && (
                      <div className='absolute left-0 top-full min-w-[600px] bg-white border-t border-gray-200 shadow-lg py-8 px-7 z-50 opacity-0 pointer-events-none origin-top [transform:perspective(1000px)_rotateX(-90deg)] transition-all duration-500 ease-out group-hover:opacity-100 group-hover:pointer-events-auto group-hover:[transform:perspective(1000px)_rotateX(0deg)]'>
                        <div className='grid grid-cols-3 gap-x-10 gap-y-7'>
                          {categorySubCategories.map((subCategory) => {
                            const children = subSubCategories.filter(
                              (subSubCategory) => subSubCategory.sub_category_id?._id === subCategory._id
                            )

                            return (
                              <div key={subCategory._id}>
                                <span className='font-bold cursor-pointer hover:text-[#C09578] transition-colors duration-300'>
                                  {subCategory.name.toUpperCase()}
                                </span>
                                {children.length > 0 && (
                                  <ul className='mt-4 space-y-2 text-gray-500 text-sm'>
                                    {children.map((subSubCategory) => (
                                      <li key={subSubCategory._id}>
                                        <Link
                                          href={`/categories/${subSubCategory.slug}`}
                                          className='hover:text-[#C09578]'
                                        >
                                          {subSubCategory.name}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}

              <div className="relative group flex items-center pb-5 -mb-5">
                <li className="hover:text-[#C09578] cursor-pointer">PAGES</li>
                <FaAngleDown className="text-[10px] ml-1" />

                <div className="absolute left-0 top-full w-[220px] bg-white border-t border-gray-200 shadow-lg mt-0 py-3 z-50 opacity-0 pointer-events-none origin-top [transform:perspective(1000px)_rotateX(-90deg)] transition-all duration-500 ease-out group-hover:opacity-100 group-hover:pointer-events-auto group-hover:[transform:perspective(1000px)_rotateX(0deg)]">
                  <ul className="text-gray-500 text-sm">

                    <li>
                      <Link
                        href="/about-us"
                        className="block px-5 py-2 hover:text-[#C09578] cursor-pointer transition-colors duration-300"
                      >
                        About Us
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/cart"
                        className="block px-5 py-2 hover:text-[#C09578] cursor-pointer transition-colors duration-300"
                      >
                        Cart
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/"
                        className="block px-5 py-2 hover:text-[#C09578] cursor-pointer transition-colors duration-300"
                      >
                        Checkout
                      </Link>
                    </li>

                    <li>
                      <Link
                        href="/faq"
                        className="block px-5 py-2 hover:text-[#C09578] cursor-pointer transition-colors duration-300"
                      >
                        Frequently Questions
                      </Link>
                    </li>

                  </ul>
                </div>
              </div>

              <Link href="/contactUs">
                <li className='hover:text-[#C09578]'>CONTACT US</li>
              </Link>

              <Link href="/online-store">
                <li className='hover:text-[#C09578]'>ALL PRODUCTS</li>
              </Link>

            </ul>
          </nav>
        </div>

        {mobileMenuOpen && (
          <nav className='border-b border-gray-300 bg-white px-4 py-3 md:hidden'>
            <form onSubmit={handleSearch} className='mb-3 flex h-10 items-center border border-gray-300 px-3'>
              <input
                placeholder='Search product...'
                type='search'
                className='w-full outline-none'
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              <button type='submit' aria-label='Search products' className='p-1'><FaSearch /></button>
            </form>
            <ul className='space-y-1 font-semibold text-sm'>
              <li><Link href='/' onClick={() => setMobileMenuOpen(false)} className='block py-2 text-[#C09578]'>HOME</Link></li>
              {categories.map((category) => (
                <li key={category._id}>
                  <Link href={category.slug ? `/category/${category.slug}` : '/'} onClick={() => setMobileMenuOpen(false)} className='block py-2 hover:text-[#C09578]'>
                    {category.name.toUpperCase()}
                  </Link>
                </li>
              ))}
              <li><Link href='/about-us' onClick={() => setMobileMenuOpen(false)} className='block py-2 hover:text-[#C09578]'>ABOUT US</Link></li>
              <li><Link href='/contactUs' onClick={() => setMobileMenuOpen(false)} className='block py-2 hover:text-[#C09578]'>CONTACT US</Link></li>
              <li><Link href='/online-store' onClick={() => setMobileMenuOpen(false)} className='block py-2 hover:text-[#C09578]'>ALL PRODUCTS</Link></li>
            </ul>
          </nav>
        )}
      </header>

      {cartOpen && (
        <div className="fixed inset-0 z-[9999]">
          <div
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-black/30"
          ></div>

          <div className="absolute right-0 top-0 h-full w-full max-w-[370px] bg-white shadow-xl p-4 sm:p-6 overflow-y-auto">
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
