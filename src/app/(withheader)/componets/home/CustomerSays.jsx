'use client'

import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { FaStar } from "react-icons/fa";
import { toast } from 'react-toastify';
import { getBackendImageUrl, getBackendOrigin, normalizeBackendImageUrl } from '@/utils/backendImageUrl';

export default function CustomerSays({ showNewsletter = true }) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [testimonials, setTestimonials] = useState([]);
  const [imagePath, setImagePath] = useState('');

  useEffect(() => {
    const websiteApiUrl = process.env.NEXT_PUBLIC_API_URL || '';
    const adminApiUrl = websiteApiUrl.replace('/api/website/', '/api/admin/');

    if (!adminApiUrl) return;

    fetch(`${adminApiUrl}testimonial/view`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ limit: 100 }),
    })
      .then((response) => response.json())
      .then((result) => {
        setTestimonials((result._data || []).filter((testimonial) => testimonial.status));
        setImagePath(normalizeBackendImageUrl(result._image_path || `${getBackendOrigin()}/uploads/testimonial`));
      })
      .catch(() => {
        setTestimonials([]);
        setImagePath('');
      });
  }, []);

  useEffect(() => {
    if (testimonials.length < 2) return;

    const timer = setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const activeTestimonial = testimonials[activeSlide];

  const subscribe = async () => {
    if (!email.trim()) {
      toast.error('Please enter your email address.');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await axios.post(
        'https://monsta-backend-kn4h.onrender.com/api/admin/newsletter/create',
        { email: email.trim() }
      );

      if (!result.data._status) {
        throw new Error(result.data._message);
      }

      toast.success(result.data._message);
      setEmail('');
    } catch (error) {
      toast.error(error.response?.data?._message || error.message || 'Newsletter subscribe nahi ho paya.');
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <>
      <div>
        <div>
          {activeTestimonial && <>
          <div className='text-center pt-10'>
            <h3 className='text-[26px] text-[#242424] font-semibold pb-8'>What Our Custumers Say ?</h3>
            <p className='max-w-[790px] m-auto text-gray-700 leading-7'>{activeTestimonial.message}</p>
          </div>

          <div className='text-center pt-10'>
            <div>
              <img
                src={activeTestimonial.image ? getBackendImageUrl(activeTestimonial.image, imagePath) : '/image/person.jpg'}
                alt={activeTestimonial.name}
                className='m-auto h-[90px] w-[90px] rounded-full object-cover'
              />
            </div>
            <div>
              <p className='py-4'>{activeTestimonial.name}</p>
              <p className='text-gray-700'>{activeTestimonial.desgination}</p>
              <div className='flex justify-center pt-4 text-[#c89a74]'>
                {[...Array(Number(activeTestimonial.rating))].map((_, index) => <FaStar key={index} />)}

              </div>
              <div className='flex justify-center gap-3 pt-6'>
                {testimonials.map((testimonial, index) => (
                  <button
                    key={testimonial._id}
                    type='button'
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Show testimonial ${index + 1}`}
                    className={`h-2.5 w-2.5 rounded-full border border-[#c89a74] transition-colors ${activeSlide === index ? 'bg-[#c89a74]' : 'bg-white'}`}
                  />
                ))}
              </div>
            </div>
          </div></>}

          {showNewsletter && <div className='newsletter-section bg-[#ebebeb] mt-15'>
            <div className=''>
              <h3 className='pt-15 text-center text-[#242424] text-[25px] font-semibold'>Our Newsletter</h3>

              <p className='pt-3 text-center text-[#5a5a5a] text-[15px]'>Get E-mail updates about our latest shop and special offers</p>

              <div className='newsletter-form px-80 py-10'>
                <input
                  type='email'
                  placeholder='Email address...'
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className='w-[450px] h-[48px] bg-white border border-[#dcdcdc] px-5 outline-none text-[15px] rounded-sm'
                />

                <button
                  type='button'
                  onClick={subscribe}
                  disabled={isSubmitting}
                  className='w-[200px] h-[48px] bg-[#c89a74] text-white text-[18px] font-semibold cursor-pointer hover:bg-black rounded-sm disabled:opacity-60'
                >
                  {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>

            </div>
          </div>}
        </div>
      </div>
    </>
  )
}
