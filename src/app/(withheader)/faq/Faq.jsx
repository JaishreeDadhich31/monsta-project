import React from 'react'
import { FaGreaterThan } from "react-icons/fa6";
import Accordican from './Accordican';


export default function Faq() {
    return (
        <>
            <div>
                <div className='text-center mt-10 border-b border-gray-300 w-[84%] mx-auto pb-8'>
                            <p className='text-4xl font-medium text-[#242424]'>
                                Frequently Questions
                            </p>
                            <div className='flex justify-center items-center gap-2 pt-3'>
                                <p className='hover:text-[#c09578]'>
                                    Home
                                </p>
                                <FaGreaterThan size={10} className='mt-1' />
                                <p className='text-[#c09578]'>
                                    Frequently Questions
                                </p>
                            </div>
                </div>

                <div>
                    <Accordican/>
                </div>
            </div>
        </>
    )
}
