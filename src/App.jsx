import { useState, useEffect } from 'react'
import { useProducts, useCategories } from './hooks/useProducts'
import Header from './components/Header'
import FilterBar from './components/FilterBar'
import ProductList from './components/ProductList'
import Cart from './components/Cart'

export default function App() {
  const { products, loading } = useProducts()
  const categories = useCategories()

  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('default')
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)

  // Filtrage + tri
  let displayed = [...products]
  if (category !== 'all') displayed = displayed.filter(p => p.category === category)
  if (sort === 'price-asc')  displayed.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') displayed.sort((a, b) => b.price - a.price)
  if (sort === 'rating')     displayed.sort((a, b) => b.rating.rate - a.rating.rate)

  function addToCart(product) {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id)
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, qty: 1 }]
    })
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(i => i.id !== id))
  }

  const totalItems = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <>
      <Header totalItems={totalItems} onCartClick={() => setShowCart(!showCart)} />
      {showCart && <Cart cart={cart} onRemove={removeFromCart} onClose={() => setShowCart(false)} />}
      <FilterBar
        categories={categories}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
      />
      {loading ? <p className="loading">Chargement...</p> : <ProductList products={displayed} onAdd={addToCart} />}
    </>
  )
}
