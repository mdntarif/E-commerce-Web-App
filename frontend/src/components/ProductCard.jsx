import { useCart } from "../context/CartContext.jsx"

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart(product)

    try {
      if (!window.intempt) return
      window.intempt.track({
        eventTitle: 'button_clicked',
        data: { buttonName: 'add-to-cart', productName: product.name, price: product.price }
      })
      window.intempt.productAdd({
        productId: String(product.id),
        quantity: 1
      })
    } catch (err) {
      console.error('Intempt error:', err.message)
    }
  }

  const handleView = () => {
    try {
      if (!window.intempt) return
      window.intempt.productView(String(product.id))
    } catch (err) {
      console.error('Intempt error:', err.message)
    }
  }

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" onClick={handleView} style={{ cursor: 'pointer' }} />
      <div className="product-info">
        <h3 className="product-name" onClick={handleView} style={{ cursor: 'pointer' }}>{product.name}</h3>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <button className="btn" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  )
}