import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1>
            Premium Wellness & Beauty
            <span className="accent"> Trusted by Millions</span>
          </h1>
          <p className="subtext">
            Modern formulas rooted in tradition. Discover products crafted for
            both youthful glow and lasting wellness.
          </p>
          <div className="hero-cta">
            <Link to="/products" className="btn btn-primary">
              Shop Now
            </Link>
            <Link to="/products" className="btn btn-ghost">
              Explore Collections
            </Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="blob" />
          <div className="blob small" />
        </div>
      </div>
    </section>
  )
}