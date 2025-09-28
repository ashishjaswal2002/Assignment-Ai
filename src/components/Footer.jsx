import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand">
            <span className="brand-logo">V</span>
            <span className="brand-text">Vedalex</span>
          </div>
          <p className="muted">Premium wellness & beauty, trusted by millions.</p>
          <div className="trust-badges-inline">
            <span>✔ Secure Payments</span>
            <span>✔ Easy Returns</span>
            <span>✔ Authentic Products</span>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <ul className="list">
            <li>
              <Link to="/products">Shop All</Link>
            </li>
            <li>
              <a href="#">About Us</a>
            </li>
            <li>
              <a href="#">Careers</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Support</h4>
          <ul className="list">
            <li>
              <a href="#">Help Center</a>
            </li>
            <li>
              <a href="#">Shipping</a>
            </li>
            <li>
              <a href="#">Returns</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p className="muted">© {new Date().getFullYear()} Vedalex. All rights reserved.</p>
      </div>
    </footer>
  )
}