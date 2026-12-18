import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header({ count }) {
  const [open, setOpen] = useState(false)

  function handleEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      event.currentTarget.querySelector('.menu-toggle').focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={handleEscape}>
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="GameVault — на главную">GAME<span>VAULT</span></Link>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          <span className="menu-icon" aria-hidden="true"><span /><span /><span /></span>
          <span className="menu-label">Меню</span>
        </button>
        <nav id="main-nav" className={`site-nav${open ? ' is-open' : ''}`} aria-label="Основная навигация">
          <ul>
            <li><NavLink className="site-nav__link" to="/" end onClick={() => setOpen(false)}>Главная</NavLink></li>
            <li><NavLink className="site-nav__link" to="/catalog" onClick={() => setOpen(false)}>Каталог</NavLink></li>
            <li><NavLink className="site-nav__link" to="/cart" onClick={() => setOpen(false)}>Корзина ({count})</NavLink></li>
            <li><NavLink className="site-nav__link" to="/order" onClick={() => setOpen(false)}>Заявка</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
