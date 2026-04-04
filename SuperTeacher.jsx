import { Link } from 'react-router-dom'
import './SuperTeacher.css'

const learns = [
  { icon: '🧠', title: 'Child Psychology', desc: 'Understand how children learn, what motivates them, and how to design experiences that stick.' },
  { icon: '🔨', title: 'Experiential Teaching', desc: 'Master the art of hands-on, activity-based learning that goes beyond textbooks.' },
  { icon: '🤖', title: 'AI in Education', desc: 'Learn to use AI tools to personalise learning, surface insights, and save time on admin.' },
  { icon: '📋', title: 'Lesson Design', desc: 'Build lesson frameworks that balance curriculum requirements with real-world exploration.' },
  { icon: '💬', title: 'Facilitation Skills', desc: 'Lead discussions, ask better questions, and create classrooms where curiosity thrives.' },
  { icon: '📊', title: 'Impact Measurement', desc: 'Track and communicate student growth in ways that go beyond exam scores.' },
]

const schoolBenefits = [
  { icon: '🏆', title: 'Differentiated school', desc: 'Stand out as a school that prepares students for the real world, not just exams.' },
  { icon: '👩‍🏫', title: 'Empowered teachers', desc: 'Teachers who are trained, confident, and excited to teach.' },
  { icon: '📈', title: 'Better student outcomes', desc: 'Students who are more engaged, more curious, and more capable.' },
  { icon: '🤝', title: 'Parent trust', desc: 'Parents who see the difference and become your biggest advocates.' },
]

export default function SuperTeacher() {
  return (
    <div className="st-page">
      {/* HERO */}
      <section className="st-hero">
        <div className="container st-hero__inner">
          <div>
            <div className="tag tag-yellow mb-16">🎓 Super Teacher Program</div>
            <h1>Great teachers don't just teach.<br /><span className="text-orange">They transform.</span></h1>
            <p>The Super Teacher Program trains educators to become experiential learning champions — with the psychology, tools, and frameworks to make every lesson unforgettable.</p>
            <div className="st-hero__ctas">
              <a href="https://superteacher.laarish.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">✋ Join the Waitlist</a>
              <Link to="/schools" className="btn btn-secondary btn-lg">🏫 For Schools</Link>
            </div>
          </div>
          <div className="st-hero__visual">
            <div className="st-badge-card">
              <div className="st-badge">🏅</div>
              <h3>Super Teacher</h3>
              <p>Certified by Laarish</p>
              <div className="st-badge-skills">
                <span>🧠 Psychology</span>
                <span>🔨 Experiential</span>
                <span>🤖 AI Tools</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS */}
      <section className="section">
        <div className="container">
          <div className="st-what-block">
            <div className="st-what-text">
              <div className="section-label">What Is a Super Teacher?</div>
              <h2 className="section-title">More than a title. It's a mindset.</h2>
              <p className="section-subtitle">A Super Teacher is an educator who has been trained to design and deliver experiential learning — using hands-on kits, AI tools, and proven frameworks that make children genuinely curious.</p>
              <p className="section-subtitle mt-16">They don't just cover the syllabus. They make students fall in love with learning.</p>
            </div>
            <div className="st-what-stats">
              <div className="st-stat">
                <div className="st-stat__num">🎯</div>
                <div className="st-stat__label">Mission-driven teaching</div>
              </div>
              <div className="st-stat">
                <div className="st-stat__num">🧪</div>
                <div className="st-stat__label">Hands-on every lesson</div>
              </div>
              <div className="st-stat">
                <div className="st-stat__num">🤖</div>
                <div className="st-stat__label">AI-assisted insights</div>
              </div>
              <div className="st-stat">
                <div className="st-stat__num">❤️</div>
                <div className="st-stat__label">Students who love school</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT TEACHERS LEARN */}
      <section className="section st-learn-section">
        <div className="container">
          <div className="text-center mb-48">
            <div className="section-label">The Curriculum</div>
            <h2 className="section-title">What you'll learn as a Super Teacher.</h2>
          </div>
          <div className="grid-3">
            {learns.map((l, i) => (
              <div key={i} className="st-learn-card">
                <div className="st-learn-card__icon">{l.icon}</div>
                <h3>{l.title}</h3>
                <p>{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCHOOL BENEFITS */}
      <section className="section st-benefits-section">
        <div className="container">
          <div className="text-center mb-48">
            <div className="section-label">For Schools</div>
            <h2 className="section-title">What Super Teachers bring to your school.</h2>
          </div>
          <div className="grid-4">
            {schoolBenefits.map((b, i) => (
              <div key={i} className="st-benefit-card">
                <div className="st-benefit-card__icon">{b.icon}</div>
                <h4>{b.title}</h4>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI EXPLAINER */}
      <section className="section st-ai-section">
        <div className="container">
          <div className="st-ai-block">
            <div>
              <div className="tag tag-teal mb-16">🤖 AI in Teaching</div>
              <h2 className="section-title">Where does AI fit in?</h2>
              <p className="section-subtitle">AI doesn't replace teachers. It makes great teachers even better.</p>
              <div className="st-ai-points mt-32">
                <div className="st-ai-point"><span>📊</span><div>AI surfaces insights about how each student engages — so teachers can personalise their approach.</div></div>
                <div className="st-ai-point"><span>⏱️</span><div>Automate admin tasks so teachers spend more time on what matters: teaching.</div></div>
                <div className="st-ai-point"><span>🎯</span><div>AI helps design missions and activities that match each student's learning level.</div></div>
              </div>
            </div>
            <div className="st-ai-visual">
              <div className="st-ai-card">
                <h4>📊 Teacher Dashboard Preview</h4>
                <div className="st-dashboard">
                  <div className="st-dashboard__row">
                    <span>Arjun</span>
                    <div className="st-progress-bar"><div style={{width:'85%', background:'#0ABFBC'}} /></div>
                    <span className="st-score">85%</span>
                  </div>
                  <div className="st-dashboard__row">
                    <span>Priya</span>
                    <div className="st-progress-bar"><div style={{width:'72%', background:'#FF6B2B'}} /></div>
                    <span className="st-score">72%</span>
                  </div>
                  <div className="st-dashboard__row">
                    <span>Rohan</span>
                    <div className="st-progress-bar"><div style={{width:'91%', background:'#FFD93D'}} /></div>
                    <span className="st-score">91%</span>
                  </div>
                  <div className="st-dashboard__insight">💡 Priya engages best with visual activities. Try the diagram mission next.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="st-cta">
        <div className="container text-center">
          <div className="st-cta__inner">
            <h2>Ready to become a Super Teacher?</h2>
            <p>Join the waitlist and be among the first educators trained by Laarish.</p>
            <a href="https://superteacher.laarish.com" target="_blank" rel="noopener noreferrer" className="btn btn-yellow btn-lg">✋ Join the Waitlist</a>
          </div>
        </div>
      </section>
    </div>
  )
}
