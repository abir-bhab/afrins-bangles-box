import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer__inner container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo-ornament">✦</div>
            <span className="footer__logo-text">Afrin's Bangles Box</span>
            <p className="footer__tagline">
              Crafting elegance, one piece at a time.<br />
              <em>Chittagong, Bangladesh</em>
            </p>
          </div>

          <div className="footer__links">
            <div className="footer__col">
              <h4 className="footer__col-title">Quick Links</h4>
              <a href="#home" className="footer__link">Home</a>
              <a href="#about" className="footer__link">About</a>
              <a href="#products" className="footer__link">Collection</a>
              <a href="#contact" className="footer__link">Contact</a>
            </div>
            <div className="footer__col">
              <h4 className="footer__col-title">Categories</h4>
              <Link to="/#products" className="footer__link">Handmade</Link>
              <Link to="/#products" className="footer__link">Readymade</Link>
              <Link to="/#products" className="footer__link">Bridal Sets</Link>
            </div>
            <div className="footer__col">
              <h4 className="footer__col-title">Follow Us</h4>
              <a href="#" className="footer__link">Facebook</a>
              <a href="#" className="footer__link">Instagram</a>
              <a href="#" className="footer__link">WhatsApp</a>
            </div>
          </div>
        </div>

        <div className="footer__divider"></div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {new Date().getFullYear()} Afrin's Bangles Box. All rights reserved.
          </p>
          <p className="footer__made">Made with ♥ in Chittagong</p>
        </div>
      </div>
    </footer>
  );
}
