const LIVE_BACKEND_URL = 'https://monsta-backend-kn4h.onrender.com'

export function getBackendOrigin() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || `${LIVE_BACKEND_URL}/api/website/`

  try {
    return new URL(apiUrl).origin
  } catch {
    return LIVE_BACKEND_URL
  }
}

export function normalizeBackendImageUrl(imageUrl) {
  if (!imageUrl) return ''

  try {
    const url = new URL(imageUrl)
    const isLocalBackend = url.hostname === 'localhost' || url.hostname === '127.0.0.1'

    return isLocalBackend
      ? `${getBackendOrigin()}${url.pathname}${url.search}${url.hash}`
      : url.toString()
  } catch {
    return imageUrl
  }
}

export function getBackendImageUrl(image, imageBaseUrl) {
  const baseUrl = normalizeBackendImageUrl(imageBaseUrl).replace(/\/$/, '')
  const imageUrl = /^https?:\/\//i.test(image)
    ? image
    : `${baseUrl}/${String(image).replace(/^\//, '')}`

  return normalizeBackendImageUrl(imageUrl)
}
