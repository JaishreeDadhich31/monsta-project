import React from 'react'

export default function SlideBar() {
  return (
    <>
      <div className='w-full'>

        <div className='h-[494px] overflow-y-auto scrollbar border-b border-[#d9d9d9] pb-4'>
          <div>
            <h2 className='text-2xl font-bold'>Categories</h2>

            <h3 className='text-[#69645F] text-xl font-medium pt-5 pb-2'>Tables</h3>

            <ul>
              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>Side and End Tables</p>
              </li>

              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>Nest Of Tables</p>
              </li>

              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>Coffee Table Sets</p>
              </li>

              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>Coffee Tables</p>
              </li>
            </ul>

            <p className='text-xl font-medium pt-5 pb-2 text-[#69645F]'>
              Mirror
            </p>

            <ul>
              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>Wooden Mirrors</p>
              </li>
            </ul>

            <p className='text-xl font-medium pt-5 pb-2 text-[#69645F]'>
              Living Storage/collections
            </p>

            <ul>
              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>Prayer Units</p>
              </li>

              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>Display Unit</p>
              </li>

              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>Shoe Racks</p>
              </li>

              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>Chest Of Drawers</p>
              </li>

              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>Cabinets and Sideboard</p>
              </li>

              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>Bookshelves</p>
              </li>

              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>TV units</p>
              </li>
            </ul>

            <p className='text-xl font-medium pt-5 pb-2 text-[#69645F]'>
              Sofa Cum Bed
            </p>

            <ul>
              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>Wooden Sofa Cum Bed</p>
              </li>
            </ul>

            <p className='text-xl font-medium pt-5 pb-2 text-[#69645F]'>
              Sofa Sets
            </p>

            <ul>
              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>Sofa Cover</p>
              </li>

              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>L Shape Sofa</p>
              </li>

              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>1 Seater Sofa</p>
              </li>

              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>2 Seater Sofa</p>
              </li>

              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>3 Seater Sofa</p>
              </li>

              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>Wooden Sofa Set</p>
              </li>

              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>Normal</p>
              </li>
            </ul>

            <p className='text-xl font-medium pt-5 pb-2 text-[#69645F]'>
              Swing
            </p>

            <ul>
              <li className='flex gap-2 pb-3'>
                <input type='checkbox' />
                <p>Wooden Jhula</p>
              </li>
            </ul>
          </div>
        </div>

        <div className='mt-5 border-b border-gray-300 w-full'>
          <p className='text-2xl font-semibold pb-5'>Material</p>

          <ul>
            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Rose Wood</p>
            </li>

            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Teak Wood</p>
            </li>

            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Satin Wood</p>
            </li>

            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Sal Wood</p>
            </li>

            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Marandi Wood</p>
            </li>

            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Mahogany Wood</p>
            </li>

            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Mulberry Wood</p>
            </li>

            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>JackFruit</p>
            </li>
          </ul>
        </div>

        <div className='mt-5 pb-2 w-full'>
          <p className='text-2xl font-semibold pb-5'>Color</p>

          <ul>
            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Burnt Amber</p>
            </li>

            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Golden Teak</p>
            </li>

            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Carbon Black</p>
            </li>

            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Faded Oak</p>
            </li>

            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Weathered French Grey</p>
            </li>

            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Faded Ochre</p>
            </li>

            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Weathered Walnut</p>
            </li>

            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Cobalt Blue</p>
            </li>

            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Mango Green</p>
            </li>

            <li className='flex gap-2 pb-4'>
              <input type='checkbox' />
              <p>Black Finish</p>
            </li>
          </ul>
        </div>

        <div className='mt-2  pb-8 w-[270px]'>

          <h2 className='text-2xl font-semibold mb-6'>Filter By Price</h2>
    

        <input
          type='range'
          min='0'
          max='200000'
          className='w-full accent-[#c09073]'
        />

        <p className='font-semibold text-gray-700 mt-5'>
          Rs. 0 - Rs. 200000
        </p>

        <button className='mt-3 bg-[#1f1f1f] text-white px-5 py-2 text-sm font-semibold rounded hover:bg-[#C09578]'>
          Filter
        </button>
      </div>

    </div >
    </>
  )
}