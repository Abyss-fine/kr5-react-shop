import { Link } from 'react-router-dom'
import ProductList from '../components/ProductList.jsx'
import ResourceState from '../components/ResourceState.jsx'
import { asset } from '../utils/productUtils.js'

export default function HomePage({ catalog, cart }) {
  return (
    <>
      <section className="hero">
        <picture className="hero__visual" aria-hidden="true">
          <source media="(max-width: 599px)" srcSet={asset('hero-abstract-mobile.webp')} />
          <source media="(max-width: 1023px)" srcSet={asset('hero-abstract-tablet.webp')} />
          <img src={asset('hero-abstract-wide.webp')} alt="" width="1600" height="900" fetchPriority="high" />
        </picture>
        <div className="hero__shade" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">Коллекция Remedy Entertainment</p>
            <h1>Игры, которые <em>меняют реальность</em></h1>
            <p>Нуарные истории, сверхъестественные расследования и психологические хорроры.</p>
            <div className="hero__actions"><Link to="/catalog" className="button button--primary">Смотреть игры</Link></div>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="featured-title">
        <div className="container">
          <div className="section-heading">
            <h2 id="featured-title">Популярные игры</h2>
            <Link to="/catalog" className="text-link">Весь каталог <span aria-hidden="true">↗</span></Link>
          </div>
          <ResourceState resource={catalog} skeleton />
          {catalog.data?.length > 0 && <ProductList products={catalog.data.slice(0, 4)} cart={cart} />}
          {catalog.data?.length === 0 && <p>Каталог пока пуст.</p>}
        </div>
      </section>
    </>
  )
}
