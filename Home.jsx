import { Link } from 'react-router-dom'
import './Home.css'

const problems = [
  { icon: '📱', title: 'Too much screen time', desc: 'Kids spend hours on devices — but walk away with nothing real to show for it.' },
  { icon: '🎓', title: 'No real-world skills', desc: 'Schools teach theory. But who teaches a child how to think, build, and create?' },
  { icon: '😕', title: 'Parents feel lost', desc: 'You want the best for your child, but the options are overwhelming and unclear.' },
]

const pillars = [
  {
    icon: '🔭', color: 'orange', tag: 'AI-Guided',
    title: 'Vision Discovery',
    desc: 'An AI-guided journey that helps children explore professions through missions, stories, and real activities — matched to their age.',
    link: '/vision-discovery', cta: 'Explore Vision Discovery',
  },
  {
    icon: '🧰', color: 'teal', tag: 'Hands-On',
    title: 'Experiential Kits',
    desc: 'Screen-free, profession-led kits for ages 0–18. Each kit is a world of curiosity — built to be opened, explored, and remembered.',
    link: 'https://shop.laarish.com', cta: 'Browse Kits', external: true,
  },
  {
    icon: '🏫', color: 'yellow', tag: 'For Schools',
    title: 'Super Teacher Program',
    desc: 'We train teachers to become experiential learning champions — with psychology, AI tools, and hands-on frameworks.',
    link: '/super-teacher', cta: 'Learn More',
  },
]

const steps = [
  { num: '1', icon: '📦', title: 'Pick a Kit', desc: 'Choose by age or profession — doctor, engineer, chef, artist, and more.' },
  { num: '2', icon: '📲', title: 'Scan the QR', desc: 'Unlock an AI-guided journey with missions, stories, and guided reflection.' },
  { num: '3', icon: '🔨', title: 'Build & Reflect', desc: 'Your child builds, creates, and discovers — then talks about what they learned.' },
]

const trust = [
  { icon: '🌿', title: 'Eco-friendly materials', desc: 'Every kit is made with safe, sustainable materials. Good for kids, good for the planet.' },
  { icon: '🚫', title: 'Zero ads for children', desc: 'No ads, no dark patterns, no addictive loops. Just pure, purposeful play.' },
  { icon: '🏆', title: 'Skills over marks', desc: 'We measure success by curiosity sparked — not scores on a test.' },
  { icon: '👨‍👩‍👧', title: 'Parents in control', desc: 'You decide what your child explores. Full transparency, always.' },
]

