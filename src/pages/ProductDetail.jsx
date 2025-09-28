import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => String(p.id) === String(id))
  const { addToCart } = useCart()

  if (!product) {
    return (
      <div className="container">
        <p>Product not found.</p>
        <Link className="btn btn-primary" to="/products">Back to products</Link>
      </div>
    )
  }

  return (
    <div className="container product-detail">
      <div className="detail-grid">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="detail-info">
          <h1>{product.name}</h1>
          <p className="muted">{product.category}</p>
          <div className="price-rating">
            <span className="price">₹{product.price}</span>
            <span className="rating">⭐ {product.rating} ({product.reviews})</span>
          </div>
          <p className="desc">{product.description}</p>
          <div className="actions">
            <button className="btn btn-primary" onClick={() => addToCart(product)}>
              Add to Cart
            </button>
            <Link className="btn btn-ghost" to="/checkout">Go to Checkout</Link>
          </div>
          <ul className="tags">
            {product.tags.map((t) => (
              <li key={t} className="tag">#{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}