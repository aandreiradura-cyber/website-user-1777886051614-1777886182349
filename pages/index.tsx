```jsx
import Head from 'next/head';
import { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('home');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your inquiry. We will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Head>
        <title>TA Dentist | Premier Dental Care</title>
        <meta name="description" content="TA Dentist - Elite dental care services" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="page">
        {/* Navigation */}
        <nav className="nav">
          <div className="nav-container">
            <div className="logo">
              <span className="logo-mark">TA</span>
              <span className="logo-text">DENTIST</span>
            </div>
            <ul className="nav-links">
              <li><button onClick={() => setActiveTab('home')} className={activeTab === 'home' ? 'active' : ''}>Home</button></li>
              <li><button onClick={() => setActiveTab('about')} className={activeTab === 'about' ? 'active' : ''}>About</button></li>
              <li><button onClick={() => setActiveTab('services')} className={activeTab === 'services' ? 'active' : ''}>Services</button></li>
              <li><button onClick={() => setActiveTab('contact')} className={activeTab === 'contact' ? 'active' : ''}>Contact</button></li>
            </ul>
            <button className="cta-btn" onClick={() => setActiveTab('contact')}>Book Appointment</button>
          </div>
        </nav>

        {/* Home Section */}
        {activeTab === 'home' && (
          <>
            <section className="hero">
              <div className="hero-content">
                <span className="eyebrow">EXCELLENCE IN DENTAL CARE</span>
                <h1>Your Smile,<br/><span className="accent">Refined</span></h1>
                <p>At TA Dentist, we blend artistry with science to deliver exceptional dental care tailored for the discerning patient.</p>
                <div className="hero-buttons">
                  <button className="btn-primary" onClick={() => setActiveTab('contact')}>Schedule Consultation</button>
                  <button className="btn-secondary" onClick={() => setActiveTab('services')}>Explore Services</button>
                </div>
              </div>
              <div className="hero-image">
                <div className="image-overlay"></div>
              </div>
            </section>

            <section className="features">
              <div className="container">
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-number">01</div>
                    <h3>Advanced Technology</h3>
                    <p>State-of-the-art equipment delivering precise, comfortable treatments.</p>
                  </div>
                  <div className="feature-card">
                    <div className="feature-number">02</div>
                    <h3>Expert Practitioners</h3>
                    <p>Board-certified specialists with decades of combined experience.</p>
                  </div>
                  <div className="feature-card">
                    <div className="feature-number">03</div>
                    <h3>Personalized Care</h3>
                    <p>Bespoke treatment plans designed around your unique needs.</p>
                  </div>
                  <div className="feature-card">
                    <div className="feature-number">04</div>
                    <h3>Luxurious Comfort</h3>
                    <p>An environment crafted to ensure absolute relaxation throughout your visit.</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="testimonial-section">
              <div className="container">
                <div className="testimonial">
                  <p className="quote">"TA Dentist has redefined what dental care should be. The attention to detail and level of professionalism is unmatched."</p>
                  <div className="author">
                    <span className="author-name">Margaret Whitfield</span>
                    <span className="author-title">Patient since 2018</span>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* About Section */}
        {activeTab === 'about' && (
          <section className="about-section">
            <div className="container">
              <div className="about-header">
                <span className="eyebrow">OUR PRACTICE</span>
                <h2>Distinguished Dental Care<br/>Since 2005</h2>
              </div>
              <div className="about-grid">
                <div className="about-text">
                  <p className="lead">TA Dentist represents the pinnacle of modern dental practice, where time-honored craftsmanship meets cutting-edge innovation.</p>
                  <p>Founded with a singular vision—to provide an unparalleled standard of dental care—our practice has become a trusted destination for patients who value precision, discretion, and lasting results.</p>
                  <p>Every aspect of our practice has been thoughtfully designed to elevate your experience, from the moment you arrive at our refined reception to the personalized follow-up care that ensures your continued wellness.</p>
                </div>
                <div className="about-stats">
                  <div className="stat">
                    <span className="stat-number">20+</span>
                    <span className="stat-label">Years of Excellence</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">15K+</span>
                    <span className="stat-label">Satisfied Patients</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">98%</span>
                    <span className="stat-label">Patient Retention</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">12</span>
                    <span className="stat-label">Specialists On Staff</span>
                  </div>
                </div>
              </div>

              <div className="team-section">
                <h3>Our Distinguished Team</h3>
                <div className="team-grid">
                  <div className="team-member">
                    <div className="team-image"></div>
                    <h4>Dr. Thomas Anderson</h4>
                    <span>Founder & Chief Dental Surgeon</span>
                    <p>Harvard School of Dental Medicine, 25 years of practice</p>
                  </div>
                  <div className="team-member">
                    <div className="team-image"></div>
                    <h4>Dr. Elena Rossi</h4>
                    <span>Cosmetic Dentistry Specialist</span>
                    <p>NYU College of Dentistry, expert in smile design</p>
                  </div>
                  <div className="team-member">
                    <div className="team-image"></div>
                    <h4>Dr. James Morrison</h4>
                    <span>Orthodontic Specialist</span>
                    <p>UCLA School of Dentistry, advanced orthodontic care</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Services Section */}
        {activeTab === 'services' && (
          <section className="services-section">
            <div className="container">
              <div className="section-header">
                <span className="eyebrow">OUR SERVICES</span>
                <h2>Comprehensive Dental Excellence</h2>
                <p>From routine care to advanced cosmetic procedures, we offer a complete spectrum of dental services.</p>
              </div>
              <div className="services-grid">
                <div className="service-card">
                  <span className="service-num">I</span>
                  <h3>Cosmetic Dentistry</h3>
                  <p>Transform your smile with veneers, professional whitening, and bespoke aesthetic treatments.</p>
                </div>
                <div className="service-card">
                  <span className="service-num">II</span>
                  <h3>Dental Implants</h3>
                  <p>Permanent, natural-looking tooth replacement using premium titanium implant systems.</p>
                </div>
                <div className="service-card">
                  <span className="service-num">III</span>
                  <h3>Orthodontics</h3>
                  <p>Discreet alignment solutions including invisible aligners and lingual braces.</p>
                </div>
                <div className="service-card">
                  <span className="service-num">IV</span>
                  <h3>Preventive Care</h3>
                  <p>Comprehensive examinations and hygiene programs to maintain optimal oral health.</p>
                </div>
                <div className="service-card">
                  <span className="service-num">V</span>
                  <h3>Restorative Dentistry</h3>
                  <p>Crowns, bridges, and full-mouth reconstructions crafted with precision artistry.</p>
                </div>
                <div className="service-card">
                  <span className="service-num">VI</span>
                  <h3>Pediatric Dentistry</h3>
                  <p>Gentle, specialized care for our youngest patients in a welcoming environment.</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Contact Section */}
        {activeTab === 'contact' && (
          <section className="contact-section">
            <div className="container">
              <div className="section-header">
                <span className="eyebrow">GET IN TOUCH</span>
                <h2>Begin Your Journey<br/>To a Refined Smile</h2>
              </div>
              <div className="contact-grid">
                <div className="contact-info">
                  <div className="info-block">
                    <h4>Visit Us</h4>
                    <p>1250 Park Avenue<br/>Suite 800<br/>New York, NY 10128</p>
                  </div>
                  <div className="info-block">
                    <h4>Contact</h4>
                    <p>Phone: (212) 555-0100<br/>Email: contact@tadentist.com</p>
                  </div>
                  <div className="info-block">
                    <h4>Hours</h4>
                    <p>Monday – Friday: 8:00 – 18:00<br/>Saturday: 9:00 – 14:00<br/>Sunday: By appointment</p>
                  </div>
                </div>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
                    <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
                  </div>
                  <div className="form-row">
                    <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
                    <select name="service" value={formData.service} onChange={handleChange} required>
                      <option value="">Select Service</option>
                      <option value="cosmetic">Cosmetic Dentistry</option>
                      <option value="implants">Dental Implants</option>
                      <option value="orthodontics">Orthodontics</option>
                      <option value="preventive">Preventive Care</option>
                      <option value="restorative">Restorative Dentistry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <textarea name="message" placeholder="Your Message" rows="6" value={formData.message} onChange={handleChange}></textarea>
                  <button type="submit" className="btn-primary">Send Inquiry</button>
                </form>
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="footer">
          <div className="container">
            <div className="footer-content">
              <div className="footer-brand">
                <div className="logo">
                  <span className="logo-mark">TA</span>
                  <span className="logo-text">DENTIST</span>
                </div>
                <p>Excellence in dental care, redefined.</p>
              </div>
              <div className="footer-links">
                <h5>Practice</h5>
                <button onClick={() => setActiveTab('about')}>About Us</button>
                <button onClick={() => setActiveTab('services')}>Services</button>
                <button onClick={() => setActiveTab('contact')}>Contact</button>
              </div>
              <div className="footer-links">
                <h5>Contact</h5>
                <p>1250 Park Avenue<br/>New York, NY 10128</p>
                <p>(212) 555-0100</p>
              </div>
            </div>
            <div className="footer-bottom">
              <p>© 2024 TA Dentist. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>

      <style jsx global>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          font-family: 'Georgia', 'Times New Roman', serif;
          color: #1a1a1a;
          background: #fafaf7;
          line-height: 1.6;
        }
        button { font-family: inherit; cursor: pointer; border: none; background: none; }
      `}</style>

      <style jsx>{`
        .page { min-height: 100vh; }
        .container { max-width: 1280px; margin: 0 auto; padding: 0 2rem; }

        .nav {
          position: sticky;
          top: 0;
          background: rgba(250, 250, 247, 0.97);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid #e8e4d8;
          z-index: 100;
        }
        .nav-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 1.5rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .logo-mark {
          width: 42px;
          height: 42px;
          background: #1a1a1a;
          color: #d4af37;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          letter-spacing: 1px;
          font-family: 'Georgia', serif;
        }
        .logo-text {
          font-size: 1.1rem;
          letter-spacing: 4px;
          color: #1a1a1a;
          font-weight: 600;
        }
        .nav-links {
          display: flex;
          list-style: none;
          gap: 2.5rem;
        }
        .nav-links button {
          font-size: 0.875rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #555;
          font-family: 'Helvetica', sans-serif;
          font-weight: 500;
          transition: color 0.3s;
          position: relative;
          padding: 0.5rem 0;
        }
        .nav-links button:hover, .nav-links button.active {
          color: #1a1a1a;
        }
        .nav-links button.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: #d4af37;
        }
        .cta-btn {
          background: #1a1a1a;
          color: #fafaf7;
          padding: 0.875rem 1.75rem;
          font-size: 0.8rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-family: 'Helvetica', sans-serif;
          font-weight: 500;
          transition: all 0.3s;
        }
        .cta-btn:hover {
          background: #d4af37;
          color: #1a1a1a;
        }

        .hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 90vh;
          align-items: center;
        }
        .hero-content {
          padding: 4rem 4rem 4rem 6rem;
        }
        .eyebrow {
          font-family: 'Helvetica', sans-serif;
          font-size: 0.75rem;
          letter-spacing: 4px;
          color: #8a7a4a;
          text-transform: uppercase;
          font-weight: 500;
        }
        .hero-content h1 {
          font-size: 5rem;
          line-height: 1.05;
          margin: 1.5rem 0 2rem;
          font-weight: 400;
          color: #1a1a1a;
        }
        .accent {
          color: #d4af37;
          font-style: italic;
        }
        .hero-content p {
          font-size: 1.15rem;
          color: #555;
          margin-bottom: 2.5rem;
          max-width: 480px;
        }
        .hero-buttons {
          display: flex;
          gap: 1rem;
        }
        .btn-primary, .btn-secondary {
          padding: 1.1rem 2.5rem;
          font-size: 0.8rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-family: 'Helvetica', sans-serif;
          font-weight: 500;
          transition: all 0.3s;
        }
        .btn-primary {
          background: #1a1a1a;
          color: #fafaf7;
        }
        .btn-primary:hover {
          background: #d4af37;
          color: #1a1a1a;
        }
        .btn-secondary {
          background: transparent;
          color: #1a1a1a;
          border: 1px solid #1a1a1a;
        }
        .btn-secondary:hover {
          background: #1a1a1a;
          color: #fafaf7;
        }
        .hero-image {
          height: 90vh;
          background: linear-gradient(135deg, #2c2c2c 0%, #1a1a1a 100%);
          position: relative;
          overflow: hidden;
        }
        .image-overlay {
          position: absolute;
          inset: 0;
          background: 
            radial-gradient(circle at 30% 50%, rgba(212, 175, 55, 0.15) 0%, transparent 50%),
            linear-gradient(135deg, transparent 0%, rgba(212, 175, 55, 0.05) 100%);
        }
        .image-overlay::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 250px;
          height: 250px;
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 50%;
        }
        .image-overlay::after {
          content: 'TA';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 8rem;
          color: rgba(212, 175, 55, 0.2);
          font-family: 'Georgia', serif;
        }

        .features {
          padding: 6rem 0;
          background: #fff;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 3rem;
        }
        .feature-card {
          padding: 2rem 0;
          border-top: 1px solid #1a1a1a;
        }
        .feature-number {
          font-family: 'Georgia', serif;
          font-size: 0.875rem;
          color: #d4af37;
          letter-spacing: 2px;
          margin-bottom: 1rem;
        }
        .feature-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          font-weight: 400;
        }
        .feature-card p {
          color: #666;
          font-size: 0.95rem;
        }

        .testimonial-section {
          padding: 6rem 0;
          background: #1a1a1a;
          color: #fafaf7;
        }
        .testimonial {
          max-width: 900px;
          margin: 0 auto;
          text-align: center;
        }
        .quote {
          font-size: 2rem;
          line-height: 1.5;
          font-style: italic;
          margin-bottom: 2rem;
          color: #fafaf7;
        }
        .author {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }
        .author-name {
          font-size: 1rem;
          letter-spacing: 2px;
          color: #d4af37;
          font-family: 'Helvetica', sans-serif;
        }
        .author-title {
          font-size: 0.875rem;
          color: #999;
        }

        .about-section, .services-section, .contact-section {
          padding: 6rem 0;
        }
        .about-header, .section-header {
          text-align: center;
          margin-bottom: 5rem;
        }
        .about-header h2, .section-header h2 {
          font-size: 3.5rem;
          font-weight: 400;
          margin-top: 1.5rem;
          line-height: 1.1;
        }
        .section-header p {
          margin-top: 1.5rem;
          color: #666;
          font-size: 1.1rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }
        .about-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 5rem;
          margin-bottom: 6rem;
        }
        .lead {
          font-size: 1.4rem;
          color: #1a1a1a;
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }
        .about-text p {
          color: #555;
          margin-bottom: 1.25rem;
          font-size: 1.05rem;
        }
        .about-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          align-content: center;
        }
        .stat {
          padding: 2rem;
          background: #fff;
          border-left: 2px solid #d4af37;
        }
        .stat-number {
          display: block;
          font-size: 3rem;
          color: #1a1a1a;
          font-weight: 400;
          margin-bottom: 0.5rem;
        }
        .stat-label {
          font-size: 0.8rem;
          letter-spacing: 2px;
          color: #888;
          text-transform: uppercase;
          font-family: 'Helvetica', sans-serif;
        }
        .team-section h3 {
          font-size: 2.5rem;
          font-weight: 400;
          text-align: center;
          margin-bottom: 3rem;
        }
        .team-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 3rem;
        }
        .team-member {
          text-align: center;
        }
        .team-image {
          width: 100%;
          aspect-ratio: 3/4;
          background: linear-gradient(135deg, #2c2c2c, #1a1a1a);
          margin-bottom: 1.5rem;
          position: relative;
        }
        .team-image::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: #d4af37;
        }
        .team-member h4 {
          font-size: 1.4rem;
          font-weight: 400;
          margin-bottom: 0.5rem;
        }
        .team-member span {
          display: block;
          color: #d4af37;
          font-size: 0.8rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-family: 'Helvetica', sans-serif;
          margin-bottom: 1rem;
        }
        .team-member p {
          color: #666;
          font-size: 0.95rem;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .service-card {
          background: #fff;
          padding: 3rem 2.5rem;
          border: 1px solid #e8e4d8;
          transition: all 0.3s;
          position: relative;
        }
        .service-card:hover {
          border-color: #d4af37;
          transform: translateY(-5px);
        }
        .service-num {
          font-family: 'Georgia', serif;
          font-size: 0.9rem;
          letter-spacing: 3px;
          color: #d4af37;
          display: block;
          margin-bottom: 1.5rem;
        }
        .service-card h3 {
          font-size: 1.6rem;
          font-weight: 400;
          margin-bottom: 1rem;
        }
        .service-card p {
          color: #666;
          font-size: 0.95rem;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 5rem;
        }
        .info-block {
          margin-bottom: 2.5rem;
          padding-bottom: 2.5rem;
          border-bottom: 1px solid #e8e4d8;
        }
        .info-block:last-child { border-bottom: none; }
        .info-block h4 {
          font-size: 0.85rem;
          letter-spacing: 3px;
          color: #d4af37;
          text-transform: uppercase;
          font-family: 'Helvetica', sans-serif;
          margin-bottom: 1rem;
        }
        .info-block p {
          color: #555;
          font-size: 1.05rem;
          line-height: 1.7;
        }
        .contact-form {
          background: #fff;
          padding: 3rem;
          border: 1px solid #e8e4d8;
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        .contact-form input,
        .contact-form select,
        .contact-form textarea {
          width: 100%;
          padding: 1rem;
          border: 1px solid #e8e4d8;
          background: #fafaf7;
          font-family: 'Helvetica', sans-serif;
          font-size: 0.95rem;
          color: #1a1a1a;
          transition: border-color 0.3s;
        }
        .contact-form input:focus,
        .contact-form select:focus,
        .contact-form textarea:focus {
          outline: none;
          border-color: #d4af37;
        }
        .contact-form textarea {
          margin-bottom: 1.5rem;
          resize: vertical;
        }

        .footer {
          background: #1a1a1a;
          color: #fafaf7;
          padding: 4rem 0 2rem;
        }
        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 4rem;
          padding-bottom: 3rem;
          border-bottom: 1px solid #333;
        }
        .footer-brand p {
          color: #999;
          margin-top: 1.5rem;
        }
        .footer-brand .logo-text { color: #fafaf7; }
        .footer-links h5 {
          font-size: 0.85rem;
          letter-spacing: 3px;
          color: #d4af37;
          text-transform: uppercase;
          font-family: 'Helvetica', sans-serif;
          margin-bottom: 1.5rem;
        }
        .footer-links button, .footer-links p {
          display: block;
          color: #999;
          margin-bottom: 0.75rem;
          font-size: 0.95rem;
          transition: color 0.3s;
        }
        .footer-links button:hover { color: #d4af37; }
        .footer-bottom {
          padding-top: 2rem;
          text-align: center;
          color: #666;
          font-size: 0.875rem;
        }

        @media (max-width: 968px) {
          .hero { grid-template-columns: 1fr; }
          .hero-content { padding: 3rem 2rem; }
          .hero-content h1 { font-size: 3rem; }
          .hero-image { height: 50vh; }
          .features-grid { grid-template-columns: repeat(2, 1fr); }
          .about-grid, .contact-grid { grid-template-columns: 1fr; gap: 3rem; }
          .team-grid, .services-grid { grid-template-columns: 1fr; }
          .nav-links { display: none; }
          .footer-content { grid-template-columns: 1fr; gap: 2rem; }
          .about-header h2, .section-header h2 { font-size: 2.5rem; }
        }
        @media (max-width: 640px) {
          .features-grid { grid-template-columns: 1fr; }
          .about-stats { grid-template-columns: 1fr; }
          .form-row { grid-template-columns: 1fr; }
          .hero-buttons { flex-direction: column; }
          .quote { font-size: 1.4rem; }
          .cta-btn { display: none; }
        }
      `}</style>
    </>
  );
}
```