import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Laarish',
  description:
    'The story behind Laarish — why we exist, what we build, and what drives us forward.',
}

const values = [
  { emoji: '🔍', title: 'Curiosity before marks', desc: 'A child who loves learning will always outperform a child who only studies to pass.' },
  { emoji: '🛠️', title: 'Learning by doing', desc: 'The brain retains experience far longer than information. We design for memory.' },
  { emoji: '🎮', title: 'Play with purpose', desc: 'Play isn\'t the opposite of learning — it\'s the most natural form of it.' },
  { emoji: '❤️', title: 'Empathy + intelligence', desc: 'We raise children who are both smart and kind. One without the other is incomplete.' },
  { emoji: '🤝', title: 'Parents as partners', desc: 'Parents are not our customers — they\'re co-creators of their child\'s journey.' },
]

const whatWeBuilt = [
  { emoji: '📦', title: 'Experiential Kits', desc: '20+ profession-themed kits for ages 0–16, designed with educators and child psychologists.' },
  { emoji: '🔭', title: 'Vision Discovery System', desc: 'An AI-guided journey that helps children discover their genuine passions through hands-on exploration.' },
  { emoji: '👩‍🏫', title: 'Super Teacher Program', desc: 'A professional development program transforming how educators teach and engage with children.' },
  { emoji: '🏘️', title: 'Parent Community', desc: 'A WhatsApp-first community of families sharing experiences, insights, and support.' },
]

const missionVision = [
  {
    label: 'Our Mission',
    emoji: '🎯',
    text: 'Create a lifelong learning ecosystem that helps children pursue what they truly love — through hands-on, screen-free experiences that build real capability.',
    bg: 'bg-brand-orange-bg border-brand-orange-light',
    accent: 'text-brand-orange',
  },
  {
    label: 'Our Vision',
    emoji: '🌍',
    text: 'A generation of creators, inventors, problem-solvers, and responsible citizens — raised not by rote, but by genuine curiosity and the joy of making things.',
    bg: 'bg-brand-teal-light border-teal-200',
    accent: 'text-brand-teal',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="gradient-hero section-pad">
        <div className="container-pad">
          <div className="max-w-3xl mx-auto text-center">
            <span className="pill mb-6 inline-flex">🌱 Our Story</span>
            <h1 className="text-4xl md:text-5xl font-black text-brand-dark leading-tight text-balance">
              We asked a simple question —{' '}
              <span className="text-brand-orange">why don't children love learning?</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-brand-muted leading-relaxed">
              And then we spent years building the answer.
            </p>
          </div>
        </div>
      </section>

      {/* ─── STORY ─── */}
      <section className="section-pad bg-white">
        <div className="container-pad max-w-3xl">
          <div className="space-y-8 text-brand-muted leading-relaxed text-lg">
            <div>
              <h2 className="text-2xl font-bold text-brand-dark mb-4">The Problem We Saw</h2>
              <p>
                Walk into most Indian classrooms and you'll find something heartbreaking — children who
                are smart, curious, and full of potential, quietly becoming passive receivers of
                information. Memorising facts. Preparing for tests. Losing the spark that made them
                ask "why?" at age four.
              </p>
            </div>

            <div>
              <p>
                Meanwhile, at home, parents were watching their children disappear into screens — not
                because they wanted to, but because nothing else was offering the same level of
                engagement. The toys were too simple. The courses were too structured. The gap between
                "educational content" and genuine exploration was enormous.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-dark mb-4">What We Did About It</h2>
              <p>
                We started Laarish with a conviction: that the best learning happens when children are
                doing something real — something they care about, something that challenges them, and
                something that connects to a bigger story about who they might become.
              </p>
            </div>

            <div>
              <p>
                We brought together educators, child psychologists, designers, and technologists —
                and built learning systems that treat children as capable, curious humans. Not empty
                vessels to fill. Not customers to monetise. Not future exam scores.
              </p>
            </div>

            <div className="bg-brand-orange rounded-2xl p-6 text-white text-center">
              <p className="text-xl font-semibold">
                Laarish means "growth" — and that's what we're here for.
              </p>
              <p className="mt-2 text-white/80">
                Not just academic growth. Human growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── MISSION & VISION ─── */}
      <section className="section-pad bg-stone-50">
        <div className="container-pad">
          <div className="text-center mb-12">
            <h2 className="section-title">
              Why we wake up{' '}
              <span className="text-brand-orange">every morning</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {missionVision.map((item) => (
              <div key={item.label} className={`rounded-2xl border-2 ${item.bg} p-8`}>
                <div className="text-4xl mb-3">{item.emoji}</div>
                <div className={`text-xs font-bold uppercase tracking-wider ${item.accent} mb-2`}>
                  {item.label}
                </div>
                <p className="text-brand-dark leading-relaxed font-medium">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── VALUES ─── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Core Values</span>
            <h2 className="section-title">
              What we{' '}
              <span className="text-brand-orange">believe</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((val) => (
              <div key={val.title} className="card">
                <div className="text-4xl mb-3">{val.emoji}</div>
                <h3 className="font-bold text-brand-dark mb-2">{val.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHAT WE'VE BUILT ─── */}
      <section className="section-pad bg-stone-50">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Our Work</span>
            <h2 className="section-title">
              What Laarish{' '}
              <span className="text-brand-orange">has built</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {whatWeBuilt.map((item) => (
              <div key={item.title} className="flex gap-5 p-6 bg-white rounded-2xl border border-brand-border">
                <span className="text-4xl flex-shrink-0">{item.emoji}</span>
                <div>
                  <h3 className="font-bold text-brand-dark mb-1">{item.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TEAM ─── */}
      <section className="section-pad bg-white">
        <div className="container-pad max-w-3xl text-center">
          <span className="pill mb-4 inline-flex">Our Team</span>
          <h2 className="section-title mt-3 mb-6">
            The people behind{' '}
            <span className="text-brand-orange">Laarish</span>
          </h2>
          <div className="bg-stone-50 rounded-2xl border border-brand-border p-10">
            <div className="text-5xl mb-4">👥</div>
            <p className="text-brand-muted leading-relaxed">
              We're a growing team of educators, designers, engineers, and child development
              experts based in Bengaluru, India. We don't have massive bios or fancy titles —
              we have children we care about and a mission that gets us out of bed every day.
            </p>
            <p className="text-brand-muted leading-relaxed mt-4">
              If you believe what we believe, we'd love to hear from you.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/careers" className="btn-primary">
                Join Our Team
              </Link>
              <Link href="/contact" className="btn-secondary">
                Say Hello
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── LOCATION ─── */}
      <section className="section-pad bg-brand-dark text-white">
        <div className="container-pad text-center">
          <div className="text-5xl mb-5">📍</div>
          <h2 className="text-2xl font-bold mb-3">Rooted in Bengaluru, growing across India</h2>
          <p className="text-white/70 max-w-xl mx-auto leading-relaxed">
            We're based in Bengaluru and are building for every child in India — and eventually
            beyond. India-first means we design for our culture, our schools, and our families.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="https://shop.laarish.com" className="btn-primary">
              Browse Kits
            </Link>
            <Link href="/contact" className="btn-secondary">
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
