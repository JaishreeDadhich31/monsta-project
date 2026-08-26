'use client'

import React from 'react'
import dynamic from 'next/dynamic'

const SlickSlider = dynamic(() => import("react-slick"), {
  ssr: false,
});

const slides = [
  {
    src: "/image/slider1.jpg",
    alt: "Banner 1",
  },
  {
    src: "/image/slider2.jpg",
    alt: "Banner 2",
  },
  {
    src: "/image/slider3.jpg",
    alt: "Banner 3",
  },
];

export default function Slider() {

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    speed: 800,
    pauseOnHover: false,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <>
      {/* Banner Section */}

      <div className="relative w-full">
        <SlickSlider {...settings}>
          {slides.map((slide, index) => (
            <div key={index}>
              <img
                src={slide.src}
                alt={slide.alt}
                className="home-hero-image w-full h-[520px] object-cover"
              />
            </div>
          ))}
        </SlickSlider>
      </div>

      {/* Chair Section */}

      <div className="category-tiles flex justify-center gap-5 py-10 border-b border-gray-200">

        <div className="category-tile w-[350px] relative overflow-hidden">
          <img
            src="/image/chair1.webp"
            className="transition duration-500 hover:scale-110"
          />
          <div className="absolute top-6 left-6">
            <p className="text-[15px]">Design Creative</p>
            <h2 className="text-[22px] font-semibold">
              Chair Collection
            </h2>
          </div>
        </div>

        <div className="category-tile w-[350px] relative overflow-hidden">
          <img
            src="/image/chair2.webp"
            className="transition duration-500 hover:scale-110"
          />
          <div className="absolute top-6 left-6">
            <p className="text-[15px]">Bestselling Products</p>
            <h2 className="text-[22px] font-semibold">
              Chair Collection
            </h2>
          </div>
        </div>

        <div className="category-tile w-[350px] relative overflow-hidden">
          <img
            src="/image/chair3.webp"
            className="transition duration-500 hover:scale-110"
          />
          <div className="absolute top-6 left-6">
            <p className="text-[15px]">Onsale Products</p>
            <h2 className="text-[22px] font-semibold">
              Chair Collection
            </h2>
          </div>
        </div>

      </div>
    </>
  );
}



























// import React from 'react'

// export default function Slider() {
//   return (
//     <>
//       <div>
//         {/* banner section */}
//         <div className='w-full flex'>
//             <img src='image/slider1.jpg'></img>
//         </div>
//         {/* banner section end */}
 
//         {/* chair section start */}

//         <div className='flex justify-center gap-5 py-10 border-b-2 border-[#ebebeb]'>
//           <div className='w-[350px] relative overflow-hidden '>
//               <img src='image/chair1.webp' className = 'transition-transform duration-500 hover:scale-110 ease-in-out'/>
//               <div className=' absolute top-[25px] left-[25px]'>
//                 <p className='text-[15px]'>Design Creative</p>
//                 <h2 className='text-[22px] font-semibold'>Chair Collection</h2>
//               </div>
//           </div>

//           <div className='w-[350px] relative overflow-hidden'>
//               <img src='image/chair2.webp' className = 'transition-transform duration-500 hover:scale-110 ease-in-out'/>
//               <div className=' absolute top-[25px] left-[25px]'>
//                 <p className='text-[15px]'>Bestselling Products</p>
//                 <h2 className='text-[22px] font-semibold'>Chair Collection</h2>
//               </div>
//           </div>

//           <div className='w-[350px] relative overflow-hidden'>
//               <img src='image/chair3.webp' className = 'transition-transform duration-500 hover:scale-110 ease-in-out'/>
//               <div className=' absolute top-[25px] left-[25px]'>
//                 <p className='text-[15px]'>Onsale Products</p>
//                 <h2 className='text-[22px] font-semibold'>Chair Collection</h2>
//               </div>
//           </div>

//           <div className='border-b border-gray-600'>

//           </div>
//         </div>

//         {/* chair section end */}
//       </div>
//     </>
//   )
// }
