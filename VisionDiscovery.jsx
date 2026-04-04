import { Link } from 'react-router-dom'
import './VisionDiscovery.css'

const flow = [
  { icon: '📦', step: 'Open the Kit', desc: 'Your child picks a profession kit — doctor, engineer, chef, artist, and more.' },
  { icon: '📲', step: 'Scan the QR', desc: 'Instantly unlock an AI-guided journey tailored to your child\'s age and kit.' },
  { icon: '🤖', step: 'Meet the AI Mentor', desc: 'A friendly AI guide gives missions, asks questions, and celebrates progress.' },
  { icon: '🎯', step: 'Complete Missions', desc: 'Real activities, challenges, and reflections that build genuine skills.' },
]

const ageDepth = [
  { range: '4–8', icon: '🌱', title: 'Explore & Wonder', desc: 'Simple missions with stories and sensory activities. The AI mentor speaks in simple, encouraging language.' },
  { range: '8–12', icon: '🔬', title: 'Build & Discover', desc: 'Deeper challenges that require thinking and creating. The AI mentor introduces real-world concepts.' },
  { range: '12–18', icon: '🚀', title: 'Create & Lead', desc: 'Project-based missions with career context. The AI mentor acts as a coach and thinking partner.' },
]

const privacy = [
  { icon: '🔒', title: 'No data sold. Ever.', desc: 'Your child\'s data stays with you. We never sell, share, or monetize it.' },
  { icon: '🚫', title: 'Zero ads for children', desc: 'The AI journey is completely ad-free. No distractions, no dark patterns.' },
  { icon: '👨‍👩‍👧', title: 'Parent visibility', desc: 'Parents can see exactly what missions their child completed and what they learned.' },
  { icon: '🛡️', title: 'Safe AI interactions', desc: 'All AI responses are age-appropriate, reviewed, and designed to be positive.' },
]

export default function VisionDiscovery() {
  return (
    <div className="vd-page">
      {/* HERO */}
      <section className="vd-hero">
        <div className="container vd-hero__inner">
          <div>
            <div className="tag tag-teal mb-16">🔭 Vision Discovery</div>
            <h1>Help your child discover<br /><span className="text-teal">what they're meant to do.</span></h1>
            <p>Vision Discovery is an AI-guided learning journey that helps children explore professions through missions, stories, and real hands-on activities — matched to their age and curiosity.</p>
            <div className="vd-hero__ctas">
              <a href="https://shop.laarish.com" target="_blank" rel="noopener noreferrer" className="btn btn-teal btn-lg">🛒 Get a Kit with Vision Discovery</a>
              <Link to="/parents" className="btn btn-secondary btn-lg">👨‍👩‍👧 For Parents</Link>
            </div>
          </div>
          <div className="vd-hero__visual">
            <div className="vd-phone-mockup">
              <div className="vd-phone__screen">
                <div className="vd-phone__header">🔭 Vision Discovery</div>
                <div className="vd-phone__mission">
                  <div className="vd-phone__mission-label">Mission 3 of 5</div>
                  <div className="vd-phone__mission-title">Build a Bridge</div>
                  <div className="vd-phone__ai-msg">🤖 "Use the sticks in your kit to build a bridge that can hold a coin. What shape makes it strongest?"</div>
                  <div className="vd-phone__progress">
                    <div className="vd-phone__progress-bar" style={{width: '60%'}} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS IT */}
      <section className="section">
        <div className="container text-center">
          <div className="section-label">What Is Vision Discovery?</div>
          <h2 className="section-title">More than a kit. It's a journey.</h2>
          <p className="section-subtitle" style={{margin: '0 auto 56px'}}>
            Every Laarish kit comes with a QR code that unlocks Vision Discovery — an AI-guided experience that turns the kit into a full learning adventure.
          </p>
          <div className="vd-flow">
            {flow.map((f, i) => (
              <>
                <div key={i} className="vd-step">
                  <div className="vd-step__icon">{f.icon}</div>
                  <h3>{f.step}</h3>
                  <p>{f.desc}</p>
                </div>
                {i < flow.length - 1 && <div className="vd-arrow">→</div>}
              </>
            ))}
          </div>
        </div>
      </section>

      {/* AGE DEPTH */}
      <section className="section vd-age-section">
        <div className="container">
          <div className="text-center mb-48">
            <div className="section-label">Age-Based Depth</div>
            <h2 className="section-title">The journey grows with your child.</h2>
            <p className="section-subtitle" style={{margin: '0 auto'}}>Vision Discovery adapts to your child's age — so it's always the right level of challenge.</p>
          </div>
          <div className="grid-3">
            {ageDepth.map((a, i) => (
              <div key={i} className="vd-age-card">
                <div className="vd-age-card__range">Ages {a.range}</div>
                <div className="vd-age-card__icon">{a.icon}</div>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI EXPLAINER */}
      <section className="section vd-ai-section">
        <div className="container">
          <div className="vd-ai-block">
            <div>
              <div className="tag tag-teal mb-16">🤖 AI in Vision Discovery</div>
              <h2 className="section-title">Where does AI fit in?</h2>
              <p className="section-subtitle">AI is a guide — not a replacement for real learning, real play, or real teachers.</p>
              <div className="vd-ai-points mt-32">
                <div className="vd-ai-point"><span>🧭</span><div><strong>For children:</strong> The AI mentor gives missions, celebrates wins, and asks questions that make kids think deeper.</div></div>
                <div className="vd-ai-point"><span>📊</span><div><strong>For teachers:</strong> AI surfaces engagement insights — helping teachers understand how each student learns.</div></div>
                <div className="vd-ai-point"><span>🔒</span><div><strong>For parents:</strong> You control what data is shared. Full transparency, always.</div></div>
              </div>
            </div>
            <div className="vd-ai-visual">
              <div className="vd-ai-card">
                <h4>🤖 AI Mentor in Action</h4>
                <div className="vd-chat">
                  <div className="vd-chat__bubble vd-chat__bubble--ai">👩‍⚕️ "You've completed the anatomy mission! What surprised you most about how the heart works?"</div>
                  <div className="vd-chat__bubble vd-chat__bubble--kid">👧 "That it never stops beating!"</div>
                  <div className="vd-chat__bubble vd-chat__bubble--ai">🌟 "Exactly right! That's called cardiac endurance. You're thinking like a real doctor!"</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRIVACY */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-48">
            <div className="section-label">Privacy & Safety</div>
            <h2 className="section-title">Your child's safety is our first priority.</h2>
          </div>
          <div className="grid-4">
            {privacy.map((p, i) => (
              <div key={i} className="vd-privacy-card">
                <div className="vd-privacy-card__icon">{p.icon}</div>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm vd-cta">
        <div className="container text-center">
          <h2 className="section-title">Ready to start the journey?</h2>
          <p className="section-subtitle" style={{margin: '0 auto 32px'}}>Every Laarish kit includes Vision Discovery. Pick one and let the adventure begin.</p>
          <div style={{display:'flex', gap:'16px', justifyContent:'center', flexWrap:'wrap'}}>
            <a href="https://shop.laarish.com" target="_blank" rel="noopener noreferrer" className="btn btn-teal btn-lg">🛒 Get a Kit</a>
            <Link to="/parents" className="btn btn-secondary btn-lg">👨‍👩‍👧 Learn More for Parents</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
