'use client'

import { login, register } from '@/ReduxToolKit/LoginSlice';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import { FaGreaterThan } from "react-icons/fa6";
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';

export default function Login() {

    const router = useRouter();

    const dispatch = useDispatch();

    const [loginProcessing, setLoginProcessing] = useState(false);

    const [registerProcessing, setRegisterProcessing] = useState(false);

    const loginHandler = (e) => {
        e.preventDefault();
        setLoginProcessing(true);

        axios.post(`${process.env.NEXT_PUBLIC_API_URL}user/login`, e.target)
            .then((result) => {
                if (result.data._status == true) {
                    dispatch(login(result.data._token));
                    toast.success(result.data._message);
                    router.push('/my-dashboard')
                }
                else {
                    toast.error(result.data._message);
                }
                setLoginProcessing(false);

            })
            .catch(() => {
                setLoginProcessing(false);
                toast.error('Something Went Wrong !!');
            })

    }

    const registerHandler = (e) => {
        e.preventDefault();
        setRegisterProcessing(true);

        axios.post(`${process.env.NEXT_PUBLIC_API_URL}user/register`, e.target)
            .then((result) => {
                if (result.data._status == true) {
                    dispatch(register(result.data._token));
                    toast.success(result.data._message);
                    router.push('/my-dashboard')
                }
                else {
                    toast.error(result.data._message);
                }
                setRegisterProcessing(false);

            })
            .catch(() => {
                setRegisterProcessing(false);
                toast.error('Something Went Wrong !!');
            })

    }

    return (
        <>
            <div>
                <div className='text-center mt-10 border-b border-gray-300 w-[84%] mx-auto pb-8'>
                    <p className='text-4xl font-medium text-[#242424]'>
                        My Account
                    </p>
                    <div className='flex justify-center items-center gap-2 pt-3'>
                        <p className='hover:text-[#c09578]'>
                            Home
                        </p>
                        <FaGreaterThan size={10} className='mt-1' />
                        <p className='text-[#c09578]'>
                            My Account
                        </p>
                    </div>
                </div>

                <div className='border-b border-gray-300'>
                    <div className="w-[84%] mx-auto py-12 ">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                            {/* Login */}
                            <div>
                                <h2 className="text-4xl font-serif mb-8">Login</h2>

                                <form onSubmit={loginHandler}>
                                    <div className="border border-gray-300 p-6 rounded">
                                        <div className="mb-6">
                                            <label className="block mb-2 font-medium">
                                                Email <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="email"
                                                name='email'
                                                className="w-full bg-slate-100 border border-gray-200 px-4 py-3 outline-none"
                                                placeholder="Enter the Email"
                                            />
                                        </div>

                                        <div className="mb-6">
                                            <label className="block mb-2 font-medium">
                                                Password <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="password"
                                                name='password'
                                                className="w-full bg-slate-100 border border-gray-200 px-4 py-3 outline-none"
                                                placeholder="Enter the Password"
                                            />
                                        </div>

                                        <div className="flex justify-between items-center">

                                            <Link href="/forgot-password">
                                                <span className="text-[#c89c74] text-sm hover:text-[#c89c74] cursor-pointer">
                                                    Lost your password?
                                                </span>
                                            </Link>

                                            <button
                                                type="submit"
                                                className="bg-[#c89c74] text-white px-8 py-2 rounded-full font-semibold hover:bg-black cursor-pointer"
                                            >
                                                {loginProcessing ? 'Loading...' : 'LOGIN'}
                                            </button>

                                        </div>
                                    </div>
                                </form>

                            </div>

                            {/* Register */}
                            <div>
                                <h2 className="text-4xl font-serif mb-8">Register</h2>

                                <form onSubmit={registerHandler}>

                                    <div className="border border-gray-300 p-6 rounded">

                                        <div className="mb-6">
                                            <label className="block mb-2 font-medium">
                                                Name <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name='name'
                                                className="w-full bg-slate-100 border border-gray-200 px-4 py-3 outline-none"
                                                placeholder="Enter the Email"
                                            />
                                        </div>

                                        <div className="mb-6">
                                            <label className="block mb-2 font-medium">
                                                Email address <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="email"
                                                name='email'
                                                className="w-full bg-slate-100 border border-gray-200 px-4 py-3 outline-none"
                                                placeholder="Enter the Email"
                                            />
                                        </div>

                                        <div className="mb-6">
                                            <label className="block mb-2 font-medium">
                                                Password <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="password"
                                                name='password'
                                                className="w-full bg-slate-100 border border-gray-200 px-4 py-3 outline-none"
                                                placeholder="Enter the Password"
                                            />
                                        </div>

                                        <div className="flex justify-end">
                                            <button className="bg-[#c89c74] text-white px-8 py-2 rounded-full font-semibold hover:bg-black cursor-pointer  disabled={ registerProcessing ? 'disabled' : ''}">
                                                {registerProcessing ? 'Loading...' : 'REGISTER'}
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
