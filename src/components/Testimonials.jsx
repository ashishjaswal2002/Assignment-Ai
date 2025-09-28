      
      export default function Testimonials() {
  const items = [
    {
      name: 'Anita, 42',
      text: 'The serum is a game-changer. My skin feels youthful again.',
    },
    {
      name: 'Rahul, 28',
      text: 'Love the tea—calming and perfect for late work nights.',
    },
    {
      name: 'Meera, 35',
      text: 'Checkout was smooth and delivery was fast. Trustworthy brand!',
    },
  ]

  return (
    <section className="testimonials container">
      <h2>Customer Reviews</h2>
      <div className="grid-3">
        {items.map((t) => (
          <div className="testimonial" key={t.name}>
            <div className="stars">★★★★★</div>
            <p>“{t.text}”</p>
            <span className="muted">{t.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}