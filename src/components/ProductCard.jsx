import { Link } from 'react-router-dom'
import { asset, formatPrice } from '../utils/productUtils.js'
import { MAX_QUANTITY } from '../utils/useCart.js'

export function Cover({ product, detail = false }) {
  const sizes = detail ? '(max-width: 767px) 100vw, 40vw' : '(max-width: 599px) 100vw, (max-width: 1023px) 50vw, 25vw'
  return (
    <img
      src={asset(product.image ? `${product.image}-480.webp` : 'hero-abstract-tablet.webp')}
      srcSet={product.image ? `${asset(`${product.image}-480.webp`)} 480w, ${asset(`${product.image}-960.webp`)} 960w` : undefined}
      sizes={product.image ? sizes : undefined}
      alt={product.image ? `Иллюстрация к игре ${product.title}` : ''}
      loading={detail ? 'eager' : 'lazy'}
    />
  )
}

export function AddButton({ product, cart, onAdd }) {
  const quantity = cart.quantity(product.id)
  return (
    <button
      className="button button--small" type="button" aria-label={`В корзину: ${product.title}`} disabled={!product.isAvailable}
      onClick={() => {
        if (quantity < MAX_QUANTITY) cart.addProduct(product)
        onAdd(quantity < MAX_QUANTITY
          ? `«${product.title}» добавлена. Количество в корзине: ${quantity + 1}.`
          : `В корзине уже ${MAX_QUANTITY} копий игры «${product.title}».`)
      }}
    >
      В корзину
    </button>
  )
}

export default function ProductCard({ product, cart, onAdd }) {
  const path = `/catalog/${product.id}`
  return (
    <article className="product-card">
      <Link to={path} className="product-card__media" aria-label={product.title}><Cover product={product} /></Link>
      <div className="product-card__body">
        <p className="eyebrow">{product.category}</p>
        <h3>{product.title}</h3>
        <p className="stock">{product.isAvailable ? 'В наличии' : 'Ожидается'}</p>
        <div className="product-card__bottom">
          <strong>{formatPrice(product.price)}</strong>
          <Link className="button button--ghost button--small" aria-label={`Подробнее: ${product.title}`} to={path}>Подробнее</Link>
          <AddButton product={product} cart={cart} onAdd={onAdd} />
        </div>
      </div>
    </article>
  )
}
