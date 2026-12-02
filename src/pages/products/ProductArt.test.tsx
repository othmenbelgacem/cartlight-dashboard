import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { products } from '../../data/products'
import { ProductArt } from './ProductArt'

describe('ProductArt', () => {
  it('draws a different picture for every sample product', () => {
    const pictures = products.map((product) =>
      renderToStaticMarkup(<ProductArt product={product} />),
    )
    expect(new Set(pictures).size).toBe(products.length)
  })

  it('falls back to the category picture for a product with no picture of its own', () => {
    const picture = renderToStaticMarkup(
      <ProductArt product={{ ...products[0], id: 'p-new', category: 'Beauty' }} />,
    )
    expect(picture).toContain('<svg')
  })
})
