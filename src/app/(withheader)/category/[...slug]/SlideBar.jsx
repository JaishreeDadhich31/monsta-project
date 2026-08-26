'use client'

import React from 'react'
import { categorySections } from '../../data/productFilters'

const materials = ['Rose Wood', 'Teak Wood', 'Satin Wood', 'Sal Wood', 'Marandi Wood', 'Mahogany Wood', 'Mulberry Wood', 'JackFruit']
const defaultColors = ['Burnt Amber', 'Golden Teak', 'Carbon Black', 'Faded Oak', 'Weathered French Grey', 'Faded Ochre', 'Weathered Walnut', 'Cobalt Blue', 'Mango Green', 'Black Finish']

export default function SlideBar({
  selectedCategories = [],
  selectedMaterials = [],
  selectedColors = [],
  colorOptions = defaultColors,
  priceLimit = 200000,
  onCategoryChange = () => {},
  onMaterialChange = () => {},
  onColorChange = () => {},
  onPriceChange = () => {},
  onPriceFilter = () => {},
}) {
  const toggleCategory = (category) => {
    onCategoryChange(selectedCategories.includes(category) ? [] : [category])
  }

  const toggleFilter = (value, selectedValues, onChange) => {
    onChange(selectedValues.includes(value) ? [] : [value])
  }

  return (
    <div className='w-full'>
      <div className='h-[494px] overflow-y-auto scrollbar border-b border-[#d9d9d9] pb-4'>
        <h2 className='text-2xl font-bold'>Categories</h2>
        {categorySections.map((section) => (
          <div key={section.title}>
            <h3 className='text-[#69645F] text-xl font-medium pt-5 pb-2'>{section.title}</h3>
            <ul>
              {section.options.map((category) => (
                <li key={category} className='flex gap-2 pb-3'>
                  <input type='checkbox' checked={selectedCategories.includes(category)} onChange={() => toggleCategory(category)} aria-label={category} />
                  <p>{category}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className='mt-5 border-b border-gray-300 w-full'>
          <p className='text-2xl font-semibold pb-5'>Material</p>
          <ul>{materials.map((material) => <li key={material} className='flex gap-2 pb-4'><input type='checkbox' checked={selectedMaterials.includes(material)} onChange={() => toggleFilter(material, selectedMaterials, onMaterialChange)} aria-label={material} /><p>{material}</p></li>)}</ul>
        </div>

        <div className='mt-5 pb-2 w-full'>
          <p className='text-2xl font-semibold pb-5'>Color</p>
          <ul>{colorOptions.map((color) => <li key={color} className='flex gap-2 pb-4'><input type='checkbox' checked={selectedColors.includes(color)} onChange={() => toggleFilter(color, selectedColors, onColorChange)} aria-label={color} /><p>{color}</p></li>)}</ul>
        </div>
      </div>

      <div className='mt-2 pb-8 w-[270px]'>
        <h2 className='text-2xl font-semibold mb-6'>Filter By Price</h2>
        <input type='range' min='0' max='200000' value={priceLimit} onChange={(event) => onPriceChange(Number(event.target.value))} className='w-full accent-[#c09073]' aria-label='Maximum price' />
        <p className='font-semibold text-gray-700 mt-5'>Rs. 0 - Rs. {priceLimit.toLocaleString('en-IN')}</p>
        <button type='button' onClick={onPriceFilter} className='mt-3 bg-[#1f1f1f] text-white px-5 py-2 text-sm font-semibold rounded hover:bg-[#C09578]'>Filter</button>
      </div>
    </div>
  )
}
