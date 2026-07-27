import React from 'react'
import { FaGreaterThan } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";


export default function AboutUs() {
    return (
        <>
            <div>
                <div className='text-center mt-10 border-b border-gray-300 w-[84%] mx-auto pb-8'>
                    <p className='text-4xl font-medium text-[#242424]'>
                        About Us
                    </p>
                    <div className='flex justify-center items-center gap-2 pt-3'>
                        <p className='hover:text-[#c09578]'>
                            Home
                        </p>
                        <FaGreaterThan size={10} className='mt-1' />
                        <p className='text-[#c09578]'>
                            About Us
                        </p>
                    </div>
                </div>

                <div className='mt-10 flex justify-center'>
                    <img src='/image/img1.jpg' className='w-[84%]'></img>
                </div>

                <div className='mt-4  text-center'>
                    <p className='text-center text-2xl font-bold '>Welcome To Monsta!</p>
                    <p className='w-[85%] mx-auto pt-5 text-[17px] leading-[30px]'>Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan  <br />dignissim qui blandit praesent luptatum zzril delenit augue duis dolore te feugait nulla facilisi. Nam liber tempor cum soluta nobis eleifend  imperdiet<br />doming id quod mazim placerat facer possim assum. Typi non  habent claritatem insitam, est usus legentis in iis qui facit eorum claritatem.</p>
                    <p className='text-center mt-3 text-[#c09578]'>“There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.”</p>
                </div>

                <div className="mt-12 px-4">
                    <p className="text-center text-2xl font-semibold">
                        Why Choose Us?
                    </p>

                    <div className="flex gap-6 mt-12 pl-10">

                        <div className="flex-1 text-center">
                            <img
                                src="/image/house.jpg"
                                className="mx-auto mb-5 w-22"
                            />

                            <p className="text-sm font-semibold mb-3">
                                100% Money Back Guarantee
                            </p>

                            <p className="">
                                Erat metus sodales eget dolor consectetuer,
                                porta ut purus at et alias, nulla ornare velit
                                amet enim
                            </p>
                        </div>

                        <div className="flex-1 text-center">
                            <img
                                src="/image/person.jpg"
                                className="mx-auto mb-5 w-22"
                            />

                            <p className="text-sm font-semibold mb-3">
                                Online Support 24/7
                            </p>

                            <p className="">
                                Erat metus sodales eget dolor consectetuer,
                                porta ut purus at et alias, nulla ornare velit
                                amet enim
                            </p>
                        </div>

                        <div className="flex-1 text-center">
                            <img
                                src="/image/women.jpg"
                                className="mx-auto mb-5 w-80 h-100"
                            />

                            <p className="text-sm font-semibold mb-3">
                                Creative-Design
                            </p>

                            <p className="">
                                Erat metus sodales eget dolor consectetuer, porta ut purus at et alias, nulla ornare velit amet enim God has created everything like air,water,tree and metal
                            </p>
                        </div>

                    </div>
                </div>

                <div className='flex gap-5 mt-15'>
                    <div className='pl-20'>
                        <img src='/image/women3.jpg'></img>
                        <p className='pt-5 text-center font-medium text-sm'>What Do We Do?</p>
                        <p className='text-center pt-2 text-[14px]'>Mirum est notare quam littera gothica, quam nunc<br /> putamus parum claram, anteposuerit litterarum <br /> formas humanitatis per seacula quarta decima et <br /> quinta decima.</p>
                    </div>

                    <div>
                        <img src='/image/makeup.jpg'></img>
                        <p className='pt-5 text-center font-medium'>Our Mission</p>
                        <p className='text-center pt-2 text-[14px]'>Mirum est notare quam littera gothica, quam nunc<br /> putamus parum claram, anteposuerit litterarum <br /> formas humanitatis per seacula quarta decima et <br /> quinta decima.</p>
                    </div>

                    <div>
                        <img src='/image/history.jpg'></img>
                        <p className='pt-5 text-center font-medium'>History Of Us</p>
                        <p className='text-center pt-2 text-[14px]'>Mirum est notare quam littera gothica, quam nunc<br /> putamus parum claram, anteposuerit litterarum <br /> formas humanitatis per seacula quarta decima et <br /> quinta decima.</p>
                    </div>
                </div>

                <div className='pt-5 border-b border-gray-300 pb-9'>
                    <div className='text-center pt-10'>
                        <h3 className='text-[26px] text-[#242424] font-semibold pb-8'>What Our Custumers Say ?</h3>
                        <p className='max-w-[790px] m-auto text-gray-700 leading-7'>These guys have been absolutely outstanding. Perfect Themes and the best of all that you have many options to choose! Best Support team ever! Very fast responding! Thank you very much! I highly recommend this theme and these people!</p>
                    </div>

                    <div className='text-center pt-10'>
                        <div>
                            <img src='/image/women1.jpg' className='m-auto' />
                        </div>
                        <div>
                            <p className='py-4'>KATHY YOUNG</p>
                            <p className='text-gray-700'>CEO of SunPark</p>
                            <div className='flex justify-center pt-4'>

                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
