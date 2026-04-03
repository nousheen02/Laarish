import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Laarish — Play that quietly builds their future',
}

const pillars = [
  {
    emoji: '🔭',
    pill: 'Vision Discovery',
    title: 'Find what your child loves — for real',
    desc: 'AI-guided profession journeys paired with hands-on kits help children explore careers like scientist, chef, architect, and more — at their own pace.',
    href: '/vision-discovery',
    color: 'bg-brand-orange-bg border-brand-orange-light',
    pillClass: 'pill',
  },
  {
    emoji: '🧰',
    pill: 'Experiential Kits',
    title: 'Play that teaches real skills',
    desc: 'Each screen-free kit is crafted for a specific profession and age group — packed with materials, missions, and reflection activities kids remember forever.',
    href: 'https://shop.laarish.com',
    color: 'bg-brand-yellow-light border-yellow-200',
    pillClass: 'pill-yellow',
  },
  {
    emoji: '👩‍🏫',
    pill: 'Super Teacher',
    title: 'Teachers who spark, not just teach',
    desc: 'Our Super Teacher program trains educators in experiential methods, AI-enhanced insights, and child psychology — transforming classrooms into discovery zones.',
    href: '/super-teacher',
    color: 'bg-brand-teal-light border-brand-teal-light',
    pillClass: 'pill-teal',
  },
]

const steps = [
  {
    num: '1',
    emoji: '📦',
    title: 'Pick a kit',
    desc: 'Choose by age or profession — from future doctors to young architects.',
  },
  {
    num: '2',
    emoji: '📱',
    title: 'Scan the QR',
    desc: 'Unlock your child\'s personal AI mentor — missions, stories, and guidance.',
  },
  {
    num: '3',
    emoji: '🛠️',
    title: 'Build + Explore',
    desc: 'Hands-on activities that challenge, delight, and teach real skills.',
  },
  {
    num: '4',
    emoji: '💡',
    title: 'Reflect + Grow',
    desc: 'Guided reflection helps children connect what they did to who they can become.',
  },
]

const problems = [
  {
    emoji: '📵',
    title: 'Too much screen time',
    desc: 'Average Indian child spends 6+ hours daily on screens. Learning is happening — but is it the right kind?',
  },
  {
    emoji: '🎓',
    title: 'No real-world skills',
    desc: 'School prepares children for exams. But life needs curiosity, creativity, and confidence too.',
  },
  {
    emoji: '😟',
    title: 'Parents feel lost',
    desc: 'Which toy? Which activity? Which course? Parents want to help — but the choices are overwhelming.',
  },
]

