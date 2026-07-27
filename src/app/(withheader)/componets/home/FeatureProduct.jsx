import React from 'react'
import ProductCart from '../common/ProductCart'

export default function FeatureProduct() {

    const featureProduct = [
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
        {
            title: '2 Seater Sofa',
            category: 'Ganthur Sheesham Wood Sofa Set',
            oldPrice: '8,000',
            newPrice: '7,600',
            image: 'image/Wood Sofa Set.jpg'
        },
        {
            title: 'Wooden Jhula',
            category: 'Calina Swing Jhula',
            oldPrice: '65,000',
            newPrice: '58,000',
            image: 'image/Swing Jhula__.jpg'
        }

    ]
    return (
        <>
            <div className='w-full '>
                <div className='mt-7 mb-5 flex justify-center text-2xl '>
                    <button className='border border-[#b8846b] text-[#b8846b] px-7 py-2 rounded-sm'> Featured </button>
                </div>

                <div className=' max-w-[1120px] mx-auto grid grid-cols-4 gap-6 '>
                    {
                        featureProduct.map((item, index) => {
                            return <ProductCart key={index} {...item} />
                        })
                    }
                </div>

                {/* trending collection section start */}
                <div>
                    <div className='w-full pt-7 relative overflow-hidden'>
                        <img src='image/collection.jpg' className='w-full h-[510px] object-cover'></img>

                        <div className='absolute top-[120px] left-[150px] mb-4 font-bold       transition-transform duration-400 hover:scale-110 ease-in-out'>
                            <h2 className='text-5xl text-[#242424]'>New Trending Collection</h2>

                            <h2 className='text-[16px] pt-5 text-[#5a5a5a]'>We Believe That Good Design is Always in Season</h2>

                            <div>
                                <button className='border border-[#c98b6b] mt-10 px-10 py-4 text-[#c98b6b] font-semibold hover:bg-[#c98b6b] hover:text-white'>Shopping Now</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}