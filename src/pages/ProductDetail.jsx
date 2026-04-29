import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import products from '../data/products';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

const SIZES = ['2.2', '2.3', '2.4', '2.5', '2.6', '2.7', '2.8', '2.9', '2.10'];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === Number(id));
  const { addItem } = useCart();

  const [selectedSize, setSelectedSize] = useState('2.4');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!product) {
    return (
      <div className="detail-404">
        <div className="detail-404__inner container">
          <h2>Product not found</h2>
          <Link to="/" className="detail-404__link">← Back to Collection</Link>
        </div>
      </div>
    );
  }

  const total = product.price * quantity;

  // Related products (same category, excluding current)
  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="detail">
      {/* Breadcrumb */}
      <div className="detail__breadcrumb container">
        <Link to="/" className="detail__breadcrumb-link">Home</Link>
        <span className="detail__breadcrumb-sep">✦</span>
        <Link to="/#products" className="detail__breadcrumb-link">Collection</Link>
        <span className="detail__breadcrumb-sep">✦</span>
        <span className="detail__breadcrumb-current">{product.name}</span>
      </div>

      {/* Main Content */}
      <div className="detail__main container">
        {/* Image Gallery */}
        <div className="detail__gallery">
          <div className="detail__gallery-main glass-card">
            <img src={product.image} alt={product.name} className="detail__gallery-img" />
            {product.tag && <span className="detail__tag">{product.tag}</span>}
          </div>
        </div>

        {/* Product Info */}
        <div className="detail__info">
          <span className="detail__category">{product.category}</span>
          <h1 className="detail__name">{product.name}</h1>
          <div className="detail__price-row">
            <span className="detail__price">৳ {product.price} BDT</span>
            <span className="detail__price-note">Inclusive of all taxes</span>
          </div>

          <div className="detail__divider"></div>

          <p className="detail__description">{product.description}</p>

          {/* Size Selector */}
          <div className="detail__option">
            <label className="detail__option-label">Size (inches)</label>
            <div className="detail__sizes">
              {SIZES.map(size => (
                <button
                  key={size}
                  className={`detail__size ${selectedSize === size ? 'detail__size--active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="detail__option">
            <label className="detail__option-label">Quantity</label>
            <div className="detail__quantity">
              <button className="detail__qty-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
              <span className="detail__qty-value">{quantity}</span>
              <button className="detail__qty-btn" onClick={() => setQuantity(q => Math.min(10, q + 1))}>+</button>
            </div>
          </div>

          {/* Total */}
          <div className="detail__total">
            <span className="detail__total-label">Total</span>
            <span className="detail__total-price">৳ {total} BDT</span>
          </div>

          {/* Craftsmanship */}
          <div className="detail__craft glass-card">
            <h3 className="detail__craft-title">✦ Craftsmanship</h3>
            <p className="detail__craft-text">{product.craftsmanship}</p>
          </div>

          {/* Add to Cart CTA */}
          <button 
            className="detail__add-btn" 
            onClick={() => addItem(product, quantity)}
            id="detail-add-btn"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
            Add to Cart
          </button>

          <button className="detail__back" onClick={() => navigate('/')}>
            ← Back to Collection
          </button>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="detail__related container">
          <h2 className="detail__related-title">You May Also Like</h2>
          <div className="detail__related-grid">
            {related.map(item => (
              <Link to={`/product/${item.id}`} key={item.id} className="detail__related-card glass-card">
                <img src={item.image} alt={item.name} className="detail__related-img" />
                <div className="detail__related-body">
                  <h3 className="detail__related-name">{item.name}</h3>
                  <span className="detail__related-price">৳ {item.price} BDT</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
