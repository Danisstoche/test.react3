import '../styles/Header.css'

export default function Header({ totalItems, onCartClick }) {
  return (
    <header className="header">
      <h1>🛒 FakeShop</h1>
      <button className="cart-btn" onClick={onCartClick}>
        🛒 Panier {totalItems > 0 && <span className="badge">{totalItems}</span>}
      </button>
    </header>
  )
}
