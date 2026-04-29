import { useState } from 'react';
import useReveal from '../hooks/useReveal';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
  const ref = useReveal();

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(null), 4000);
    }, 1500);
  };

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className="contact__inner container">
        <div className="contact__info reveal">
          <span className="section-label">Get in Touch</span>
          <h2 className="section-title">Let's Create Something<br />Beautiful Together</h2>
          <div className="gold-divider"></div>
          <p className="section-subtitle">
            Have a custom design in mind? Want to place a bulk order?
            We'd love to hear from you.
          </p>

          <div className="contact__details">
            <div className="contact__detail">
              <span className="contact__detail-icon">◇</span>
              <div>
                <h4 className="contact__detail-title">Visit Us</h4>
                <p className="contact__detail-text">Chittagong, Bangladesh</p>
              </div>
            </div>
            <div className="contact__detail">
              <span className="contact__detail-icon">✉</span>
              <div>
                <h4 className="contact__detail-title">Email Us</h4>
                <p className="contact__detail-text">hello@afrinsbanglesbox.com</p>
              </div>
            </div>
            <div className="contact__detail">
              <span className="contact__detail-icon">✦</span>
              <div>
                <h4 className="contact__detail-title">Call Us</h4>
                <p className="contact__detail-text">+880 1641-999263</p>
              </div>
            </div>
          </div>
        </div>

        <form className="contact__form glass-card reveal reveal--delay-2" onSubmit={handleSubmit} id="contact-form">
          <div className="contact__form-group">
            <label htmlFor="contact-name" className="contact__label">Your Name</label>
            <input type="text" id="contact-name" name="name" className="contact__input" placeholder="Enter your name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="contact__form-group">
            <label htmlFor="contact-email" className="contact__label">Email Address</label>
            <input type="email" id="contact-email" name="email" className="contact__input" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
          </div>
          <div className="contact__form-group">
            <label htmlFor="contact-message" className="contact__label">Your Message</label>
            <textarea id="contact-message" name="message" className="contact__input contact__textarea" placeholder="Tell us about your dream jewelry..." rows="5" value={form.message} onChange={handleChange} required />
          </div>
          <button type="submit" className={`contact__submit ${status === 'sending' ? 'contact__submit--sending' : ''}`} disabled={status === 'sending'} id="contact-submit-btn">
            {status === 'sending' ? 'Sending...' : status === 'sent' ? '✓ Message Sent!' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
}
