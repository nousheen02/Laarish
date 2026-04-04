import { Link } from 'react-router-dom'
import './Careers.css'

const roleCategories = [
  {
    icon: '🎨',
    category: 'Design & Content',
    roles: ['UX/UI Designer', 'Content Writer', 'Illustrator / Visual Designer'],
  },
  {
    icon: '💻',
    category: 'Technology',
    roles: ['Frontend Developer', 'Full Stack Developer', 'AI/ML Engineer'],
  },
  {
    icon: '📦',
    category: 'Product & Kits',
    roles: ['Product Designer (Physical Kits)', 'Curriculum Designer', 'Learning Experience Designer'],
  },
  {
    icon: '📣',
    category: 'Growth & Marketing',
    roles: ['Growth Marketer', 'Community Manager', 'School Partnerships Manager'],
  },
  {
    icon: '🎓',
    category: 'Education',
    roles: ['Experiential Learning Specialist', 'Teacher Trainer', 'Child Development Consultant'],
  },
  {
    icon: '🤝',
    category: 'Operations',
    roles: ['Operations Manager', 'Customer Success', 'Supply Chain Coordinator'],
  },
]

export default function Careers() {
  return (
    <div className="careers-page">
      {/* HERO */}
      <section className="careers-hero">
        <div className="container text-center">
          <div className="tag tag-orange mb-16">🌱 Join Laarish</div>
          <h1>Build something that<br /><span className="text-orange">actually matters.</span></h1>
          <p>We're a small team with a big mission: help every child discover what they love and build the skills to pursue it. If that excites you, we'd love to meet you.</p>
        </div>
      </section>

      {/* WHY LAARISH */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-48">
            <div className="section-label">Why Laarish</div>
            <h2 className="section-title">What it's like to work here.</h2>
          </div>
          <div className="grid-3">
            <div className="careers-why-card">
              <div className="careers-why-card__icon">🎯</div>
              <h3>Mission-driven work</h3>
              <p>Every line of code, every kit design, every lesson framework — it all goes toward helping real children grow.</p>
            </div>
            <div className="careers-why-card">
              <div className="careers-why-card__icon">🌱</div>
              <h3>Room to grow</h3>
              <p>We're early. That means you'll have real ownership, real impact, and real room to shape how we build.</p>
            </div>
            <div className="careers-why-card">
              <div className="careers-why-card__icon">❤️</div>
              <h3>A team that cares</h3>
              <p>We're educators, designers, parents, and builders — all united by the belief that children deserve better.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ROLES */}
      <section className="section careers-roles-section">
        <div className="container">
          <div className="text-center mb-48">
            <div className="section-label">Open Roles</div>
            <h2 className="section-title">Where you might fit in.</h2>
            <p className="section-subtitle" style={{margin: '0 auto'}}>We're always looking for passionate people. Even if you don't see your exact role, reach out.</p>
          </div>
          <div className="grid-3">
            {roleCategories.map((cat, i) => (
              <div key={i} className="careers-role-card">
                <div className="careers-role-card__icon">{cat.icon}</div>
                <h3>{cat.category}</h3>
                <ul>
                  {cat.roles.map((r, j) => (
                    <li key={j}>
                      <span className="role-dot" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="careers-cta">
        <div className="container text-center">
          <div className="careers-cta__inner">
            <h2>Don't see your role? Reach out anyway.</h2>
            <p>We hire for passion and potential. If you believe in what we're building, we want to hear from you.</p>
            <Link to="/contact" className="btn btn-primary btn-lg">✉️ Apply Now</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
