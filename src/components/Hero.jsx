import { useEffect, useRef } from 'react';
import './Hero.css';

export default function Hero() {
  const contentRef = useRef(null);

  useEffect(() => {
    // Hero is above the fold — reveal immediately on mount
    const timer = setTimeout(() => {
      if (contentRef.current) {
        contentRef.current.classList.add('hero__content--visible');
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      <div className="hero__bg">
        <img src="/images/bangle_1.jpeg" alt="" className="hero__bg-img" />
        <div className="hero__overlay"></div>
      </div>

      <div className="hero__content container" ref={contentRef}>
        <div className="hero__badge hero__anim hero__anim--1">✦ Handcrafted in Chittagong</div>

        <h1 className="hero__title hero__anim hero__anim--2">
          Where Elegance<br />
          Meets <em>Artistry</em>
        </h1>

        <p className="hero__subtitle hero__anim hero__anim--3">
          Discover exquisite handmade and readymade bangles — each piece a
          celebration of timeless craftsmanship and your unique style.
        </p>

        <div className="hero__actions hero__anim hero__anim--4">
          <button className="hero__btn hero__btn--primary" onClick={() => scrollTo('products')} id="explore-btn">
            <span>Explore Collection</span>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="hero__btn hero__btn--ghost" onClick={() => scrollTo('contact')} id="touch-btn">
            Get in Touch
          </button>
        </div>
      </div>

      <div className="hero__scroll-cue">
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  );
}
