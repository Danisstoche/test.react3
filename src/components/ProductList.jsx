import '../styles/ProductList.css'

function ProductCard({ product, onAdd }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <p className="title">{product.title}</p>
      <p className="price">${product.price}</p>
      <p className="rating">⭐ {product.rating.rate} ({product.rating.count})</p>
      <button onClick={() => onAdd(product)}>+ Ajouter</button>
    </div>
  )
}

export default function ProductList({ products, onAdd }) {
  return (
    <div className="grid">
      {products.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}
    </div>
  )
}
