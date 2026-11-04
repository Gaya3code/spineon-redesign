import { useMemo, useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'Smart Ortho Pro Mattress', type: 'Orthopaedic', firmness: 'Medium Firm', price: 11975, oldPrice: 17389, rating: 4.8, reviews: '1.3K', image: 'https://spineonmattress.com/wp-content/uploads/2025/11/Mask-group.png' },
  { id: 2, name: 'Spine Luxury Natural Latex', type: 'Latex', firmness: 'Medium Soft', price: 16450, oldPrice: 21900, rating: 4.7, reviews: '842', image: 'https://spineonmattress.com/wp-content/uploads/2025/11/Mask-group-1.png' },
  { id: 3, name: 'Active Bond Rebonded Foam', type: 'Foam', firmness: 'Firm', price: 8990, oldPrice: 12990, rating: 4.6, reviews: '618', image: 'https://spineonmattress.com/wp-content/uploads/2025/11/A2Asset-2-1.png' },
  { id: 4, name: 'Comfort Spring Mattress', type: 'Spring', firmness: 'Medium Firm', price: 14200, oldPrice: 19800, rating: 4.5, reviews: '506', image: 'https://spineonmattress.com/wp-content/uploads/2025/11/Screenshot_2024-12-24_at_1.22.04_PM-removebg-preview-1-1024x675.png' },
  { id: 5, name: 'Cloudsoft Dual Comfort', type: 'Dual Sided', firmness: 'Soft', price: 12750, oldPrice: 16900, rating: 4.7, reviews: '394', image: 'https://spineonmattress.com/wp-content/uploads/2025/11/Mask-group.png' },
  { id: 6, name: 'Premium Coir Wellness', type: 'Coir', firmness: 'Extra Firm', price: 10200, oldPrice: 14400, rating: 4.4, reviews: '287', image: 'https://spineonmattress.com/wp-content/uploads/2025/11/Mask-group-1.png' },
]

const filters = {
  Types: ['All', 'Latex', 'Coir', 'Foam', 'Orthopaedic', 'Spring', 'Dual Sided'],
  Size: ['All', 'Single', 'Double', 'Queen', 'King'],
}

function formatPrice(value) {
  return `₹${value.toLocaleString('en-IN')}`
}

