import Hero from '../components/Hero'
import TrustBadges from '../components/TrustBadges'
import Testimonials from '../components/Testimonials'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const featured = products.slice(0, 6)

  return (
    <div>
      <Hero />
      <TrustBadges />
      <section className="container">
        <div className="section-header">
          <h2>Featured Products</h2>
          <a className="link" href="/products">View all</a>
        </div>
        <div className="grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
      <Testimonials />
    </div>
  )
}