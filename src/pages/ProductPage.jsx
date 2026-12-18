import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductById } from '../api/productsApi.js'
import { useResource } from '../api/useResource.js'
import { AddButton, Cover } from '../components/ProductCard.jsx'
import ResourceState from '../components/ResourceState.jsx'
import { formatPrice } from '../utils/productUtils.js'

function ProductDetails({ product, cart }) {
  const [status, setStatus] = useState('')
  return (
    <article className="product-detail shop-panel">
      <div className="product-detail__image"><Cover product={product} detail /></div>
      <div className="product-detail__copy">
        <p className="eyebrow">{product.category}</p>
        <h1>{product.title}</h1>
        <p className="product-detail__lead">{product.description}</p>
        <dl className="game-specs">
          <dt>Выпуск</dt><dd>{product.year}</dd>
          <dt>Возраст</dt><dd>{product.rating}</dd>
          <dt>Разработчик</dt><dd>Remedy Entertainment</dd>
        </dl>
        <p className="stock">{product.isAvailable ? 'В наличии' : 'Ожидается'}</p>
        <p className="product-detail__price">{formatPrice(product.price)}</p>
        <div className="product-detail__actions">
          {product.isAvailable && (
            <>
              <AddButton product={product} cart={cart} onAdd={setStatus} />
              <Link to={`/order?product=${product.id}`} className="button button--primary">Оформить заявку</Link>
            </>
          )}
          <Link to="/catalog" className="button button--ghost">К каталогу</Link>
        </div>
        <p className="shop-status" role="status">{status}</p>
      </div>
    </article>
  )
}

export default function ProductPage({ cart }) {
  const { productId } = useParams()
  const resource = useResource(getProductById, productId)
  return (
    <div className="container page-intro">
      <nav className="breadcrumbs" aria-label="Навигационная цепочка"><Link to="/">Главная</Link> / <Link to="/catalog">Каталог</Link></nav>
      <ResourceState resource={resource} />
      {resource.data === null && (
        <section className="shop-panel">
          <h1>Товар не найден</h1>
          <Link to="/catalog" className="button button--primary">К каталогу</Link>
        </section>
      )}
      {resource.data && <ProductDetails key={productId} product={resource.data} cart={cart} />}
    </div>
  )
}
