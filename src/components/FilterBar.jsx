import '../styles/FilterBar.css'

export default function FilterBar({ categories, category, setCategory, sort, setSort }) {
  return (
    <div className="filterbar">
      <div className="cats">
        <button className={category === 'all' ? 'active' : ''} onClick={() => setCategory('all')}>
          🏷️ Tous
        </button>
        {categories.map(cat => (
          <button
            key={cat}
            className={category === cat ? 'active' : ''}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <select value={sort} onChange={e => setSort(e.target.value)}>
        <option value="default">Trier par...</option>
        <option value="price-asc">Prix ↑</option>
        <option value="price-desc">Prix ↓</option>
        <option value="rating">Note ⭐</option>
      </select>
    </div>
  )
}
