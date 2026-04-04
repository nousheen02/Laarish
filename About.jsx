import { Link } from 'react-router-dom'
import './About.css'

const values = [
  { icon: '🔍', title: 'Curiosity before marks', desc: 'We believe a curious child will always outperform a cramming one — in life, if not always on paper.' },
  { icon: '🔨', title: 'Learning by doing', desc: 'Real skills come from real experiences. We build kits that make doing the lesson.' },
  { icon: '🎮', title: 'Play with purpose', desc: 'Play isn\'t a break from learning. It is learning — when designed with intention.' },
  { icon: '❤️', title: 'Empathy + intelligence', desc: 'We want children who are both smart and kind. Our kits are designed to build both.' },
  { icon: '👨‍👩‍👧', title: 'Parents as partners', desc: 'We don\'t replace parents. We give them tools to be the best learning partners their child could have.' },
]

const builds = [
  { icon: '🧰', title: 'Experiential Kits', desc: 'Screen-free, profession-led kits for ages 0–18.' },
  { icon: '🔭', title: 'Vision Discovery', desc: 'AI-guided learning journeys that help children explore who they want to become.' },
  { icon: '🎓', title: 'Super Teacher Program', desc: 'Training for educators to become experiential learning champions.' },
  { icon: '🌱', title: 'A Learning Ecosystem', desc: 'A lifelong system that grows with every child, from first curiosity to career clarity.' },
]

const timeline = [
  { year: '2023', event: 'Laarish founded in Bengaluru with a simple question: why do children stop being curious?' },
  { year: '2024', event: 'First experiential kits designed and tested with families in Bengaluru.' },
  { year: '2024', event: 'Vision Discovery concept developed — AI-guided journeys paired with physical kits.' },
  { year: '2025', event: 'Super Teacher Program launched in pilot with select schools.' },
  { year: '2025', event: 'Laarish.com launched. Shop and Super Teacher subdomains go live.' },
]

export default function About() {
  return (
    <div className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="container text-center">
          <div className="tag tag-orange mb-16">🌱 Our Story</div>
          <h1>We started with one question:<br /><span className="text-orange">Why do children stop being curious?</span></h1>
          <p>Somewhere between preschool and high school, most children go from asking "why?" about everything to just trying to pass the next exam. We think that's a problem worth solving.</p>
        </div>
      </section>

      {/* STORY */}
      <section className="section">
        <div className="container">
          <div className="about-story">
            <div className="about-story__text">
              <div className="section-label">The Problem We Saw</div>
              <h2 className="section-title">Children are capable of so much more.</h2>
              <p>We saw children spending hours on screens — not because they wanted to, but because there was nothing better to do. We saw parents who wanted to help but didn't know how. We saw schools doing their best with outdated tools.</p>
              <p className="mt-16">And we saw a gap: between what children are capable of, and what they're actually given the chance to do.</p>
              <p className="mt-16">So we built Laarish — a system that gives children real things to do, real skills to build, and real reasons to stay curious.</p>
            </div>
            <div className="about-story__visual">
              <div className="about-mission-card">
                <div className="about-mission-card__icon">🎯</div>
                <h3>Our Mission</h3>
                <p>Create a lifelong ecosystem that helps children pursue what they truly love through hands-on, screen-free learning.</p>
              </div>
              <div className="about-vision-card">
                <div className="about-vision-card__icon">🌟</div>
                <h3>Our Vision</h3>
                <p>Raise creators, inventors, and responsible citizens — not just exam learners.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section about-values-section">
        <div className="container">
          <div className="text-center mb-48">
            <div className="section-label">What We Believe</div>
            <h2 className="section-title">Our core values.</h2>
          </div>
          <div className="grid-3">
            {values.map((v, i) => (
              <div key={i} className="about-value-card">
                <div className="about-value-card__icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-48">
            <div className="section-label">What Laarish Builds</div>
            <h2 className="section-title">More than products. A system.</h2>
          </div>
          <div className="grid-4">
            {builds.map((b, i) => (
              <div key={i} className="about-build-card">
                <div className="about-build-card__icon">{b.icon}</div>
                <h4>{b.title}</h4>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section about-timeline-section">
        <div className="container">
          <div className="text-center mb-48">
            <div className="section-label">Our Journey</div>
            <h2 className="section-title">How we got here.</h2>
          </div>
          <div className="timeline">
            {timeline.map((t, i) => (
              <div key={i} className="timeline-item">
                <div className="timeline-item__year">{t.year}</div>
                <div className="timeline-item__dot" />
                <div className="timeline-item__event">{t.event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="section about-team-section">
        <div className="container text-center">
          <div className="section-label">The Team</div>
          <h2 className="section-title">Built by people who care about children.</h2>
          <p className="section-subtitle" style={{margin: '0 auto 48px'}}>
            Laarish is built by educators, designers, technologists, and parents — all united by the belief that children deserve better.
          </p>
          <div className="about-team-placeholder">
            <div className="team-placeholder-card">
              <div className="team-placeholder-card__icon">👥</div>
              <p>Our team profiles are coming soon. We're a small, passionate team based in Bengaluru.</p>
              <Link to="/careers" className="btn btn-primary mt-24">Join Our Team →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
