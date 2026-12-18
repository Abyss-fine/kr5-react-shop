import { useState } from 'react'
import ProductCard from './ProductCard.jsx'

export default function ProductList({ products, cart, catalog = false }) {
  const [status, setStatus] = useState('')
  const grid = catalog ? 'product-grid product-grid--catalog' : 'product-grid'
  return (
    <>
      <p className="shop-status" role="status">{status}</p>
      <div className={grid}>
        {products.map(product => <ProductCard key={product.id} product={product} cart={cart} onAdd={setStatus} />)}
      </div>
    </>
  )
}
