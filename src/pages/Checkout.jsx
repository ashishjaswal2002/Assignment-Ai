import { useCart } from '../context/CartContext'

export default function Checkout() {
  const { items, subtotal, updateQty, removeFromCart, clearCart } = useCart()

  const placeOrder = (e) => {
    e.preventDefault()
    alert('Order placed successfully! (Prototype)')
    clearCart()
  }

  return (
    <div className="container checkout">
      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={placeOrder}>
          <h2>Checkout</h2>
          <div className="field">
            <label>Name</label>
            <input type="text" required placeholder="Full Name" />
          </div>
          <div className="field">
            <label>Email</label>
            <input type="email" required placeholder="you@example.com" />
          </div>
          <div className="field">
            <label>Phone</label>
            <input type="tel" required placeholder="9876543210" />
          </div>
          <div className="field">
            <label>Address</label>
            <textarea required placeholder="Street, City, State, Pincode" />
          </div>
          <div className="field-inline">
            <div className="field">
              <label>City</label>
              <input type="text" required />
            </div>
            <div className="field">
              <label>Pincode</label>
              <input type="text" required />
            </div>
          </div>
          <button type="submit" className="btn btn-primary">Place Order</button>
        </form>

        <aside className="order-summary">
          <h3>Order Summary</h3>
          {items.length === 0 ? (
            <p className="muted">Your cart is empty.</p>
          ) : (
            <ul className="summary-list">
              {items.map((i) => (
                <li key={i.id} className="summary-item">
                  <img src={i.image} alt={i.name} />
                  <div className="summary-info">
                    <strong>{i.name}</strong>
                    <span className="muted">₹{i.price}</span>
                    <div className="qty">
                      <label>Qty</label>
                      <input
                        type="number"
                        min={1}
                        value={i.qty}
                        onChange={(e) => updateQty(i.id, Number(e.target.value))}
                      />
                    </div>
                  </div>
                  <button className="btn btn-ghost btn-sm" onClick={() => removeFromCart(i.id)}>Remove</button>
                </li>
              ))}
            </ul>
          )}
          <div className="summary-total">
            <span>Subtotal</span>
            <strong>₹{subtotal.toFixed(2)}</strong>
          </div>
          <p className="muted small">Taxes and shipping calculated at checkout.</p>
        </aside>
      </div>
    </div>
  )
}