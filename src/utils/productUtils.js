const number = new Intl.NumberFormat('ru-RU')
const comparator = {
  ascending: (a, b) => a.price - b.price,
  descending: (a, b) => b.price - a.price,
  title: (a, b) => a.title.localeCompare(b.title, 'ru'),
}

export const formatPrice = price => `${number.format(price)} ₽`
export const asset = name => `${import.meta.env.BASE_URL}images/${name}`
export const emptyFilters = { search: '', category: '', sort: '' }

export function filterProducts(products, { search, category, sort }) {
  const query = search.trim().toLocaleLowerCase('ru')
  const matches = products.filter(product =>
    product.title.toLocaleLowerCase('ru').includes(query)
    && (!category || product.category === category),
  )
  return sort ? matches.sort(comparator[sort]) : matches
}
