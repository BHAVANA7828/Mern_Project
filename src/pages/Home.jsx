import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import './Home.css'

function Home() {
  const featuredProducts = products.slice(0, 4)

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to ShopHub</h1>
          <p>Discover amazing products at unbeatable prices</p>
          <Link to="/shop" className="cta-button">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <div className="feature-icon">🚚</div>
          <h3>Free Shipping</h3>
          <p>On orders over $50</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💳</div>
          <h3>Secure Payment</h3>
          <p>100% secure transactions</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔄</div>
          <h3>Easy Returns</h3>
          <p>30-day return policy</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">⭐</div>
          <h3>Quality Products</h3>
          <p>Premium quality guaranteed</p>
        </div>
      </section>

      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="products-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="view-all-container">
          <Link to="/shop" className="view-all-link">
            View All Products →
          </Link>
        </div>
      </section>

      <section className="categories-section">
        <h2>Shop by Category</h2>
        <div className="categories-grid">
          <Link to="/shop?category=Electronics" className="category-card">
            <div className="category-icon">💻</div>
            <h3>Electronics</h3>
          </Link>
          <Link to="/shop?category=Accessories" className="category-card">
            <div className="category-icon">👜</div>
            <h3>Accessories</h3>
          </Link>
          <Link to="/shop?category=Footwear" className="category-card">
            <div className="category-icon">👟</div>
            <h3>Footwear</h3>
          </Link>
          <Link to="/shop?category=Home & Kitchen" className="category-card">
            <div className="category-icon">🏠</div>
            <h3>Home & Kitchen</h3>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home