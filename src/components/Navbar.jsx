import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const { openCart, totalItems } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    if (!isHome) {
      window.location.href = '/#' + id;
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="navbar">
      <div className="navbar__inner container">
        {/* Left Nav */}
        <nav className={`navbar__nav navbar__nav--left ${menuOpen ? 'navbar__nav--open' : ''}`}>
          <a href="#home" className="navbar__link" onClick={(e) => scrollToSection(e, 'home')}>Home</a>
          <a href="#about" className="navbar__link" onClick={(e) => scrollToSection(e, 'about')}>About</a>
        </nav>

        {/* Center Logo */}
        <Link to="/" className="navbar__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="navbar__logo-ornament">✦</div>
          <span className="navbar__logo-text">Afrin's Bangles Box</span>
          <div className="navbar__logo-tagline">Chittagong</div>
        </Link>

        {/* Right Nav */}
        <nav className={`navbar__nav navbar__nav--right ${menuOpen ? 'navbar__nav--open' : ''}`}>
          <a href="#products" className="navbar__link" onClick={(e) => scrollToSection(e, 'products')}>Collection</a>
          <a href="#contact" className="navbar__link" onClick={(e) => scrollToSection(e, 'contact')}>Contact</a>
          
          <button className="navbar__cart-btn" onClick={openCart} aria-label="Open cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            {totalItems > 0 && (
              <span className="navbar__cart-badge">{totalItems}</span>
            )}
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className={`navbar__toggle ${menuOpen ? 'navbar__toggle--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          id="menu-toggle"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="navbar__mobile-menu">
          <a href="#home" className="navbar__mobile-link" onClick={(e) => scrollToSection(e, 'home')}>Home</a>
          <a href="#about" className="navbar__mobile-link" onClick={(e) => scrollToSection(e, 'about')}>About</a>
          <a href="#products" className="navbar__mobile-link" onClick={(e) => scrollToSection(e, 'products')}>Collection</a>
          <a href="#contact" className="navbar__mobile-link" onClick={(e) => scrollToSection(e, 'contact')}>Contact</a>
          <button className="navbar__mobile-link" onClick={() => { openCart(); setMenuOpen(false); }}>
            Cart {totalItems > 0 && `(${totalItems})`}
          </button>
        </div>
      )}
    </header>
  );
}
