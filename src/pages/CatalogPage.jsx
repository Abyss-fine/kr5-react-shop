import { useState } from 'react'
import CatalogControls from '../components/CatalogControls.jsx'
import ProductList from '../components/ProductList.jsx'
import ResourceState from '../components/ResourceState.jsx'
import { emptyFilters, filterProducts } from '../utils/productUtils.js'

export default function CatalogPage({ catalog, cart }) {
  const [filters, setFilters] = useState(emptyFilters)
  const products = catalog.data ?? []
  const categories = [...new Set(products.map(product => product.category))]
  const matches = filterProducts(products, filters)

  return (
    <>
      <div className="container page-intro"><h1>Каталог игр</h1></div>
      <div className="container catalog-layout">
        <aside className="form-panel" aria-label="Фильтры каталога">
          <CatalogControls filters={filters} categories={categories} onChange={setFilters} />
        </aside>
        <section aria-labelledby="results-title">
          <div className="catalog-results__top">
            <h2 id="results-title">Игры</h2>
            {catalog.data && <p role="status">Найдено: {matches.length}</p>}
          </div>
          <ResourceState resource={catalog} skeleton />
          {matches.length > 0 && <ProductList products={matches} cart={cart} catalog />}
          {catalog.data?.length === 0 && <p className="form-panel empty-state">Каталог пока пуст.</p>}
          {catalog.data?.length > 0 && matches.length === 0 && (
            <div className="form-panel empty-state">
              <h3>Игры не найдены</h3>
              <p>Попробуйте изменить запрос или сбросить фильтры.</p>
              <button className="button button--ghost" type="button" onClick={() => setFilters(emptyFilters)}>Показать все игры</button>
            </div>
          )}
        </section>
      </div>
    </>
  )
}
