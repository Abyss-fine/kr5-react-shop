import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import FormField from '../components/FormField.jsx'
import ResourceState from '../components/ResourceState.jsx'
import { validateOrder } from '../utils/formValidation.js'
import { formatPrice } from '../utils/productUtils.js'

const blank = { name: '', email: '', phone: '', product: '', comment: '', consent: false }
const fields = [
  { name: 'name', label: 'Имя', type: 'text', autoComplete: 'given-name', maxLength: 60 },
  { name: 'email', label: 'Электронная почта', type: 'email', autoComplete: 'email', maxLength: 254 },
  { name: 'phone', label: 'Телефон', type: 'tel', autoComplete: 'tel', maxLength: 30 },
]

function OrderForm({ products, initialProduct, cart }) {
  const [values, setValues] = useState({ ...blank, product: initialProduct })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const fromCart = values.product === 'cart' && cart.lines.length > 0
  const product = products.find(item => String(item.id) === values.product)
  const selected = fromCart ? 'cart' : product ? values.product : ''

  function update(event) {
    const { name, type, value, checked } = event.target
    setValues(current => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    setErrors(current => ({ ...current, [name]: '' }))
    setMessage('')
  }

  function submit(event) {
    event.preventDefault()
    const nextErrors = validateOrder({ ...values, product: selected })
    setErrors(nextErrors)
    const first = Object.keys(nextErrors)[0]
    if (first) {
      setMessage('Проверьте выделенные поля.')
      event.currentTarget.elements.namedItem(first).focus()
      return
    }
    if (fromCart) cart.clear()
    setValues(blank)
    setMessage('Заявка успешно подготовлена. Данные остались в браузере.')
  }

  return (
    <div className="container form-layout">
      <section className="form-panel" aria-labelledby="order-form-title">
        <h2 id="order-form-title">Данные покупателя</h2>
        <form noValidate onSubmit={submit}>
          <div className="form-grid">
            {fields.map(({ name, label, ...input }) => (
              <FormField key={name} id={`buyer-${name}`} label={label} error={errors[name]}>
                {props => <input {...props} {...input} name={name} value={values[name]} onChange={update} required />}
              </FormField>
            ))}
            <FormField id="buyer-product" label="Игра" error={errors.product}>
              {props => (
                <select {...props} name="product" value={selected} onChange={update} required>
                  <option value="">Выберите игру</option>
                  {cart.lines.length > 0 && <option value="cart">Все игры из корзины</option>}
                  {products.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
                </select>
              )}
            </FormField>
            <FormField id="buyer-comment" label="Комментарий (необязательно)" error={errors.comment} wide>
              {props => <textarea {...props} name="comment" rows="4" maxLength="300" value={values.comment} onChange={update} />}
            </FormField>
            <div className="field field--wide">
              <label className="consent">
                <input type="checkbox" name="consent" checked={values.consent} onChange={update} required
                  aria-describedby="consent-error" aria-invalid={errors.consent ? true : undefined} />
                Согласен на обработку данных в демонстрационной форме
              </label>
              <span className="field-error" id="consent-error">{errors.consent}</span>
            </div>
          </div>
          <div className="form-actions"><button className="button button--primary" type="submit">Подготовить заявку</button></div>
          <p className="shop-status" role="status">{message}</p>
        </form>
      </section>
      <aside className="order-summary" aria-labelledby="order-summary-title">
        <h2 id="order-summary-title">Сводка</h2>
        <ul className="summary-items">
          {fromCart ? cart.lines.map(({ product: item, quantity }) => <li key={item.id}>{item.title} × {quantity}</li>)
            : <li>{product?.title ?? 'Игра ещё не выбрана'}</li>}
          {fromCart && cart.discount > 0 && <li>Скидка: {formatPrice(cart.discount)}</li>}
        </ul>
        <div className="order-summary__price"><span>Итого</span><strong>{formatPrice(fromCart ? cart.total : product?.price ?? 0)}</strong></div>
        <p className="muted small">Учебная заявка без оплаты. Контактные данные используются только для проверки формы.</p>
      </aside>
    </div>
  )
}

export default function OrderPage({ catalog, cart }) {
  const [params] = useSearchParams()
  const products = catalog.data?.filter(product => product.isAvailable) ?? []
  const id = params.get('product')
  let initialProduct = products.some(product => String(product.id) === id) ? id : ''
  if (params.get('from') === 'cart' && cart.lines.length > 0) initialProduct = 'cart'
  return (
    <>
      <div className="container page-intro"><h1>Оформление заявки</h1></div>
      {(catalog.loading || catalog.error) && <div className="container"><ResourceState resource={catalog} /></div>}
      {catalog.data && products.length === 0 && <p className="container shop-panel">Сейчас нет игр, доступных для заявки.</p>}
      {products.length > 0 && <OrderForm key={params.toString()} products={products} initialProduct={initialProduct} cart={cart} />}
    </>
  )
}
