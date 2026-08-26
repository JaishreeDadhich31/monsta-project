import Link from 'next/link';
import React from 'react'
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";
import { products } from '../../data/products'

export default function Footer() {
  const topRatedProducts = products.filter((product) => (
    product.id === 'isaac-chest-of-drawer' ||
    product.id === 'harper-l-shaped-wooden-sofa-with-drawer'
  ))

  return (
    <>
      <footer className='w-full'>
      <div className='mx-auto grid max-w-7xl grid-cols-1 gap-9 px-4 pt-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8'>
        <div className='max-w-sm'>
          <h5 className='pb-5 font-bold text-[20px]'> Contact Us</h5>
          <ul className='text-gray-600'>
            <li className='pb-2'>
              Address : Claritas est etiam processus dynamicus
            </li>

            <li className='pb-2'>
              <a href='tel:98745612330'> Phone : 98745612330</a>
            </li>

            <li className='pb-2'>
              <a href='mailto:furniture@gmail.com'>Email : furniture@gmail.com</a>
            </li>
          </ul>

          <div className='flex gap-5 pt-5' aria-label='Follow us on social media'>
            <a href='https://www.facebook.com/' target='_blank'  aria-label='Facebook' className='hover:text-[#c89a74] transition-colors duration-300'>
              <FaFacebookF className='text-[25px]' />
            </a>
            <a href='https://www.instagram.com/' target='_blank' aria-label='Instagram' className='hover:text-[#c89a74] transition-colors duration-300'>
              <FaInstagram className='text-[25px]' />
            </a>
            <a href='https://www.youtube.com/' target='_blank'  aria-label='YouTube' className='hover:text-[#c89a74] transition-colors duration-300'>
              <FaYoutube className='text-[25px]' />
            </a>
            <a href='https://telegram.org/' target='_blank' aria-label='Telegram' className='hover:text-[#c89a74] transition-colors duration-300'>
              <FaTelegram className='text-[25px]' />
            </a>
          </div>

        </div>

        <div>
          <h5 className='text-[20px] font-bold pb-5'>Information</h5>
          <ul className='text-gray-600'>
            <li className="pb-2">
              <Link
                href="/about-us"
                className="hover:text-[#c89a74] transition-colors duration-300"
              >
                About Us
              </Link>
            </li>
            <li className='pb-2'>
              <Link
                href="/about-us"
                className="hover:text-[#c89a74] transition-colors duration-300"
              >
                Contact Us
              </Link>
            </li>
            <li className='pb-2'>
              <Link
                href="/about-us"
                className="hover:text-[#c89a74] transition-colors duration-300"
              >
                Frequently Questions
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h5 className='text-[20px] font-bold pb-5'>My Account</h5>
          <ul className='text-gray-600'>
            <Link
              href="/my-dashboard"
              className="hover:text-[#c89a74] transition-colors duration-300"
            >
              <li className='pb-2'>
                My Dashboard
              </li>
            </Link>

            <Link
              href="/wishlist"
              className="hover:text-[#c89a74] transition-colors duration-300"
            >
              <li className='pb-2'>
                Wishlist
              </li>
            </Link>

            <Link
              href="/cart"
              className="hover:text-[#c89a74] transition-colors duration-300"
            >
              <li className='pb-2'>
                Cart
              </li>
            </Link>

            <Link
              href="/checkout"
              className="hover:text-[#c89a74] transition-colors duration-300"
            >
              <li className='pb-2'>
                Checkout
              </li>
            </Link>

          </ul>
        </div>

        <div>
          <h5 className='text-[20px] font-bold pb-5'>
            Top Rated Products
          </h5>
          {topRatedProducts.map((product, index) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className={`flex gap-3 text-gray-600 hover:text-[#c89a74] transition-colors duration-300 ${
                index === 0
                  ? 'border-b border-gray-500 pb-4'
                  : 'pb-4 pt-4'
              }`}
            >
              <img
                src={product.image}
                alt={product.category}
                className='w-[100px] h-[70px] object-cover'
              />

              <div>
                <p className='pb-1'>{product.title}</p>
                <p className='pb-1'>{product.category}</p>
                <p>Rs {product.newPrice}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className='mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 border-y border-gray-500 p-5 text-sm text-gray-600'>
         <Link
              href="/"
              className="hover:text-[#c89a74] transition-colors duration-300"
          >Home
          </Link>
        <Link href="/online-store" className="hover:text-[#c89a74] transition-colors duration-300">Online Store</Link>
        <Link href="/privacy-policy" className="hover:text-[#c89a74] transition-colors duration-300">Privacy Policy</Link>
        <Link href="/termsofuse" className="hover:text-[#c89a74] transition-colors duration-300">Terms Of Use</Link>
      </div>

      <div className='mx-auto max-w-7xl px-4 pt-5 text-center sm:px-6'>
        <p className='pb-5 text-sm sm:text-base'>
          All Rights Reserved By Furniture | © 2026
        </p>
        <div className='pb-10'>
          <img src='/image/footer2.png' alt='Payment methods' className='mx-auto max-w-full' />
        </div>
      </div>
      </footer>
    </>
  )
}
