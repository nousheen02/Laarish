import { Link } from 'react-router-dom'
import logo from '../assets/laarish-logo.png'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        {/* CTA Banner */}
        <div className="footer__cta-banner">
          <div>
            <h3>Ready to spark something real?</h3>
            <p>Join thousands of families choosing hands-on learning over screen time.</p>
          </div>
          <div className="footer__cta-actions">
            <a href="https://shop.laarish.com" target="_blank" rel="noopener noreferrer" className="btn btn-yellow btn-lg">🛒 Buy a Kit</a>
            <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg">💬 Join WhatsApp</a>
          </div>
        </div>

        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <img src={logo} alt="Laarish – Experiential Toys" className="footer__logo-img" />
            </div>
            <p>Screen-free, profession-led learning kits that turn children's curiosity into real-world capability.</p>
            <div className="footer__social">
              <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">💬</a>
              <a href="https://instagram.com/laarish" target="_blank" rel="noopener noreferrer" aria-label="Instagram">📸</a>
              <a href="https://linkedin.com/company/laarish" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">💼</a>
            </div>
          </div>

          {/* Pages */}
          <div className="footer__col">
            <h4>Explore</h4>
            <Link to="/parents">For Parents</Link>
            <Link to="/schools">For Schools</Link>
            <Link to="/vision-discovery">Vision Discovery</Link>
            <Link to="/super-teacher">Super Teacher</Link>
          </div>

          <div className="footer__col">
            <h4>Company</h4>
            <Link to="/about">About Laarish</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer__col">
            <h4>Contact</h4>
            <a href="mailto:hello@laarish.com">hello@laarish.com</a>
            <span>📍 Bengaluru, India</span>
            <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">💬 WhatsApp Us</a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Laarish. All rights reserved. Made with ❤️ in Bengaluru.</p>
          <div className="footer__badges">
            <span>🌿 Eco-friendly</span>
            <span>🔒 No ads for kids</span>
            <span>🇮🇳 India-made</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
