import { useState } from 'react';
import { Link } from 'react-router-dom';
import products from '../data/products';
import useReveal from '../hooks/useReveal';
import { useCart } from '../context/CartContext';
import './Products.css';

const categories = ['All', ...new Set(products.map(p => p.category))];

export default function Products() {
  const [active, setActive] = useState('All');
  const ref = useReveal(0.08);
  const { addItem } = useCart();

  const filtered = active === 'All'
    ? products
    : products.filter(p => p.category === active);

  return (
    <section className="products" id="products" ref={ref}>
      <div className="products__inner container">
        <div className="products__header reveal">
          <span className="section-label">Our Collection</span>
          <h2 className="section-title">Featured Jewelry</h2>
          <div className="gold-divider" style={{ margin: '12px auto 16px' }}></div>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Each piece is a testament to timeless beauty and masterful craftsmanship.
          </p>
        </div>

        <div className="products__filters reveal reveal--delay-1">
          {categories.map(cat => (
            <button
              key={cat}
              className={`products__filter ${active === cat ? 'products__filter--active' : ''}`}
              onClick={() => setActive(cat)}
              id={`filter-${cat.toLowerCase()}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="products__grid">
          {filtered.map((product, idx) => (
            <article
              className="product-card glass-card reveal"
              key={product.id}
              style={{ transitionDelay: `${0.05 * idx}s` }}
              id={`product-${product.id}`}
            >
              <Link to={`/product/${product.id}`} className="product-card__link">
                <div className="product-card__image-wrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-card__image"
                    loading="lazy"
                  />
                  {product.tag && (
                    <span className="product-card__tag">{product.tag}</span>
                  )}
                </div>
              </Link>

              <div className="product-card__body">
                <span className="product-card__category">{product.category}</span>
                <Link to={`/product/${product.id}`} className="product-card__name-link">
                  <h3 className="product-card__name">{product.name}</h3>
                </Link>
                <p className="product-card__desc">{product.description}</p>
                <div className="product-card__footer">
                  <span className="product-card__price">৳ {product.price} BDT</span>
                  <button
                    onClick={() => addItem(product)}
                    className="product-card__add-btn"
                    id={`add-${product.id}`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                    Add to Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
