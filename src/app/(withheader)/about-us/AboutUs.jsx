'use client'

import React, { useEffect, useState } from 'react'
import { FaGreaterThan } from "react-icons/fa6";
import CustomerSays from '../componets/home/CustomerSays';
import { getBackendImageUrl, getBackendOrigin, normalizeBackendImageUrl } from '@/utils/backendImageUrl';


export default function AboutUs() {
    const [whyChooseUs, setWhyChooseUs] = useState([]);
    const [imagePath, setImagePath] = useState('');

    useEffect(() => {
        const websiteApiUrl = process.env.NEXT_PUBLIC_API_URL || '';
        const adminApiUrl = websiteApiUrl.replace('/api/website/', '/api/admin/');

        if (!adminApiUrl) return;

        fetch(`${adminApiUrl}whychooseus/view`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ limit: 100 }),
        })
            .then((response) => response.json())
            .then((result) => {
                setWhyChooseUs(
                    (result._data || [])
                        .filter((item) => item.status)
                        .sort((a, b) => Number(a.order) - Number(b.order))
                );
                setImagePath(normalizeBackendImageUrl(result._image_path || `${getBackendOrigin()}/uploads/whychooseus`));
            })
            .catch(() => {
                setWhyChooseUs([]);
                setImagePath('');
            });
    }, []);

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

                <div className='about-hero mt-10 flex justify-center'>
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

                    <div className="about-features flex gap-6 mt-12 px-10">
                        {whyChooseUs.map((item) => (
                            <div key={item._id} className="flex-1 text-center">
                                {item.image && (
                                    <img
                                        src={getBackendImageUrl(item.image, imagePath)}
                                        alt={item.name}
                                        className={`mx-auto mb-5 object-contain ${Number(item.order) === 3 ? 'w-80 h-100' : 'w-22 h-22'}`}
                                    />
                                )}

                                <p className="text-sm font-semibold mb-3">
                                    {item.name}
                                </p>

                                <p>{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className='about-story flex gap-5 mt-15'>
                    <div className='about-story-item pl-20'>
                        <img src='/image/women3.jpg'></img>
                        <p className='pt-5 text-center font-medium text-sm'>What Do We Do?</p>
                        <p className='text-center pt-2 text-[14px]'>Mirum est notare quam littera gothica, quam nunc<br /> putamus parum claram, anteposuerit litterarum <br /> formas humanitatis per seacula quarta decima et <br /> quinta decima.</p>
                    </div>

                    <div className='about-story-item'>
                        <img src='/image/makeup.jpg'></img>
                        <p className='pt-5 text-center font-medium'>Our Mission</p>
                        <p className='text-center pt-2 text-[14px]'>Mirum est notare quam littera gothica, quam nunc<br /> putamus parum claram, anteposuerit litterarum <br /> formas humanitatis per seacula quarta decima et <br /> quinta decima.</p>
                    </div>

                    <div className='about-story-item'>
                        <img src='/image/history.jpg'></img>
                        <p className='pt-5 text-center font-medium'>History Of Us</p>
                        <p className='text-center pt-2 text-[14px]'>Mirum est notare quam littera gothica, quam nunc<br /> putamus parum claram, anteposuerit litterarum <br /> formas humanitatis per seacula quarta decima et <br /> quinta decima.</p>
                    </div>
                </div>


                {/* Dynamic testimonial: admin panel data is used here. */}
                <div className='pt-5 border-b border-gray-300 pb-9'>
                    <CustomerSays showNewsletter={false} />
                </div>
            </div>
        </>
    )
}
