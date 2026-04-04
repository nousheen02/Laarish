import { useState } from 'react'
import './Contact.css'

const roles = ['Parent', 'Teacher', 'School Administrator', 'Investor', 'Mentor', 'Other']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    // In production, connect to your backend/form service
    setSubmitted(true)
  }

  return (
    <div className="contact-page">
      {/* HERO */}
      <section className="contact-hero">
        <div className="container text-center">
          <div className="tag tag-teal mb-16">📬 Get in Touch</div>
          <h1>We'd love to<br /><span className="text-teal">hear from you.</span></h1>
          <p>Whether you're a parent, a teacher, a school, or just curious — we're here and happy to talk.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* FORM */}
            <div className="contact-form-wrap">
              <h2>Send us a message</h2>
              {submitted ? (
                <div className="contact-success">
                  <div className="contact-success__icon">🎉</div>
                  <h3>Message received!</h3>
                  <p>Thanks for reaching out. We'll get back to you within 1–2 business days.</p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Your Name *</label>
                      <input
                        id="name" name="name" type="text"
                        placeholder="Your full name"
                        value={form.name} onChange={handleChange} required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        id="email" name="email" type="email"
                        placeholder="you@example.com"
                        value={form.email} onChange={handleChange} required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        id="phone" name="phone" type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        value={form.phone} onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="role">I am a *</label>
                      <select id="role" name="role" value={form.role} onChange={handleChange} required>
                        <option value="">Select your role</option>
                        {roles.map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Your Message *</label>
                    <textarea
                      id="message" name="message" rows={5}
                      placeholder="Tell us what's on your mind..."
                      value={form.message} onChange={handleChange} required
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg" style={{width:'100%', justifyContent:'center'}}>
                    📨 Send Message
                  </button>
                </form>
              )}
            </div>

            {/* INFO */}
            <div className="contact-info">
              <div className="contact-info-card">
                <h3>Other ways to reach us</h3>

                <div className="contact-info-item">
                  <div className="contact-info-item__icon">📧</div>
                  <div>
                    <div className="contact-info-item__label">Email</div>
                    <a href="mailto:hello@laarish.com">hello@laarish.com</a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-item__icon">📍</div>
                  <div>
                    <div className="contact-info-item__label">Location</div>
                    <span>Bengaluru, Karnataka, India</span>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-item__icon">💬</div>
                  <div>
                    <div className="contact-info-item__label">WhatsApp</div>
                    <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">Chat with us on WhatsApp</a>
                  </div>
                </div>

                <div className="contact-whatsapp-cta">
                  <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="btn btn-teal" style={{width:'100%', justifyContent:'center'}}>
                    💬 Join Our WhatsApp Community
                  </a>
                </div>
              </div>

              <div className="contact-quick-links">
                <h4>Quick Links</h4>
                <a href="https://shop.laarish.com" target="_blank" rel="noopener noreferrer" className="contact-quick-link">
                  🛒 <span>Browse Kits</span> <span className="arrow">→</span>
                </a>
                <a href="https://superteacher.laarish.com" target="_blank" rel="noopener noreferrer" className="contact-quick-link">
                  🎓 <span>Super Teacher Waitlist</span> <span className="arrow">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
