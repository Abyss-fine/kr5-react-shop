import { useState } from 'react'
import { Link } from 'react-router-dom'
import ResourceState from '../components/ResourceState.jsx'
import { formatPrice } from '../utils/productUtils.js'
import { MAX_QUANTITY } from '../utils/useCart.js'

function PromoForm({ cart }) {
  const [code, setCode] = useState(cart.promo)
  const [message, setMessage] = useState(cart.promo ? 'Промокод применён.' : '')

  function apply(event) {
    event.preventDefault()
    const normalized = code.trim().toUpperCase()
    if (normalized && normalized !== 'VAULT10') {
      setMessage('Промокод не найден.')
      return
    }
    cart.setPromo(normalized)
    setCode(normalized)
    setMessage(normalized ? 'Промокод применён. Скидка 10%.' : 'Скидка сброшена.')
  }

  return (
    <form onSubmit={apply}>
      <div className="field">
        <label htmlFor="promo-code">Промокод</label>
        <input id="promo-code" value={code} placeholder="VAULT10" onChange={event => setCode(event.target.value)} />
      </div>
      <div className="form-actions"><button className="button button--ghost button--small" type="submit">Применить</button></div>
      <p className="shop-status" role="status">{message}</p>
    </form>
  )
}

export default function CartPage({ cart, catalog }) {
  return (
    <>
      <div className="container page-intro"><h1>Корзина</h1></div>
      {(catalog.loading || catalog.error) && <div className="container"><ResourceState resource={catalog} /></div>}
      {catalog.data && !cart.lines.length && (
        <div className="container empty-state">
          <p>В корзине пока нет игр.</p><Link className="button button--primary" to="/catalog">Выбрать игры</Link>
        </div>
      )}
      {cart.lines.length > 0 && (
        <div className="container form-layout">
          <section className="form-panel" aria-labelledby="cart-title">
            <h2 id="cart-title">Выбранные игры</h2>
            <ul className="cart-lines">
              {cart.lines.map(({ product, quantity }) => (
                <li className="cart-line" key={product.id}>
                  <Link to={`/catalog/${product.id}`} className="text-link">{product.title}</Link>
                  <label className="field">
                    Количество
                    <select aria-label={`Количество: ${product.title}`} value={quantity} onChange={event => cart.setQuantity(product.id, Number(event.target.value))}>
                      {Array.from({ length: MAX_QUANTITY }, (_, index) => index + 1).map(value => <option key={value}>{value}</option>)}
                    </select>
                  </label>
                  <strong>{formatPrice(product.price * quantity)}</strong>
                  <button className="button button--ghost button--small" type="button" aria-label={`Удалить: ${product.title}`} onClick={() => cart.setQuantity(product.id, 0)}>Удалить</button>
                </li>
              ))}
            </ul>
          </section>
          <aside className="order-summary" aria-labelledby="cart-summary-title">
            <h2 id="cart-summary-title">К оплате</h2>
            <p>Стоимость <strong>{formatPrice(cart.subtotal)}</strong></p>
            <p>Скидка <strong>{formatPrice(cart.discount)}</strong></p>
            <PromoForm cart={cart} />
            <div className="order-summary__price"><span>Итого</span><strong aria-live="polite">{formatPrice(cart.total)}</strong></div>
            <Link to="/order?from=cart" className="button button--primary">Оформить заявку</Link>
          </aside>
        </div>
      )}
    </>
  )
}
