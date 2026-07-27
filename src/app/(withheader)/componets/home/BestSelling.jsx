import React from 'react'
import ProductCart from '../common/ProductCart'
import { IoEarth } from "react-icons/io5";
import { CiCircleCheck } from "react-icons/ci";
import { IoTimeOutline } from "react-icons/io5";


export default function BestSelling() {

    const bestSelling = [
        {
            title: 'Nest Of Tables',
            category: 'Caroline Study Tables',
            oldPrice: '3,000',
            newPrice: '2,500',
            image: 'image/studytable.jpg'
        },

        {
            title: 'Coffee Tables',
            category: 'Evaan Coffee Tables',
            oldPrice: '2,600',
            newPrice: '2,300',
            image: 'image/Coffee Table.jpg'
        },

        {
            title: 'Shoe Racks',
            category: 'Gloria Shoe Racks',
            oldPrice: '3,400',
            newPrice: '2,900',
            image: 'image/ShoeRacks.jpg'
        },

        {
            title: 'Bookshelves',
            category: 'Erica Bookshelfs',
            oldPrice: '38,000',
            newPrice: '30,000',
            image: 'image/Bookshelfs_brown.jpg'
        },

        {
            title: 'Wooden Sofa Cum Bed',
            category: 'Sapien Sofa Cum Bed',
            oldPrice: '64,000',
            newPrice: '54,000',
            image: 'image/Sofa Cum Bed.jpg'
        },
    ]
    return (
        <>
            <div>
                <div className='pt-9 '>
                    <h3 className='text-[#242424] text-[25px] pl-30 font-semibold'>
                        Bestselling Products
                    </h3>
                </div>

                <div className='w-[1120px] mx-auto flex gap-3 pt-6'>
                    {
                        bestSelling.map((value, index) => {
                            return <ProductCart key={index} {...value} />
                        })
                    }
                </div>

                <div className='border border-solid border-[#ebebeb] mt-8 bg-[#F8F9F9]'>

                    <div className='flex justify-center gap-25 py-25'>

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
