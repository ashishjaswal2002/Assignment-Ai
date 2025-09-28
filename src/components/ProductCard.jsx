import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="card-image">
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      <div className="card-body">
        <Link to={`/products/${product.id}`} className="card-title">
          {product.name}
        </Link>
        <p className="muted">{product.category}</p>
        <div className="price-rating">
          <span className="price">₹{product.price}</span>
          <span className="rating">⭐ {product.rating}</span>
        </div>
        <div className="card-actions">
          <Link to={`/products/${product.id}`} className="btn btn-ghost btn-sm">
            View Details
          </Link>
          <button className="btn btn-primary btn-sm" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}