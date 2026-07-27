'use client'

import { FaGreaterThan } from "react-icons/fa6";
import axios from 'axios';
import React, { useState } from 'react'
import { toast } from 'react-toastify';


export default function Forgotpassword() {

    const [isLoading, setIsLoading] = useState(false);

    const Forgotpassword = (e) => {
         e.preventDefault();
        setIsLoading(true);

        axios.post(`${process.env.NEXT_PUBLIC_API_URL}user/forgot-password`, e.target)
            .then((result) => {
                if (result.data._status == true) {
                    toast.success(result.data._message);
                    e.target.reset();
                }
                else {
                    toast.error(result.data._message);
                }
                setIsLoading(false);

            })
            .catch(() => {
                setIsLoading(false);
                toast.error('Something Went Wrong !!');
            })

    }

    return (
        <>
            <div>
                <div className='text-center mt-10 border-b border-gray-300 w-[84%] mx-auto pb-8'>
                    <p className='text-4xl font-medium text-[#242424]'>
                        Forgot Password
                    </p>

                    <div className='flex justify-center items-center gap-2 pt-3'>
                        <p className='hover:text-[#c09578]'>
                            Home
                        </p>

                        <FaGreaterThan size={10} className='mt-1' />

                        <p className='text-[#c09578]'>
                            Forgot Password
                        </p>
                    </div>
                </div>

                <div className="max-w-md mx-auto mt-16 mb-20">
                    <div className="bg-white shadow-md border border-gray-200 rounded-xl p-8">

                        <h4 className="text-2xl font-semibold text-center mb-6 text-[#242424]">
                            Forgot Password
                        </h4>

                        <form onSubmit={Forgotpassword}>
                            <div className="mb-5">
                                <label className="block mb-2 font-medium text-gray-700">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    className="w-full border border-gray-300 px-4 py-3 rounded-lg outline-none focus:border-[#c09578] focus:ring-1 focus:ring-[#c09578]"
                                />
                            </div>

                            <button className="w-full bg-[#c09578] hover:bg-[#ad8369] text-white py-3 rounded-lg font-medium transition" disabled={isLoading ? 'disabled' : ''}>

                                {
                                    isLoading
                                        ?
                                        'Loading...'
                                        :
                                        'Get Mail'
                                }

                            </button>

                        </form>
                    </div>
                </div>

                <div className=' border-b border-gray-300 pt-5'></div>

            </div>
        </>
    )
}
