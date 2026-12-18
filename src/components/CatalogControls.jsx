import { emptyFilters } from '../utils/productUtils.js'

export default function CatalogControls({ filters, categories, onChange }) {
  return (
    <form className="filter-form" role="search" onSubmit={event => event.preventDefault()}>
      <div className="field">
        <label htmlFor="search-game">Название игры</label>
        <input id="search-game" type="search" value={filters.search} placeholder="Например, Control"
          onChange={event => onChange({ ...filters, search: event.target.value })} />
      </div>
      <div className="field">
        <label htmlFor="category-game">Жанр</label>
        <select id="category-game" value={filters.category} onChange={event => onChange({ ...filters, category: event.target.value })}>
          <option value="">Все жанры</option>
          {categories.map(category => <option key={category}>{category}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="sort-game">Сортировка</label>
        <select id="sort-game" value={filters.sort} onChange={event => onChange({ ...filters, sort: event.target.value })}>
          <option value="">По умолчанию</option>
          <option value="ascending">Сначала дешевле</option>
          <option value="descending">Сначала дороже</option>
          <option value="title">По названию</option>
        </select>
      </div>
      <button className="button button--ghost" type="button" onClick={() => onChange(emptyFilters)}>Сбросить фильтры</button>
    </form>
  )
}
