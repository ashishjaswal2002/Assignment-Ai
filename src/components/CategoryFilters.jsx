import { categories } from '../data/products'

export default function CategoryFilters({ selected, onToggle, search, onSearch, sort, onSort }) {
  return (
    <aside className="filters">
      <div className="filter-group">
        <label htmlFor="search" className="label">Search</label>
        <input
          id="search"
          type="text"
          placeholder="Search products"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <span className="label">Categories</span>
        <div className="chips">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`chip ${selected.includes(cat) ? 'active' : ''}`}
              onClick={() => onToggle(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label htmlFor="sort" className="label">Sort by</label>
        <select id="sort" value={sort} onChange={(e) => onSort(e.target.value)}>
          <option value="relevance">Relevance</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating-desc">Rating</option>
        </select>
      </div>
    </aside>
  )
}