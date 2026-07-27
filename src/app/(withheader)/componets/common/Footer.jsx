import React from 'react'
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <div className='w-full px-20 pt-10 flex gap-13'>
        <div>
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

          <div className='flex gap-5 pt-5'>
            <FaFacebookF className='text-[25px]'/>
            <FaInstagram className='text-[25px]'/>
            <FaTwitter className='text-[25px]'/>
            <FaYoutube className='text-[25px]'/>
            <FaTelegram className='text-[25px]'/>
          </div>

        </div>

        <div>
          <h5 className='text-[20px] font-bold pb-5'>Information</h5>
          <ul className='text-gray-600'>
            <li className='pb-2'>
              <a href='#' >About Us</a>
            </li>
            <li className='pb-2'>
              <a href='#'>Contact Us</a>
            </li>
            <li className='pb-2'>
              <a href='#'>Frequently Questions</a>
            </li>
          </ul>
        </div>

        <div>
          <h5 className='text-[20px] font-bold pb-5'>My Account</h5>
          <ul className='text-gray-600'>
            <li className='pb-2'>
              <a href='#' >My Dashboard</a>
            </li>
            <li className='pb-2'>
              <a href='#'>Wishlist</a>
            </li>
            <li className='pb-2'>
              <a href='#'>Cart</a>
            </li>
            <li className='pb-2'>
              <a href='#'>Checkout</a>
            </li>
          </ul>
        </div>

        <div>
          <h5 className='text-[20px] font-bold pb-5'>
            Top Rated Products
          </h5>
          <div className='flex gap-3 text-gray-600 border-b border-gray-500 pb-4'>
            <div>
              <img src='/image/footerimg.jpg' className='w-[100px]'/>
            </div>
        
            <div>
              <p className='pb-1'>Chest Of Drawers</p>
              <p className='pb-1'>Isaac Chest of Drawer</p>
              <p>Rs 25,000</p>
            </div>
          </div>

         
          <div className='flex gap-3 text-gray-600 pb-4 pt-4'>
            <div>
              <img src='/image/footerimg.jpg' className='w-[100px]'/>
            </div>
        
            <div>
              <p className='pb-1'>L Shape Sofa</p>
              <p className='pb-1'>Harper L Shaped Wooden Sofa with Drawer</p>
              <p>Rs 76,000</p>
            </div>
          </div>
        </div>
      </div>  

        <div className='p-5 border-t border-gray-500 flex justify-center gap-5 text-gray-600 border-b  border-gray-500 mb-5 mt-5'>
          <a href='#'>Home</a>
          <a href='#'>Online Store</a>
          <a href='#'>Privacy Policy</a>
          <a href='#'>Terms Of Use</a>
        </div>
      
        <div className='pt-5 m-auto'>
          <p className='pb-5 text-md'>
            All Rights Reserved By Furniture | © 2026
          </p>
          <div className='pl-10 pb-10'>
            <img src='/image/footer2.png'></img>
          </div>
        </div>
    </>
  )
}