export default function Home() {
  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg-shapes">
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />
        </div>
        <div className="container hero__inner">
          <div className="hero__content">
            <div className="tag tag-orange mb-16">🇮🇳 India's Experiential Learning Brand</div>
            <h1 className="hero__headline">
              Play that quietly<br />
              <span className="text-orange">builds their future.</span>
            </h1>
            <p className="hero__sub">
              Screen-free, profession-led kits that turn everyday play into real-world skills — for curious kids aged 0 to 18.
            </p>
            <div className="hero__ctas">
              <Link to="/parents" className="btn btn-primary btn-lg">👨‍👩‍👧 I'm a Parent</Link>
              <Link to="/schools" className="btn btn-teal btn-lg">🏫 For Schools & Teachers</Link>
            </div>
            <div className="hero__trust-row">
              <span>🌿 Eco-friendly</span>
              <span>📵 Screen-free</span>
              <span>🇮🇳 Made in India</span>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__kit-card">
              <div className="kit-card__emoji">🧰</div>
              <div className="kit-card__label">Junior Engineer Kit</div>
              <div className="kit-card__age">Ages 6–10</div>
              <div className="kit-card__badge">🔭 Vision Discovery Included</div>
            </div>
            <div className="hero__kit-card hero__kit-card--2">
              <div className="kit-card__emoji">👩‍⚕️</div>
              <div className="kit-card__label">Little Doctor Kit</div>
              <div className="kit-card__age">Ages 4–8</div>
              <div className="kit-card__badge">🤖 AI Mentor Inside</div>
            </div>
            <div className="hero__kit-card hero__kit-card--3">
              <div className="kit-card__emoji">🎨</div>
              <div className="kit-card__label">Young Artist Kit</div>
              <div className="kit-card__age">Ages 8–14</div>
              <div className="kit-card__badge">🎯 Mission-Based</div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="section problem-section">
        <div className="container text-center">
          <div className="section-label">The Problem</div>
          <h2 className="section-title">Something's missing in how kids learn today.</h2>
          <p className="section-subtitle" style={{margin: '0 auto 48px'}}>
            We're not here to blame anyone. But we do think children deserve more than screens and textbooks.
          </p>
          <div className="grid-3">
            {problems.map((p, i) => (
              <div key={i} className="problem-card">
                <div className="problem-card__icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 PILLARS */}
      <section className="section pillars-section">
        <div className="container">
          <div className="text-center mb-48">
            <div className="section-label">What We Do</div>
            <h2 className="section-title">Three ways Laarish helps your child grow.</h2>
          </div>
          <div className="grid-3">
            {pillars.map((p, i) => (
              <div key={i} className={`pillar-card pillar-card--${p.color}`}>
                <div className={`icon-circle icon-${p.color}`}>{p.icon}</div>
                <div className={`tag tag-${p.color === 'yellow' ? 'yellow' : p.color === 'teal' ? 'teal' : 'orange'} mb-16`}>{p.tag}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                {p.external
                  ? <a href={p.link} target="_blank" rel="noopener noreferrer" className={`btn btn-${p.color === 'yellow' ? 'yellow' : p.color === 'teal' ? 'teal' : 'primary'} mt-24`}>{p.cta} →</a>
                  : <Link to={p.link} className={`btn btn-${p.color === 'yellow' ? 'yellow' : p.color === 'teal' ? 'teal' : 'primary'} mt-24`}>{p.cta} →</Link>
                }
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section how-section">
        <div className="container text-center">
          <div className="section-label">How It Works</div>
          <h2 className="section-title">Simple. Joyful. Powerful.</h2>
          <p className="section-subtitle" style={{margin: '0 auto 56px'}}>
            From the moment your child opens the box to the moment they say "I made this" — every step is designed with care.
          </p>
          <div className="how-steps">
            {steps.map((s, i) => (
              <>
                <div key={i} className="how-step">
                  <div className="how-step__icon">{s.icon}</div>
                  <div className="how-step__num">{s.num}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
                {i < steps.length - 1 && <div className="how-arrow">→</div>}
              </>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="section who-section">
        <div className="container">
          <div className="text-center mb-48">
            <div className="section-label">Who It's For</div>
            <h2 className="section-title">Built for families. Designed for schools.</h2>
          </div>
          <div className="grid-2 who-grid">
            <div className="who-card who-card--parent">
              <div className="who-card__emoji">👨‍👩‍👧</div>
              <h3>For Parents</h3>
              <p>You want your child to grow up curious, capable, and confident — not just good at exams. Laarish kits make that happen at home, one play session at a time.</p>
              <ul>
                <li>✅ Age-appropriate kits (0–18)</li>
                <li>✅ No screen time required</li>
                <li>✅ AI-guided learning journeys</li>
                <li>✅ Safe, eco-friendly materials</li>
              </ul>
              <Link to="/parents" className="btn btn-primary mt-24">Explore for Parents →</Link>
            </div>
            <div className="who-card who-card--school">
              <div className="who-card__emoji">🏫</div>
              <h3>For Schools & Teachers</h3>
              <p>Theory-heavy classrooms are leaving students unprepared. Laarish brings experiential learning into your school — with kits, frameworks, and teacher training.</p>
              <ul>
                <li>✅ Curriculum-aligned kits</li>
                <li>✅ Lesson frameworks included</li>
                <li>✅ Super Teacher training program</li>
                <li>✅ Pilot or full program options</li>
              </ul>
              <Link to="/schools" className="btn btn-teal mt-24">Explore for Schools →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="section trust-section">
        <div className="container text-center">
          <div className="section-label">Why Trust Laarish</div>
          <h2 className="section-title">We take what goes into your child's hands seriously.</h2>
          <div className="grid-4 mt-48">
            {trust.map((t, i) => (
              <div key={i} className="trust-card">
                <div className="trust-card__icon">{t.icon}</div>
                <h4>{t.title}</h4>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI EXPLAINER */}
      <section className="section ai-section">
        <div className="container">
          <div className="ai-block">
            <div className="ai-block__content">
              <div className="tag tag-teal mb-16">🤖 Technology</div>
              <h2>Where does AI fit in?</h2>
              <p>AI at Laarish is a guide — not a replacement for real learning or real teachers.</p>
              <div className="ai-points">
                <div className="ai-point">
                  <span>🧭</span>
                  <div><strong>For children:</strong> An AI mentor gives missions, asks questions, and celebrates progress — like a wise friend, not a screen.</div>
                </div>
                <div className="ai-point">
                  <span>📊</span>
                  <div><strong>For teachers:</strong> AI surfaces insights about how students engage — helping teachers teach better, not less.</div>
                </div>
                <div className="ai-point">
                  <span>🔒</span>
                  <div><strong>For parents:</strong> You control what data is shared. No ads, no tracking, no surprises.</div>
                </div>
              </div>
              <Link to="/vision-discovery" className="btn btn-teal mt-32">Learn About Vision Discovery →</Link>
            </div>
            <div className="ai-block__visual">
              <div className="ai-visual-card">
                <div className="ai-chat">
                  <div className="ai-chat__bubble ai-chat__bubble--ai">
                    🤖 "Great job building the bridge! Now tell me — what would make it stronger?"
                  </div>
                  <div className="ai-chat__bubble ai-chat__bubble--kid">
                    👦 "Maybe thicker sticks?"
                  </div>
                  <div className="ai-chat__bubble ai-chat__bubble--ai">
                    🤖 "Exactly! That's engineering thinking. Try it and see what happens!"
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