const trustItems = [
  { emoji: '🌿', label: 'Eco-friendly materials', sub: 'Safe, non-toxic, planet-conscious' },
  { emoji: '🔒', label: 'No ads. Ever.', sub: 'Your child\'s attention is not for sale' },
  { emoji: '👨‍👩‍👧', label: 'Parent-controlled', sub: 'You decide what, when, and how much' },
  { emoji: '🏆', label: 'Skills over marks', sub: 'Curiosity is the real foundation' },
  { emoji: '🤝', label: 'Community-backed', sub: 'Join a growing WhatsApp community' },
  { emoji: '🇮🇳', label: 'India-first design', sub: 'Built for our children, our culture' },
]

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────── */}
      <section className="gradient-hero overflow-hidden">
        <div className="container-pad section-pad">
          <div className="max-w-3xl mx-auto text-center">
            <span className="pill mb-6 inline-flex">🌱 Experiential Learning for Kids</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-brand-dark leading-[1.1] text-balance">
              Play that{' '}
              <span className="relative inline-block">
                <span className="text-brand-orange">quietly</span>
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 200 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 6 C50 2, 150 2, 198 6"
                    stroke="#FBBF24"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              builds their future.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-brand-muted leading-relaxed max-w-xl mx-auto">
              Screen-free, profession-led kits turning every moment of play into
              real-world skills — for ages 0 to 16.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/parents" className="btn-primary text-base px-8 py-4">
                I'm a Parent →
              </Link>
              <Link href="/schools" className="btn-secondary text-base px-8 py-4">
                For Schools & Teachers
              </Link>
            </div>
            <p className="mt-6 text-sm text-brand-muted">
              Trusted by families across India 🇮🇳
            </p>
          </div>

          {/* Hero Visual */}
          <div className="mt-16 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              { emoji: '🔬', label: 'Young Scientist', age: 'Ages 6–10', bg: 'bg-orange-100' },
              { emoji: '👨‍🍳', label: 'Little Chef', age: 'Ages 4–8', bg: 'bg-yellow-100' },
              { emoji: '🏗️', label: 'Mini Architect', age: 'Ages 8–14', bg: 'bg-teal-100' },
            ].map((card) => (
              <div
                key={card.label}
                className={`${card.bg} rounded-2xl p-5 text-center animate-float`}
                style={{ animationDelay: `${Math.random() * 1}s` }}
              >
                <div className="text-4xl mb-2">{card.emoji}</div>
                <div className="font-semibold text-brand-dark text-sm">{card.label}</div>
                <div className="text-xs text-brand-muted mt-0.5">{card.age}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROBLEM ──────────────────────────────────────── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">The Problem</span>
            <h2 className="section-title">
              Something is missing from{' '}
              <span className="text-brand-orange">how children learn today</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {problems.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border-2 border-brand-border p-6 md:p-8 hover:border-brand-orange transition-colors duration-200"
              >
                <div className="text-4xl mb-4">{p.emoji}</div>
                <h3 className="text-xl font-bold text-brand-dark mb-2">{p.title}</h3>
                <p className="text-brand-muted leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-brand-orange rounded-2xl p-8 text-center text-white">
            <p className="text-xl font-semibold">
              Laarish fills the gap between classroom and real life —
            </p>
            <p className="text-white/80 mt-2 text-lg">
              through play, exploration, and guided discovery.
            </p>
          </div>
        </div>
      </section>

      {/* ─── 3 PILLARS ────────────────────────────────────── */}
      <section className="section-pad bg-stone-50">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">What We Offer</span>
            <h2 className="section-title">
              Three ways Laarish{' '}
              <span className="text-brand-orange">ignites potential</span>
            </h2>
            <p className="section-sub">
              Each offering works alone — but together, they create a complete
              learning ecosystem your child grows with.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <Link
                key={pillar.title}
                href={pillar.href}
                className={`block rounded-2xl border-2 ${pillar.color} p-6 md:p-8 group hover:-translate-y-1 transition-transform duration-200`}
              >
                <div className="text-5xl mb-4">{pillar.emoji}</div>
                <span className={`${pillar.pillClass} mb-3`}>{pillar.pill}</span>
                <h3 className="text-xl font-bold text-brand-dark mt-3 mb-2 group-hover:text-brand-orange transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-brand-muted leading-relaxed text-sm">{pillar.desc}</p>
                <div className="mt-5 text-brand-orange font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more <span>→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─────────────────────────────────── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Simple Process</span>
            <h2 className="section-title">
              From box to breakthrough —{' '}
              <span className="text-brand-orange">in 4 steps</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={step.title} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-brand-orange-light -translate-x-6 z-0" />
                )}
                <div className="card text-center relative z-10">
                  <div className="step-number mx-auto mb-4">{step.num}</div>
                  <div className="text-3xl mb-3">{step.emoji}</div>
                  <h3 className="font-bold text-brand-dark mb-2">{step.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHO IT'S FOR ─────────────────────────────────── */}
      <section className="section-pad bg-stone-50">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Built For You</span>
            <h2 className="section-title">
              Whether you're a{' '}
              <span className="text-brand-orange">parent or educator</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Parents */}
            <div className="bg-brand-orange-bg rounded-2xl p-8 md:p-10 border-2 border-brand-orange-light">
              <div className="text-5xl mb-4">👨‍👩‍👧</div>
              <h3 className="text-2xl font-bold text-brand-dark mb-3">For Parents</h3>
              <p className="text-brand-muted mb-6 leading-relaxed">
                Want your child to grow up curious, confident, and capable? Laarish kits are
                designed to make parenting easier — and childhood more meaningful.
              </p>
              <ul className="space-y-2 mb-8">
                {[
                  'Kits for every age (0–16)',
                  'No screen time required',
                  'Safe, eco-friendly materials',
                  'Guided by child psychology',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-brand-dark">
                    <span className="text-brand-orange">✓</span> {item}
                  </li>
                ))}
              </ul>
              <Link href="/parents" className="btn-primary">
                Explore for Parents →
              </Link>
            </div>

            {/* Teachers */}
            <div className="bg-brand-teal-light rounded-2xl p-8 md:p-10 border-2 border-teal-200">
              <div className="text-5xl mb-4">🏫</div>
              <h3 className="text-2xl font-bold text-brand-dark mb-3">For Schools & Teachers</h3>
              <p className="text-brand-muted mb-6 leading-relaxed">
                Transform your classroom from a place of memorisation to a space of discovery —
                with lesson frameworks, kits, and teacher training that actually works.
              </p>
              <ul className="space-y-2 mb-8">
                {[
                  'Plug-in to any curriculum',
                  'Lesson plans & activity guides',
                  'Super Teacher training program',
                  'School-wide pilot options',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-brand-dark">
                    <span className="text-brand-teal">✓</span> {item}
                  </li>
                ))}
              </ul>
              <Link href="/schools" className="btn-teal">
                Explore for Schools →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── AI EXPLAINER ─────────────────────────────────── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="max-w-3xl mx-auto">
            <div className="rounded-2xl bg-brand-dark text-white p-8 md:p-12">
              <span className="pill-teal mb-4 inline-flex">Technology</span>
              <h2 className="text-2xl md:text-3xl font-bold mt-3 mb-4">
                Where does AI fit in?
              </h2>
              <p className="text-white/70 leading-relaxed mb-8">
                AI in Laarish is a guide — not a gimmick. It helps children discover missions,
                supports teachers with insights, and never replaces the joy of doing things by hand.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  {
                    emoji: '🧒',
                    title: 'For Children',
                    desc: 'A personal AI mentor that speaks simply, asks great questions, and celebrates progress.',
                  },
                  {
                    emoji: '👩‍🏫',
                    title: 'For Teachers',
                    desc: 'Insights on each child\'s learning style, interests, and next best challenges.',
                  },
                  {
                    emoji: '👨‍👩‍👧',
                    title: 'For Parents',
                    desc: 'Full data control. No ads. No tracking. You decide what your child sees.',
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-white/10 rounded-xl p-5">
                    <div className="text-3xl mb-2">{item.emoji}</div>
                    <h4 className="font-semibold mb-1">{item.title}</h4>
                    <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TRUST ────────────────────────────────────────── */}
      <section className="section-pad bg-stone-50">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Our Promise</span>
            <h2 className="section-title">
              Built with love.{' '}
              <span className="text-brand-orange">Built to last.</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {trustItems.map((item) => (
              <div key={item.label} className="card text-center">
                <div className="text-4xl mb-3">{item.emoji}</div>
                <h4 className="font-bold text-brand-dark mb-1">{item.label}</h4>
                <p className="text-sm text-brand-muted">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── COMMUNITY CTA ────────────────────────────────── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="max-w-2xl mx-auto text-center">
            <div className="text-6xl mb-6">💬</div>
            <h2 className="section-title mb-4">
              Join the Laarish{' '}
              <span className="text-brand-orange">community</span>
            </h2>
            <p className="text-brand-muted text-lg mb-8">
              Connect with 1,000+ parents and teachers who believe curiosity is the most
              important skill a child can have.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="https://wa.me/919999999999"
                className="btn-primary text-base px-8 py-4"
              >
                💬 Join WhatsApp Community
              </Link>
              <Link href="/contact" className="btn-secondary text-base px-8 py-4">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
