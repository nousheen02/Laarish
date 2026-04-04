import { Link } from 'react-router-dom'
import './ForParents.css'

const ages = [
  { range: '0–4', label: 'Tiny Explorers', icon: '🍼', type: 'Sensory Kits', desc: 'Soft textures, sounds, and shapes that awaken the senses and build early neural connections.', color: 'yellow' },
  { range: '4–12', label: 'Curious Builders', icon: '🔧', type: 'Profession Kits', desc: 'Become a doctor, engineer, chef, or scientist. Real tools, real missions, real learning.', color: 'orange' },
  { range: '12–18', label: 'Young Creators', icon: '🚀', type: 'Project Kits', desc: 'Deep-dive projects that build critical thinking, creativity, and career awareness.', color: 'teal' },
]

const flow = [
  { icon: '📦', step: 'Open', desc: 'Unbox a world of curiosity. Every kit is designed to spark excitement from the first moment.' },
  { icon: '📲', step: 'Scan', desc: 'Scan the QR code to unlock an AI-guided journey with missions and stories.' },
  { icon: '🔨', step: 'Build', desc: 'Hands-on activities that make learning stick — no screens needed.' },
  { icon: '💬', step: 'Reflect', desc: 'Guided questions help your child process and own what they just learned.' },
]

const safety = [
  { icon: '🌿', title: 'Eco-friendly materials', desc: 'Safe, sustainable, non-toxic. Every material is chosen with your child\'s health in mind.' },
  { icon: '🚫', title: 'Zero ads', desc: 'No advertisements, no in-app purchases, no addictive design. Ever.' },
  { icon: '👨‍👩‍👧', title: 'Parent control', desc: 'You decide what your child explores. Full visibility into their learning journey.' },
  { icon: '🔒', title: 'Data privacy', desc: 'We never sell or share your child\'s data. Privacy is non-negotiable.' },
]

export default function ForParents() {
  return (
    <div className="parents-page">
      {/* HERO */}
      <section className="page-hero page-hero--orange">
        <div className="container page-hero__inner">
          <div className="tag tag-orange mb-16">👨‍👩‍👧 For Parents</div>
          <h1>Your child is curious.<br /><span className="text-orange">Let's not waste that.</span></h1>
          <p>Screens are easy. But they don't build skills. Laarish kits give your child something real to do — and something real to show for it.</p>
          <div className="page-hero__ctas">
            <a href="https://shop.laarish.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">🛒 Browse Kits</a>
            <Link to="/vision-discovery" className="btn btn-secondary btn-lg">🔭 Learn Vision Discovery</Link>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="section">
        <div className="container">
          <div className="parents-problem">
            <div>
              <div className="section-label">The Reality</div>
              <h2 className="section-title">We know the feeling.</h2>
              <p className="section-subtitle">You hand over the tablet because it's the only thing that keeps them quiet. But deep down, you know something's missing.</p>
              <div className="problem-list mt-32">
                <div className="problem-item">📱 <span>Average child spends 6+ hours on screens daily</span></div>
                <div className="problem-item">🎓 <span>School teaches theory — not how to think or create</span></div>
                <div className="problem-item">😕 <span>Parents want better options but don't know where to start</span></div>
              </div>
            </div>
            <div className="parents-solution-box">
              <div className="solution-box__icon">💡</div>
              <h3>There's a better way.</h3>
              <p>Laarish kits replace screen time with hands-on, profession-led play. Your child builds, creates, and discovers — while you watch them light up.</p>
            </div>
          </div>
        </div>
      </section>

      {/* AGE CATEGORIES */}
      <section className="section age-section">
        <div className="container">
          <div className="text-center mb-48">
            <div className="section-label">Kits by Age</div>
            <h2 className="section-title">The right kit for every stage.</h2>
            <p className="section-subtitle" style={{margin: '0 auto'}}>Every age is a different kind of curious. We've designed for all of them.</p>
          </div>
          <div className="grid-3">
            {ages.map((a, i) => (
              <div key={i} className={`age-card age-card--${a.color}`}>
                <div className="age-card__range">{a.range}</div>
                <div className="age-card__icon">{a.icon}</div>
                <h3>{a.label}</h3>
                <div className={`tag tag-${a.color === 'yellow' ? 'yellow' : a.color === 'teal' ? 'teal' : 'orange'} mb-16`}>{a.type}</div>
                <p>{a.desc}</p>
                <a href="https://shop.laarish.com" target="_blank" rel="noopener noreferrer" className={`btn btn-${a.color === 'yellow' ? 'yellow' : a.color === 'teal' ? 'teal' : 'primary'} mt-24`}>
                  Shop {a.label} →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLAY FLOW */}
      <section className="section flow-section">
        <div className="container text-center">
          <div className="section-label">The Play Flow</div>
          <h2 className="section-title">Four steps. Endless curiosity.</h2>
          <p className="section-subtitle" style={{margin: '0 auto 56px'}}>Every Laarish kit follows the same simple, powerful flow.</p>
          <div className="play-flow">
            {flow.map((f, i) => (
              <>
                <div key={i} className="play-step">
                  <div className="play-step__icon">{f.icon}</div>
                  <h3>{f.step}</h3>
                  <p>{f.desc}</p>
                </div>
                {i < flow.length - 1 && <div className="play-arrow">→</div>}
              </>
            ))}
          </div>
        </div>
      </section>

      {/* SAFETY */}
      <section className="section safety-section">
        <div className="container">
          <div className="text-center mb-48">
            <div className="section-label">Safety & Trust</div>
            <h2 className="section-title">We take your trust seriously.</h2>
          </div>
          <div className="grid-4">
            {safety.map((s, i) => (
              <div key={i} className="safety-card">
                <div className="safety-card__icon">{s.icon}</div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm parents-cta">
        <div className="container text-center">
          <h2 className="section-title">Ready to give your child something real?</h2>
          <p className="section-subtitle" style={{margin: '0 auto 32px'}}>Join families across India who are choosing curiosity over screen time.</p>
          <div style={{display:'flex', gap:'16px', justifyContent:'center', flexWrap:'wrap'}}>
            <a href="https://shop.laarish.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">🛒 Browse All Kits</a>
            <Link to="/vision-discovery" className="btn btn-teal btn-lg">🔭 Explore Vision Discovery</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
