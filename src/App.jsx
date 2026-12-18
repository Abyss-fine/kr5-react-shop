import { useEffect, useRef } from 'react'
import { Link, Route, Routes, useLocation, useMatch } from 'react-router-dom'
import { getProducts } from './api/productsApi.js'
import { useResource } from './api/useResource.js'
import Header from './components/Header.jsx'
import CartPage from './pages/CartPage.jsx'
import CatalogPage from './pages/CatalogPage.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import OrderPage from './pages/OrderPage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import { useCart } from './utils/useCart.js'

const loadCatalog = (_key, signal) => getProducts(signal)
const pageNames = {
  '/': 'Главная',
  '/catalog': 'Каталог игр',
  '/cart': 'Корзина',
  '/order': 'Оформление заявки',
}

export default function App() {
  const catalog = useResource(loadCatalog, 'catalog')
  const cart = useCart(catalog.data ?? [])
  const { pathname } = useLocation()
  const detail = useMatch('/catalog/:productId')
  const main = useRef(null)
  const previousPath = useRef(pathname)
  const title = pageNames[pathname] ?? (detail ? 'Описание игры' : 'Страница не найдена')

  useEffect(() => {
    document.title = `${title} — GameVault`
    if (previousPath.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      main.current.focus({ preventScroll: true })
      previousPath.current = pathname
    }
  }, [pathname, title])

  return (
    <>
      <a className="skip-link" href="#main" onClick={event => {
        event.preventDefault()
        main.current.focus()
      }}>Перейти к основному содержимому</a>
      <Header key={pathname} count={cart.count} />
      <main id="main" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage catalog={catalog} cart={cart} />} />
          <Route path="/catalog" element={<CatalogPage catalog={catalog} cart={cart} />} />
          <Route path="/catalog/:productId" element={<ProductPage cart={cart} />} />
          <Route path="/order" element={<OrderPage catalog={catalog} cart={cart} />} />
          <Route path="/cart" element={<CartPage catalog={catalog} cart={cart} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner"><p>© 2026 GameVault. Учебный магазин.</p><Link to="/catalog">Каталог игр</Link></div>
      </footer>
    </>
  )
}