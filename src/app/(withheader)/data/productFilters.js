export const categorySections = [
  { title: 'Tables', options: ['Side and End Tables', 'Nest Of Tables', 'Coffee Table Sets', 'Coffee Tables'] },
  { title: 'Mirror', options: ['Wooden Mirrors'] },
  { title: 'Living Storage/collections', options: ['Prayer Units', 'Display Unit', 'Shoe Racks', 'Chest Of Drawers', 'Cabinets and Sideboard', 'Bookshelves', 'TV units'] },
  { title: 'Sofa Cum Bed', options: ['Wooden Sofa Cum Bed'] },
  { title: 'Sofa Sets', options: ['L Shape Sofa', '1 Seater Sofa', '2 Seater Sofa', '3 Seater Sofa', 'Wooden Sofa Set'] },
  { title: 'Swing', options: ['Wooden Jhula'] },
]

const normalizeProductName = (name = '') => String(name)
  .trim()
  .toLowerCase()
  .replace(/[^a-z0-9]/g, '')
  .replace(/s$/, '')

// The admin catalog stores product-specific names (for example, "Winona Mirror")
// while the store sidebar uses customer-facing category names ("Wooden Mirrors").
// These aliases keep both names connected without changing the catalog data.
const categoryAliases = {
  'Coffee Tables': ['Coffee Table'],
  'Wooden Mirrors': ['Mirror'],
  'Prayer Units': ['Prayer Unit'],
  'Shoe Racks': ['Shoe Rack'],
  'Chest Of Drawers': ['Chest Of Drawer'],
  'Cabinets and Sideboard': ['Cabinet', 'Sideboard'],
  Bookshelves: ['Bookshelf', 'Bookshelfs'],
  'TV units': ['TV Cabinet', 'TV Unit'],
  'Wooden Sofa Cum Bed': ['Sofa Cum Bed'],
  'L Shape Sofa': ['L Shaped'],
  '1 Seater Sofa': ['Yuvi sheesham wood sofa set'],
  '2 Seater Sofa': ['Ganthur Sheesham Wood Sofa Set'],
  'Wooden Sofa Set': ['Ganthur Sheesham Wood Sofa Set'],
  'Wooden Jhula': ['Jhula', 'Swing'],
}

export const filterProductsByCategory = (products, selectedCategories) => {
  if (selectedCategories.length === 0) return products

  const selectedNames = selectedCategories.flatMap((category) => [
    category,
    ...(categoryAliases[category] || []),
  ]).map(normalizeProductName)

  return products.filter((product) => {
    const productNames = [product.title, ...(product.filterCategories || [])].map(normalizeProductName)
    return selectedNames.some((selectedName) => productNames.some((productName) =>
      productName === selectedName || productName.includes(selectedName)
    ))
  })
}

export const filterProducts = (products, selectedCategories, selectedMaterials, selectedColors, maximumPrice) => {
  const categoryFilteredProducts = filterProductsByCategory(products, selectedCategories)
  const selectedMaterialNames = selectedMaterials.map(normalizeProductName)
  const selectedColorNames = selectedColors.map(normalizeProductName)

  return categoryFilteredProducts.filter((product) => {
    const matchesMaterial = selectedMaterialNames.length === 0 || selectedMaterialNames.includes(normalizeProductName(product.material))
    const matchesColor = selectedColorNames.length === 0 || selectedColorNames.includes(normalizeProductName(product.color))

    const productPrice = Number(String(product.newPrice || 0).replace(/,/g, ''))
    const matchesPrice = Number.isFinite(productPrice) && productPrice <= maximumPrice

    return matchesMaterial && matchesColor && matchesPrice
  })
}

const slugTokens = (value = '') => String(value)
  .toLowerCase()
  .replace(/([a-z])s\b/g, '$1')
  .split(/[^a-z0-9]+/)
  .filter((token) => token && !/^\d+$/.test(token))

const tokensMatch = (slugTokensToMatch, productTokens) => slugTokensToMatch.every((slugToken) =>
  productTokens.some((productToken) =>
    productToken === slugToken ||
    (slugToken.length > 3 && productToken.length > 3 &&
      Math.abs(productToken.length - slugToken.length) <= 1 &&
      [...slugToken].filter((character, index) => character !== productToken[index]).length <= 1)
  )
)

export const filterProductsBySlug = (products, slug) => {
  if (!slug) return products

  const requestedTokens = slugTokens(slug)
  return products.filter((product) => {
    const productValues = [product.id, product.title, product.category, ...(product.tags || [])]
    return productValues.some((value) => tokensMatch(requestedTokens, slugTokens(value)))
  })
}
