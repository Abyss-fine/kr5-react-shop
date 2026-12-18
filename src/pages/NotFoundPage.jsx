import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="container page-intro shop-panel">
      <h1>404. Страница не найдена</h1>
      <Link to="/catalog" className="button button--primary">Перейти в каталог</Link>
    </section>
  )
}