function App() {
  const [selectedType, setSelectedType] = useState('All')
  const [selectedSize, setSelectedSize] = useState('All')
  const [sort, setSort] = useState('Bestselling')
  const [wishlisted, setWishlisted] = useState([])
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [firmness, setFirmness] = useState('All')
  const [pointer, setPointer] = useState({ x: 50, y: 50 })

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) => selectedType === 'All' || product.type === selectedType)
    result = result.filter((product) => firmness === 'All' || product.firmness === firmness)
    if (sort === 'Price Low to High') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'Price High to Low') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'Customer Rating') result = [...result].sort((a, b) => b.rating - a.rating)
    return result
  }, [selectedType, firmness, sort])

  const toggleWishlist = (id) => {
    setWishlisted((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  return (
    <div className="site-shell">
      <header>
        <div className="offer-bar">Free delivery on every mattress · 10-year warranty · 30-night trial</div>
        <div className="nav-bar">
          <button className="mobile-menu" aria-label="Open menu">☰</button>
          <a className="brand" href="/" aria-label="SpineOn home">
            <span className="brand-mark">S</span>
            <span>SPINE<span>ON</span></span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#mattresses">Mattresses</a>
            <a href="#mattresses">Pillows</a>
            <a href="#mattresses">Bedsheets</a>
            <a href="#about-us">About us</a>
          </nav>
          <div className="nav-actions">
            <button aria-label="Search" className="icon-button">⌕</button>
            <button aria-label="Account" className="icon-button">♙</button>
            <button aria-label="Wishlist" className="icon-button">♡<span className="count">{wishlisted.length}</span></button>
            <button aria-label="Cart" className="icon-button">▢<span className="count">0</span></button>
          </div>
        </div>
      </header>

      <main>
        <section
          className="landing-hero"
          onMouseMove={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect()
            setPointer({
              x: ((event.clientX - bounds.left) / bounds.width) * 100,
              y: ((event.clientY - bounds.top) / bounds.height) * 100,
            })
          }}
          style={{ '--pointer-x': `${pointer.x}%`, '--pointer-y': `${pointer.y}%` }}
        >
          <div className="hero-noise"></div>
          <div className="hero-kicker"><span>01</span><i></i><span>Spine science, reimagined</span></div>
          <div className="hero-title-wrap">
            <p>Meet the mattress that moves</p>
            <h1><span>WITH</span><strong>YOUR</strong><em>BODY</em></h1>
          </div>
          <div className="hero-mattress" aria-hidden="true">
            <div className="mattress-shadow"></div>
            <img src="https://spineonmattress.com/wp-content/uploads/2025/11/Mask-group.png" alt="" />
            <div className="mattress-ring ring-one"></div>
            <div className="mattress-ring ring-two"></div>
          </div>
          <div className="hero-spec spec-support"><span>01</span><div><strong>Adaptive support</strong><small>Pressure mapped comfort</small></div></div>
          <div className="hero-spec spec-breathe"><span>02</span><div><strong>Airflow core</strong><small>Cooler from dusk to dawn</small></div></div>
          <a className="hero-discover" href="#mattresses"><span>Discover your mattress</span><i>↗</i></a>
          <div className="hero-scroll"><span>Scroll to explore</span><i></i></div>
        </section>

        <section className="motion-proof" aria-label="SpineOn sleep confidence">
          <div><strong>80+</strong><span>Years of sleep expertise</span></div>
          <div><strong>5,000+</strong><span>Retail touchpoints</span></div>
          <div><strong>10M</strong><span>Rested families</span></div>
          <div><strong>30</strong><span>Nights to decide</span></div>
        </section>

        <section className="sleep-story">
          <div className="story-heading">
            <p>Engineered comfort</p>
            <h2>Wake up on<br /><em>your best side.</em></h2>
          </div>
          <div className="story-stage">
            <div className="story-orbit"><span></span></div>
            <img src="https://spineonmattress.com/wp-content/uploads/2025/11/Mask-group-1.png" alt="SpineOn premium mattress" />
            <div className="story-tag tag-one"><span>A</span><p><strong>Aligned</strong><small>Spinal comfort zone</small></p></div>
            <div className="story-tag tag-two"><span>B</span><p><strong>Breathable</strong><small>Cool comfort layers</small></p></div>
          </div>
        </section>

        <div className="trust-marquee" aria-label="SpineOn sleep benefits">
          <div className="trust-track">
            <span>Spinal alignment</span><i>◆</i><span>10-year warranty</span><i>◆</i><span>Free delivery</span><i>◆</i><span>30-night trial</span><i>◆</i><span>Spinal alignment</span><i>◆</i><span>10-year warranty</span>
          </div>
        </div>

        <div className="category-strip" id="mattresses">
          <div className="category-label">Types:</div>
          <div className="category-options">
            {filters.Types.map((type) => (
              <button key={type} className={selectedType === type ? 'active' : ''} onClick={() => setSelectedType(type)}>{type}</button>
            ))}
          </div>
        </div>

        <div className="collection-tools">
          <div className="size-options">
            <span>Size:</span>
            {filters.Size.map((size) => (
              <button key={size} className={selectedSize === size ? 'active' : ''} onClick={() => setSelectedSize(size)}>{size}</button>
            ))}
          </div>
          <button className="mobile-filter-button" onClick={() => setFiltersOpen(true)}>Filter products</button>
        </div>

        <div className="catalog-layout">
          <aside className={filtersOpen ? 'filters open' : 'filters'}>
            <div className="filter-heading">
              <h2>Filter by</h2>
              <button className="close-filters" onClick={() => setFiltersOpen(false)}>×</button>
            </div>
            <div className="filter-group">
              <h3>Price Range</h3>
              <div className="price-range"><span>₹0</span><span>₹25,000</span></div>
              <input aria-label="Maximum price" type="range" min="0" max="25000" defaultValue="25000" />
            </div>
            <div className="filter-group">
              <h3>Height</h3>
              <div className="choice-grid">
                {['All', '4 in', '5 in', '6 in', '8 in', '10 in'].map((option) => <button key={option}>{option}</button>)}
              </div>
            </div>
            <div className="filter-group">
              <h3>Firmness</h3>
              {['All', 'Extra Firm', 'Firm', 'Medium Firm', 'Medium Soft', 'Soft'].map((option) => (
                <label className="check-row" key={option}>
                  <input type="radio" name="firmness" checked={firmness === option} onChange={() => setFirmness(option)} />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </aside>

          <section className="products-area">
            <div className="product-toolbar">
              <h2>{visibleProducts.length} products</h2>
              <label>Sort by: {' '}
                <select value={sort} onChange={(event) => setSort(event.target.value)}>
                  <option>Bestselling</option>
                  <option>Price Low to High</option>
                  <option>Price High to Low</option>
                  <option>Customer Rating</option>
                </select>
              </label>
            </div>

            <div className="product-grid">
              {visibleProducts.map((product) => {
                const discount = Math.round((1 - product.price / product.oldPrice) * 100)
                return (
                  <article className="product-card" key={product.id}>
                    <div className="product-media">
                      <span className="discount-badge">{discount}% OFF</span>
                      <button className={wishlisted.includes(product.id) ? 'wishlist active' : 'wishlist'} aria-label={`Add ${product.name} to wishlist`} onClick={() => toggleWishlist(product.id)}>
                        {wishlisted.includes(product.id) ? '♥' : '♡'}
                      </button>
                      <img src={product.image} alt={product.name} />
                      <div className="rating"><strong>{product.rating}</strong> ★ <span>| {product.reviews}</span></div>
                    </div>
                    <div className="product-info">
                      <p className="product-type">{product.type}</p>
                      <h3>{product.name}</h3>
                      <div className="price-row"><strong>{formatPrice(product.price)}</strong><del>{formatPrice(product.oldPrice)}</del><span>{discount}% off</span></div>
                      <ul><li>{product.firmness} support</li><li>10-year warranty</li></ul>
                      <button className="view-button">View mattress</button>
                      <div className="size-row">{['Single', 'Double', 'Queen', 'King'].map((size) => <button key={size} className={selectedSize === size ? 'active' : ''}>{size}</button>)}</div>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        </div>
      </main>
      <footer id="about-us" className="site-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="/" aria-label="SpineOn home">
              <span className="brand-mark">S</span>
              <span>SPINE<span>ON</span></span>
            </a>
            <p>Premium mattresses designed for spinal alignment, lasting comfort, and healthier sleep.</p>
          </div>
          <div>
            <h2>Shop</h2>
            <a href="#mattresses">Mattresses</a>
            <a href="#mattresses">Pillows</a>
            <a href="#mattresses">Bedsheets</a>
          </div>
          <div>
            <h2>Company</h2>
            <a href="#about-us">About us</a>
            <a href="#about-us">Contact us</a>
            <a href="#mattresses">Store finder</a>
          </div>
          <div>
            <h2>Contact</h2>
            <a href="tel:+918977043466">8977043466</a>
            <a href="mailto:Taraafoam.444@gmail.com">Taraafoam.444@gmail.com</a>
            <p>Visakhapatnam, Andhra Pradesh</p>
          </div>
        </div>
        <div className="footer-bottom"><span>© 2026 SpineOn Mattress</span><span>8 decades of sleep expertise</span></div>
      </footer>
    </div>
  )
}

export default App
