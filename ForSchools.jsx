import { Link } from 'react-router-dom'
import './ForSchools.css'

const lessonFlow = [
  { icon: '🤔', step: 'Curiosity', desc: 'Start with a question that makes students lean in.' },
  { icon: '🔨', step: 'Hands-On', desc: 'Build, experiment, and explore with the kit.' },
  { icon: '🎯', step: 'Challenge', desc: 'A real-world problem to solve using what they learned.' },
  { icon: '💬', step: 'Reflection', desc: 'Guided discussion to deepen understanding.' },
  { icon: '📚', step: 'Exam Bridge', desc: 'Connect the experience back to curriculum outcomes.' },
]

const benefits = [
  { icon: '📦', title: 'Curriculum-aligned kits', desc: 'Every kit maps to learning outcomes — so teachers don\'t have to choose between fun and results.' },
  { icon: '📋', title: 'Ready-to-use lesson frameworks', desc: 'No extra prep needed. Each kit comes with a complete lesson guide for teachers.' },
  { icon: '🎓', title: 'Super Teacher training', desc: 'We train your teachers in experiential pedagogy, psychology, and AI tools.' },
  { icon: '📊', title: 'Learning insights', desc: 'AI-powered insights help teachers understand how each student engages and grows.' },
]

const options = [
  {
    icon: '🌱', title: 'Pilot Program', tag: 'Start Small',
    desc: 'Try Laarish in one class or grade. We provide kits, training, and support for a 4-week pilot.',
    features: ['1 grade / 1 subject', '4-week pilot', 'Teacher training included', 'Impact report at end'],
    cta: 'Book a Pilot Call', link: '/contact',
  },
  {
    icon: '🏫', title: 'Full School Program', tag: 'Go All In',
    desc: 'Transform your school\'s approach to learning with Laarish across all grades and subjects.',
    features: ['All grades covered', 'Full teacher training', 'Ongoing AI insights', 'Dedicated support'],
    cta: 'Talk to Our Team', link: '/contact',
    featured: true,
  },
]

export default function ForSchools() {
  return (
    <div className="schools-page">
      {/* HERO */}
      <section className="page-hero page-hero--teal">
        <div className="container page-hero__inner">
          <div className="tag tag-teal mb-16">🏫 For Schools & Teachers</div>
          <h1>Theory fills notebooks.<br /><span className="text-teal">Experience builds minds.</span></h1>
          <p>Laarish brings experiential learning into your school — with profession-led kits, lesson frameworks, and teacher training that actually works.</p>
          <div className="page-hero__ctas">
            <Link to="/contact" className="btn btn-teal btn-lg">📞 Book a Call</Link>
            <a href="https://superteacher.laarish.com" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg">🎓 Super Teacher Program</a>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="section">
        <div className="container">
          <div className="schools-problem">
            <div>
              <div className="section-label">The Challenge</div>
              <h2 className="section-title">Schools are doing their best. But something's still missing.</h2>
              <p className="section-subtitle">Students memorize. They pass exams. But ask them to solve a real problem — and they freeze.</p>
              <div className="problem-list mt-32">
                <div className="problem-item">📖 <span>Curriculum is theory-heavy with little room for exploration</span></div>
                <div className="problem-item">😴 <span>Students disengage when learning feels disconnected from real life</span></div>
                <div className="problem-item">👩‍🏫 <span>Teachers want to do more but lack the tools and training</span></div>
              </div>
            </div>
            <div className="schools-solution-box">
              <div className="solution-box__icon">🎯</div>
              <h3>Laarish bridges the gap.</h3>
              <p>We don't replace your curriculum. We make it come alive — with hands-on kits, structured lesson flows, and teachers who know how to use them.</p>
            </div>
          </div>
        </div>
      </section>

      {/* LESSON FLOW */}
      <section className="section lesson-flow-section">
        <div className="container text-center">
          <div className="section-label">The Laarish Lesson Flow</div>
          <h2 className="section-title">Every lesson. Every time.</h2>
          <p className="section-subtitle" style={{margin: '0 auto 56px'}}>A proven 5-step framework that turns any subject into an experience students remember.</p>
          <div className="lesson-flow">
            {lessonFlow.map((l, i) => (
              <div key={i} className="lesson-step">
                <div className="lesson-step__num">{i + 1}</div>
                <div className="lesson-step__icon">{l.icon}</div>
                <h3>{l.step}</h3>
                <p>{l.desc}</p>
                {i < lessonFlow.length - 1 && <div className="lesson-connector" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-48">
            <div className="section-label">What You Get</div>
            <h2 className="section-title">Everything your school needs to make it work.</h2>
          </div>
          <div className="grid-4">
            {benefits.map((b, i) => (
              <div key={i} className="benefit-card">
                <div className="benefit-card__icon">{b.icon}</div>
                <h4>{b.title}</h4>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPTIONS */}
      <section className="section options-section">
        <div className="container">
          <div className="text-center mb-48">
            <div className="section-label">Program Options</div>
            <h2 className="section-title">Start where you're comfortable.</h2>
          </div>
          <div className="grid-2 options-grid">
            {options.map((o, i) => (
              <div key={i} className={`option-card${o.featured ? ' option-card--featured' : ''}`}>
                {o.featured && <div className="option-card__badge">Most Popular</div>}
                <div className="option-card__icon">{o.icon}</div>
                <div className={`tag ${o.featured ? 'tag-teal' : 'tag-orange'} mb-16`}>{o.tag}</div>
                <h3>{o.title}</h3>
                <p>{o.desc}</p>
                <ul className="option-features">
                  {o.features.map((f, j) => <li key={j}>✅ {f}</li>)}
                </ul>
                <Link to={o.link} className={`btn ${o.featured ? 'btn-teal' : 'btn-primary'} mt-24`}>{o.cta} →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm schools-cta">
        <div className="container text-center">
          <h2 className="section-title">Let's bring experiential learning to your school.</h2>
          <p className="section-subtitle" style={{margin: '0 auto 32px'}}>Talk to our team and find the right fit for your school.</p>
          <div style={{display:'flex', gap:'16px', justifyContent:'center', flexWrap:'wrap'}}>
            <Link to="/contact" className="btn btn-teal btn-lg">📞 Book a Call</Link>
            <a href="https://superteacher.laarish.com" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg">🎓 Super Teacher Program</a>
          </div>
        </div>
      </section>
    </div>
  )
}
