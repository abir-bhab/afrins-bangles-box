import useReveal from '../hooks/useReveal';
import './About.css';

export default function About() {
  const ref = useReveal();

  return (
    <section className="about" id="about" ref={ref}>
      <div className="about__inner container">
        <div className="about__content reveal">
          <span className="section-label">Our Story</span>
          <h2 className="section-title">Crafted with Passion,<br />Worn with Pride</h2>
          <div className="gold-divider"></div>
          <p className="about__text">
            At <strong>Afrin's Bangles Box</strong>, every piece tells a story. From our
            atelier in Chittagong, we blend generations of South Asian craftsmanship with
            contemporary elegance to create bangles that are as unique as you are.
          </p>
          <p className="about__text">
            Each creation passes through the hands of skilled artisans who pour their heart
            into every detail — from the initial sketch to the final polish.
          </p>

          <div className="about__features">
            <div className="about__feature glass-card">
              <span className="about__feature-icon">✦</span>
              <h3 className="about__feature-title">Premium Quality</h3>
              <p className="about__feature-text">Only the finest materials sourced with care</p>
            </div>
            <div className="about__feature glass-card">
              <span className="about__feature-icon">♡</span>
              <h3 className="about__feature-title">Made with Love</h3>
              <p className="about__feature-text">Every piece carries the artisan's dedication</p>
            </div>
            <div className="about__feature glass-card">
              <span className="about__feature-icon">◇</span>
              <h3 className="about__feature-title">Timeless Design</h3>
              <p className="about__feature-text">Styles that transcend fleeting trends</p>
            </div>
          </div>
        </div>

        <div className="about__visual reveal reveal--delay-2">
          <div className="about__visual-frame glass-card">
            <img
              src="/images/bangle_4.jpeg"
              alt="Exquisite jewelry from Afrin's Bangles Box"
              className="about__visual-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
