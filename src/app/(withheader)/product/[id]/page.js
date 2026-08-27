'use client'

import Link from 'next/link'
import { use, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { products } from '../../data/products'
import { getBackendImageUrl, getBackendOrigin, normalizeBackendImageUrl } from '@/utils/backendImageUrl'

const productInformation = {
  'isaac-chest-of-drawer': {
    code: 'JOD0015',
    dimensions: '36L x 18W x 42H',
    delivery: '20-25 days',
    color: 'Natural Walnut',
    material: 'Sheesham Wood',
  },
  'harper-l-shaped-wooden-sofa-with-drawer': {
    code: 'JOD0016',
    dimensions: '72L x 32H x 30W',
    delivery: '30-35 days',
    color: 'Faded Ochre',
    material: 'Marandi Wood',
  },
}

function formatPrice(price) {
  return Number(String(price).replace(/,/g, '')).toLocaleString()
}

export default function ProductDetailsPage({ params }) {
  const { id } = use(params)
  const [remoteProduct, setRemoteProduct] = useState(null)
  const [remoteProducts, setRemoteProducts] = useState([])
  const [loadingProduct, setLoadingProduct] = useState(true)
  const [selectedImage, setSelectedImage] = useState(null)
  const staticProduct = products.find((item) => item.id === id)

  useEffect(() => {
    const websiteApiUrl = process.env.NEXT_PUBLIC_API_URL || ''
    const adminApiUrl = websiteApiUrl.replace('/api/website/', '/api/admin/')
    const productApiUrl = `${adminApiUrl}product/view`

    if (!productApiUrl) {
      setLoadingProduct(false)
      return
    }

    const fetchProduct = async () => {
      try {
        const [productResponse, colorResponse, materialResponse] = await Promise.all([
          fetch(productApiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ limit: 100 }),
          }),
          fetch(`${adminApiUrl}color/view`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ limit: 100 }),
          }),
          fetch(`${adminApiUrl}material/view`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ limit: 100 }),
          }),
        ])

        const [productResult, colorResult, materialResult] = await Promise.all([
          productResponse.json(),
          colorResponse.json(),
          materialResponse.json(),
        ])

        const colorLookup = (colorResult._data || []).reduce((map, item) => {
          if (item._id) map[item._id] = item.name || item.value || ''
          return map
        }, {})

        const materialLookup = (materialResult._data || []).reduce((map, item) => {
          if (item._id) map[item._id] = item.name || item.value || ''
          return map
        }, {})

        const imageBaseUrl = normalizeBackendImageUrl(productResult._image_path || `${getBackendOrigin()}/uploads/products`)
        const toProductCard = (record) => {
          const categoryRecord = record.sub_sub_category_id || record.sub_category_id || record.parent_category_id
          const colorName = record.color_id?.name || record.color || (typeof record.color_id === 'string' ? colorLookup[record.color_id] || record.color_id : '')
          const materialName = record.material_id?.name || record.material || (typeof record.material_id === 'string' ? materialLookup[record.material_id] || record.material_id : '')

          return {
            id: record._id,
            image: record.image ? getBackendImageUrl(record.image, imageBaseUrl) : '/image/logo.png',
            images: [record.image, ...(record.images || [])]
              .filter(Boolean)
              .map((image) => getBackendImageUrl(image, imageBaseUrl)),
            title: categoryRecord?.name || '',
            category: record.name,
            relatedCategoryId: typeof categoryRecord === 'string' ? categoryRecord : categoryRecord?._id,
            shortDescription: record.short_description,
            longDescription: record.long_description,
            oldPrice: record.actual_price,
            newPrice: record.sale_price,
            code: record.product_code,
            dimensions: record.dimension,
            delivery: record.estimate_delivery_days,
            color: colorName,
            material: materialName,
          }
        }

        const activeProducts = (productResult._data || []).filter((item) => item.status)
        const record = activeProducts.find((item) => item._id === id || item.slug === id)

        setRemoteProducts(activeProducts.map(toProductCard))

        if (record) {
          setRemoteProduct(toProductCard(record))
        }
      } catch {
        setRemoteProduct(null)
      } finally {
        setLoadingProduct(false)
      }
    }

    fetchProduct()
  }, [id])

  const product = remoteProduct || staticProduct

  if (loadingProduct && !staticProduct) {
    return <section className='w-[83%] mx-auto py-20 text-center text-gray-600'>Loading product...</section>
  }

  if (!product) {
    return (
      <section className='w-[83%] mx-auto py-20 text-center'>
        <h1 className='text-3xl font-bold text-[#242424]'>Product not found</h1>
        <Link
          href='/online-store'
          className='inline-block mt-5 text-[#c89a74] hover:underline'
        >
          Back to Online Store
        </Link>
      </section>
    )
  }

  const details = productInformation[product.id] || {
    code: product.code || 'MONSTA001',
    dimensions: product.dimensions || 'Contact us for dimensions',
    delivery: product.delivery ? `${product.delivery} days` : '20-25 days',
    color: product.color || 'Natural Wood',
    material: product.material || 'Solid Wood',
  }

  const relatedProducts = remoteProduct && remoteProducts.length > 0
    ? remoteProducts
      .filter((item) => product.relatedCategoryId && item.id !== product.id && item.relatedCategoryId === product.relatedCategoryId)
      .slice(0, 4)
    : products
      .filter((item) => item.id && item.id !== product.id && item.title === product.title)
      .slice(0, 4)

  const productImages = product.images?.length ? product.images : [product.image]

  const addToCart = () => {
    const cartProduct = {
      id: product.id,
      image: product.image,
      category: product.category,
      title: product.title,
      oldPrice: Number(String(product.oldPrice).replace(/,/g, '')),
      newPrice: Number(String(product.newPrice).replace(/,/g, '')),
      quantity: 1,
    }

    const savedCart = JSON.parse(localStorage.getItem('cart')) || []
    const existingProduct = savedCart.find((item) => item.id === cartProduct.id)

    const updatedCart = existingProduct
      ? savedCart.map((item) => (
        item.id === cartProduct.id
          ? { ...item, quantity: Number(item.quantity) + 1 }
          : item
      ))
      : [...savedCart, cartProduct]

    localStorage.setItem('cart', JSON.stringify(updatedCart))
    toast.success('Product added to cart')
  }

  return (
    <>
      <section className='w-[83%] mx-auto pt-12'>
        <div className='border-b border-gray-200 pb-8 text-center'>
          <h1 className='text-2xl md:text-3xl font-serif font-bold text-[#242424]'>
            {product.category}
          </h1>

          <p className='mt-3 text-sm text-gray-600'>
            <Link href='/' className='hover:text-[#c89a74]'>Home</Link>
            <span className='mx-2 text-[#c89a74]'>&gt;</span>
            <Link href='/online-store' className='hover:text-[#c89a74]'>Online Store</Link>
            <span className='mx-2 text-[#c89a74]'>&gt;</span>
            <span className='text-[#c89a74]'>{product.category}</span>
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 py-10'>
          <div>
            <div className='border border-gray-200 bg-[#fafafa]'>
              <img
                src={selectedImage || product.image}
                alt={product.category}
                className='w-full h-[420px] object-cover'
              />
            </div>

            <div className='flex gap-4 mt-5'>
              {productImages.map((image, index) => (
                <button
                  key={index}
                  type='button'
                  onClick={() => setSelectedImage(image)}
                  aria-label={`View product image ${index + 1}`}
                  className={`border p-1 ${
                    (selectedImage || product.image) === image
                      ? 'border-[#c89a74]'
                      : 'border-gray-200 hover:border-[#c89a74]'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.category} thumbnail ${index + 1}`}
                    className='w-16 h-16 object-cover'
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className='text-sm text-gray-500'>{product.title}</p>

            <h2 className='mt-2 text-2xl md:text-3xl font-serif font-bold text-[#242424]'>
              {product.category}
            </h2>

            <div className='mt-5'>
              <span className='text-gray-500 line-through mr-3'>
                Rs. {formatPrice(product.oldPrice)}
              </span>
              <span className='text-xl font-bold text-[#c89a74]'>
                Rs. {formatPrice(product.newPrice)}
              </span>
            </div>

            <p className='mt-8 pb-8 border-b border-gray-200 leading-7 text-gray-600'>
              {product.shortDescription || product.description || 'A carefully crafted furniture piece for a comfortable and beautiful home.'}
            </p>

            <button
              type='button'
              onClick={addToCart}
              className='w-full max-w-[280px] mt-8 bg-[#c89a74] py-3 text-white font-semibold hover:bg-[#a97755] transition-colors duration-300'
            >
              Add To Cart
            </button>

            <dl className='mt-7 space-y-3 text-gray-700'>
              <div>
                <dt className='inline font-semibold'>Code: </dt>
                <dd className='inline'>{details.code}</dd>
              </div>
              <div>
                <dt className='inline font-semibold'>Dimensions: </dt>
                <dd className='inline'>{details.dimensions}</dd>
              </div>
              <div>
                <dt className='inline font-semibold'>Estimated delivery: </dt>
                <dd className='inline'>{details.delivery}</dd>
              </div>
              <div>
                <dt className='inline font-semibold'>Category: </dt>
                <dd className='inline'>{product.title}</dd>
              </div>
              <div>
                <dt className='inline font-semibold'>Color: </dt>
                <dd className='inline'>{details.color}</dd>
              </div>
              <div>
                <dt className='inline font-semibold'>Material: </dt>
                <dd className='inline'>{details.material}</dd>
              </div>
            </dl>
          </div>
        </div>

        <section className='border-t border-gray-200 py-10'>
          <h2 className='text-2xl font-serif font-bold text-[#c89a74]'>Description</h2>
          <p className='mt-5 leading-8 text-gray-600'>
            {product.longDescription || product.description || 'This furniture is designed for daily use. Clean it with a soft dry cloth and avoid keeping very hot or cold materials directly on the wood.'}
          </p>
        </section>

        <section className='border-t border-gray-200 py-10'>
          <h2 className='text-2xl font-serif font-bold text-[#242424]'>Related Products</h2>
          {relatedProducts.length === 0 ? (
            <p className='mt-6 text-gray-600'>No related product is here.</p>
          ) : (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6'>
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  href={`/product/${relatedProduct.id}`}
                  className='border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300'
                >
                  <img
                    src={relatedProduct.image}
                    alt={relatedProduct.category}
                    className='w-full h-44 object-cover'
                  />
                  <div className='p-4 text-center'>
                    <p className='text-sm text-gray-500'>{relatedProduct.title}</p>
                    <h3 className='mt-2 font-serif font-bold text-[#242424]'>
                      {relatedProduct.category}
                    </h3>
                    <p className='mt-3 font-semibold text-[#c89a74]'>
                      Rs. {formatPrice(relatedProduct.newPrice)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </section>

      <div className='border-b border-gray-300' />
    </>
  )
}
