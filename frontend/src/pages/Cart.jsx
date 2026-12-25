import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext.jsx"

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, totalPrice } = useCart()

  // Intempt has no ready-made "remove from cart" method, so this is a hand-written
  // event that reuses the name shown in the Events table (for SDK testing).
  const trackRemoved = (item, quantity) => {
    try {
      window.intempt?.record({
        eventTitle: 'Removed from cart',
        data: { productId: String(item.id), quantity }
      })
    } catch (err) {
      console.error('Intempt error:', err.message)
    }
  }

  const handleMinus = (item) => {
    trackRemoved(item, 1)
    updateQuantity(item.id, item.quantity - 1)
  }

  const handleRemove = (item) => {
    trackRemoved(item, item.quantity)
    removeFromCart(item.id)
  }

  // Purchase trigger button — asks for an email (same as Login With Email) and
  // fires a purchase event with it as the userId. Not saved anywhere, just used
  // for this one event.
  const handlePurchase = () => {
    const email = window.prompt('Enter your email')
    if (!email) return

    try {
      if (!window.intempt) return
      window.intempt.record({
        eventTitle: 'purchase',
        userId: email,
        data: { total: totalPrice, itemCount: cartItems.length }
      })
      // Intempt's ready-made "Product ordered" event
      window.intempt.productOrdered(
        cartItems.map((item) => ({ productId: String(item.id), quantity: item.quantity }))
      )
      alert('Purchase event sent! Check Intempt dashboard.')
    } catch (err) {
      console.error('Intempt error:', err.message)
    }
  }

  // Task 3.5 — fire a rich event with user info
  const handleDemoRequest = () => {
    try {
      if (!window.intempt) return
      window.intempt.record({
        eventTitle: 'demo_requested',
        userId: 'onboarding-tester@yourcompany.com',
        userAttributes: { name: 'Onboarding Tester', role: 'New Hire' },
        data: { plan: 'growth', source: 'onboarding-exercise' }
      })
      alert('Demo requested! Check Intempt dashboard.')
    } catch (err) {
      console.error('Intempt error:', err.message)
    }
  }

  if (cartItems.length === 0) {
    return (
      <section>
        <h1 className="page-title">Your Cart</h1>
        <p className="status-text">Your cart is empty.</p>
        <Link to="/" className="btn">Continue Shopping</Link>
      </section>
    )
  }

  return (
    <section>
      <h1 className="page-title">Your Cart</h1>

      <div className="cart-list">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} className="cart-item-image" />

            <div className="cart-item-details">
              <h3>{item.name}</h3>
              <p className="product-price">${item.price.toFixed(2)}</p>
            </div>

            <div className="quantity-controls">
              <button className="qty-btn" onClick={() => handleMinus(item)}>-</button>
              <span className="qty-value">{item.quantity}</span>
              <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>

            <p className="cart-item-subtotal">${(item.price * item.quantity).toFixed(2)}</p>

            <button className="remove-btn" onClick={() => handleRemove(item)}>Remove</button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <span>Total:</span>
        <strong>${totalPrice.toFixed(2)}</strong>
      </div>

      <button className="btn" style={{ marginTop: '1rem' }} onClick={handlePurchase}>
        Purchase
      </button>

      {/* Task 3.5 — Request Demo button */}
      <button className="btn" style={{ marginTop: '1rem', marginLeft: '0.5rem' }} onClick={handleDemoRequest}>
        Request Demo
      </button>

      {/* SDK test form: checks the automatic "Change on" and "Submit on" events */}
      <form
        style={{ marginTop: '2rem', display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}
        onSubmit={(e) => {
          e.preventDefault()
          alert('Form sent!')
        }}
      >
        <input type="text" name="testName" placeholder="Your name" style={{ padding: '0.5rem' }} />
        <label>
          <input type="checkbox" name="testAgree" /> I agree
        </label>
        <button type="submit" className="btn">Send</button>
      </form>
    </section>
  )
}