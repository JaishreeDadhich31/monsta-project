import React from 'react'
import ProductCart from '../common/ProductCart'
import { IoEarth } from "react-icons/io5";
import { CiCircleCheck } from "react-icons/ci";
import { IoTimeOutline } from "react-icons/io5";
import { products } from '../../data/products'


export default function BestSelling() {

    const bestSelling = products.slice(0, 5)
    return (
        <>
            <div>
                <div className='pt-9 '>
                    <h3 className='best-selling-title text-[#242424] text-[25px] pl-30 font-semibold'>
                        Bestselling Products
                    </h3>
                </div>

                <div className='best-selling-products w-[1120px] mx-auto flex gap-3 pt-6'>
                    {
                        bestSelling.map((value, index) => {
                            return <ProductCart key={index} {...value} />
                        })
                    }
                </div>

                <div className='border border-solid border-[#ebebeb] mt-8 bg-[#F8F9F9]'>

                    <div className='service-highlights flex justify-center gap-25 py-25'>

                        {/* First */}
                        <div className='text-center'>
                            <div className='w-[70px] h-[70px] border border-black rounded-full flex items-center justify-center mx-auto mb-5 hover:border-[#c98b6b] hover:text-[#c98b6b]'>
                                <IoEarth size={25} />
                            </div>

                            <p className='text-[20px] font-semibold pb-4'>
                                Free Shipping
                            </p>

                            <p className='text-[19px] text-gray-500'>
                                Free shipping on all order
                            </p>
                        </div>

                        {/* Second */}
                        <div className='text-center'>
                            <div className='w-[70px] h-[70px] border border-black rounded-full flex items-center justify-center mx-auto mb-5 hover:border-[#c98b6b] hover:text-[#c98b6b]'>
                                <CiCircleCheck size={25} />
                            </div>

                            <p className='text-[20px] font-semibold pb-4'>
                                Money Return
                            </p>

                            <p className='text-[19px] text-gray-500'>
                                Back guarantee under 7 days
                            </p>
                        </div>

                        {/* Third */}
                        <div className='text-center'>
                            <div className='w-[70px] h-[70px] border border-black rounded-full flex items-center justify-center mx-auto mb-5 hover:border-[#c98b6b] hover:text-[#c98b6b]'>
                                <IoTimeOutline size={25} />
                            </div>

                            <p className='text-[20px] font-semibold pb-4'>
                                Online Support
                            </p>

                            <p className='text-[19px] text-gray-500'>
                                Support online 24 hours a day
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}
