import { useEffect, useState } from 'react'

const key = 'gamevault.kr5.cart'
export const MAX_QUANTITY = 9

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    const items = Object.fromEntries(Object.entries(saved?.items ?? {}).filter(([id, quantity]) =>
      /^[1-9]\d*$/.test(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= MAX_QUANTITY,
    ))
    return { items, promo: saved?.promo === 'VAULT10' ? 'VAULT10' : '' }
  } catch {
    return { items: {}, promo: '' }
  }
}

export function summarizeCart(products, { items, promo }) {
  const lines = products
    .filter(product => product.isAvailable && items[product.id])
    .map(product => ({ product, quantity: items[product.id] }))
  const subtotal = lines.reduce((sum, line) => sum + line.quantity * line.product.price, 0)
  const discount = promo ? Math.round(subtotal * 0.1) : 0
  return { lines, subtotal, discount, total: subtotal - discount }
}

export function useCart(products) {
  const [state, setState] = useState(readCart)
  const summary = summarizeCart(products, state)
  const count = summary.lines.reduce((sum, line) => sum + line.quantity, 0)

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state))
    } catch {
      // При недоступном хранилище корзина работает до перезагрузки.
    }
  }, [state])

  function setQuantity(id, quantity) {
    setState(current => {
      const items = { ...current.items }
      if (quantity > 0) items[id] = Math.min(quantity, MAX_QUANTITY)
      else delete items[id]
      return { items, promo: Object.keys(items).length ? current.promo : '' }
    })
  }

  function addProduct(product) {
    if (!product.isAvailable) return
    setState(current => ({
      ...current,
      items: {
        ...current.items,
        [product.id]: Math.min((current.items[product.id] ?? 0) + 1, MAX_QUANTITY),
      },
    }))
  }

  return {
    ...summary,
    count,
    promo: state.promo,
    quantity: id => state.items[id] ?? 0,
    addProduct,
    setQuantity,
    setPromo: promo => setState(current => ({ ...current, promo })),
    clear: () => setState({ items: {}, promo: '' }),
  }
}
