import '../styles/Cart.css'

export default function Cart({ cart, onRemove, onClose }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0).toFixed(2)

  return (
    <div className="cart-overlay">
      <div className="cart">
        <div className="cart-header">
          <h2>🛒 Panier</h2>
          <button onClick={onClose}>✕</button>
        </div>
        {cart.length === 0 ? (
          <p className="empty">Panier vide</p>
        ) : (
          <>
            {cart.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="cart-info">
                  <p>{item.title.slice(0, 30)}...</p>
                  <p>${item.price} × {item.qty}</p>
                </div>
                <button onClick={() => onRemove(item.id)}>🗑️</button>
              </div>
            ))}
            <p className="total">Total : <strong>${total}</strong></p>
          </>
        )}
      </div>
    </div>
  )
}
