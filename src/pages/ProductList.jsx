import { useMemo, useState } from 'react'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import CategoryFilters from '../components/CategoryFilters'

export default function ProductList() {
  const [selectedCats, setSelectedCats] = useState([])
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('relevance')

  const toggleCat = (cat) => {
    setSelectedCats((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    )
  }

  const filtered = useMemo(() => {
    let list = products.filter((p) =>
      (selectedCats.length === 0 || selectedCats.includes(p.category)) &&
      (search.trim() === '' || p.name.toLowerCase().includes(search.toLowerCase()))
    )

    if (sort === 'price-asc') list = list.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list = list.sort((a, b) => b.price - a.price)
    if (sort === 'rating-desc') list = list.sort((a, b) => b.rating - a.rating)

    return list
  }, [selectedCats, search, sort])

  return (
    <div className="container list-layout">
      <CategoryFilters
        selected={selectedCats}
        onToggle={toggleCat}
        search={search}
        onSearch={setSearch}
        sort={sort}
        onSort={setSort}
      />

      <section className="list-results">
        <div className="section-header">
          <h2>Shop Products</h2>
          <p className="muted">{filtered.length} items</p>
        </div>
        <div className="grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  )
}