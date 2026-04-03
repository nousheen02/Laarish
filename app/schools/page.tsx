import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'For Schools & Teachers — Laarish',
  description:
    'Transform your classroom with experiential learning kits, lesson frameworks, and the Super Teacher program. Bridge theory and real life.',
}

const lessonFlow = [
  {
    step: '1',
    emoji: '🤔',
    title: 'Curiosity',
    desc: 'Start with a question or real-world provocation that makes students lean forward.',
  },
  {
    step: '2',
    emoji: '🛠️',
    title: 'Hands-On',
    desc: 'Students work with Laarish kits — building, testing, and discovering through doing.',
  },
  {
    step: '3',
    emoji: '💥',
    title: 'Challenge',
    desc: 'A well-timed problem or constraint pushes thinking deeper and tests understanding.',
  },
  {
    step: '4',
    emoji: '🪞',
    title: 'Reflection',
    desc: 'Guided questions help students make meaning — connecting activity to concept.',
  },
  {
    step: '5',
    emoji: '📝',
    title: 'Exam Bridge',
    desc: 'Activities align with curriculum objectives — so students remember and perform.',
  },
]

const offerings = [
  {
    emoji: '📦',
    title: 'Classroom Kits',
    desc: 'Subject-aligned, profession-themed kits that plug into any lesson. No prep required — just open and begin.',
    tag: 'Easy to use',
    tagColor: 'pill',
  },
  {
    emoji: '📋',
    title: 'Lesson Frameworks',
    desc: 'Complete activity guides, discussion prompts, and curriculum bridges written by experienced educators.',
    tag: 'Curriculum-ready',
    tagColor: 'pill-teal',
  },
  {
    emoji: '👩‍🏫',
    title: 'Super Teacher Training',
    desc: 'A professional development program that transforms how teachers teach — through experiential methods, child psychology, and AI tools.',
    tag: 'High impact',
    tagColor: 'pill-yellow',
  },
]

const programOptions = [
  {
    type: 'Pilot Program',
    emoji: '🧪',
    ideal: 'Try before you commit',
    duration: '4–6 weeks',
    includes: [
      '3 classroom kits (up to 30 students)',
      'One lesson framework guide',
      '1 teacher orientation session',
      'Post-pilot feedback report',
    ],
    cta: 'Start a Pilot',
    href: '/contact',
    style: 'border-2 border-brand-orange bg-brand-orange-bg',
    ctaStyle: 'btn-primary',
  },
  {
    type: 'Full School Program',
    emoji: '🏫',
    ideal: 'School-wide transformation',
    duration: 'Academic year',
    includes: [
      'Kits for all grade levels',
      'Full lesson plan library',
      'Super Teacher training for staff',
      'Quarterly school reports',
      'Dedicated support contact',
    ],
    cta: 'Book a Discovery Call',
    href: '/contact',
    style: 'border-2 border-brand-teal bg-brand-teal-light',
    ctaStyle: 'btn-teal',
  },
]

const benefits = [
  { emoji: '📈', label: 'Better retention', desc: 'Students remember what they do, not just what they hear.' },
  { emoji: '🎯', label: 'Curriculum alignment', desc: 'Every activity maps to learning objectives — no trade-off.' },
  { emoji: '🧠', label: 'Teacher confidence', desc: 'Teachers feel equipped and energised, not overwhelmed.' },
  { emoji: '🌍', label: 'Real-world readiness', desc: 'Students graduate with skills, not just grades.' },
]

export default function SchoolsPage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="gradient-hero section-pad">
        <div className="container-pad">
          <div className="max-w-3xl mx-auto text-center">
            <span className="pill-teal mb-6 inline-flex">🏫 For Schools & Teachers</span>
            <h1 className="text-4xl md:text-5xl font-black text-brand-dark leading-tight text-balance">
              Your students are ready to{' '}
              <span className="text-brand-teal">discover.</span>{' '}
              Is your classroom?
            </h1>
            <p className="mt-6 text-lg md:text-xl text-brand-muted leading-relaxed">
              Laarish brings experiential learning to your school — through kits, lesson
              frameworks, and teacher training that actually transforms how children learn.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-teal text-base px-8 py-4">
                Book a Discovery Call →
              </Link>
              <Link href="/super-teacher" className="btn-secondary text-base px-8 py-4">
                Super Teacher Program
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROBLEM ─── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="pill mb-4 inline-flex">The Challenge</span>
              <h2 className="section-title mt-3 mb-5">
                Theory-heavy education is{' '}
                <span className="text-brand-orange">leaving students behind</span>
              </h2>
              <div className="space-y-4">
                {[
                  { emoji: '📖', text: 'Students memorise concepts but can\'t apply them to real situations.' },
                  { emoji: '😴', text: 'Passive learning creates disengaged classrooms and frustrated teachers.' },
                  { emoji: '🎓', text: 'Graduates are exam-ready but not life-ready.' },
                  { emoji: '🤷', text: 'Teachers want to teach differently — but lack the tools and training.' },
                ].map((item) => (
                  <div key={item.text} className="flex gap-3 p-4 rounded-xl bg-stone-50 border border-brand-border">
                    <span className="text-2xl flex-shrink-0">{item.emoji}</span>
                    <p className="text-brand-muted leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-brand-teal rounded-2xl p-8 text-white">
              <div className="text-5xl mb-5">✨</div>
              <h3 className="text-2xl font-bold mb-4">Laarish changes this.</h3>
              <p className="text-white/80 leading-relaxed mb-6">
                We give schools everything they need to make learning tangible, meaningful,
                and memorable — without disrupting the curriculum.
              </p>
              <ul className="space-y-3">
                {[
                  'Hands-on kits that teachers love using',
                  'Lesson plans that save hours of prep',
                  'Training that builds teacher confidence',
                  'Real skills alongside exam performance',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <span className="text-brand-yellow">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── LESSON FLOW ─── */}
      <section className="section-pad bg-stone-50">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill-teal mb-4 inline-flex">Pedagogy</span>
            <h2 className="section-title">
              A lesson flow that{' '}
              <span className="text-brand-teal">actually works</span>
            </h2>
            <p className="section-sub">
              The Laarish lesson model turns any classroom activity into a rich
              learning experience — from first spark to exam confidence.
            </p>
          </div>

          <div className="relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-brand-teal-light" />

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-5 relative z-10">
              {lessonFlow.map((step) => (
                <div key={step.step} className="card text-center">
                  <div className="w-10 h-10 rounded-full bg-brand-teal text-white flex items-center justify-center font-bold text-sm mx-auto mb-4">
                    {step.step}
                  </div>
                  <div className="text-3xl mb-2">{step.emoji}</div>
                  <h4 className="font-bold text-brand-dark mb-1">{step.title}</h4>
                  <p className="text-xs text-brand-muted leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHAT WE OFFER ─── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Our Offerings</span>
            <h2 className="section-title">
              Everything your school needs —{' '}
              <span className="text-brand-orange">in one place</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offerings.map((item) => (
              <div key={item.title} className="card">
                <div className="text-5xl mb-4">{item.emoji}</div>
                <span className={item.tagColor}>{item.tag}</span>
                <h3 className="text-xl font-bold text-brand-dark mt-3 mb-2">{item.title}</h3>
                <p className="text-brand-muted leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROGRAM OPTIONS ─── */}
      <section className="section-pad bg-stone-50">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Get Started</span>
            <h2 className="section-title">
              Start small or go{' '}
              <span className="text-brand-orange">school-wide</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {programOptions.map((option) => (
              <div key={option.type} className={`rounded-2xl p-8 ${option.style}`}>
                <div className="text-4xl mb-3">{option.emoji}</div>
                <h3 className="text-xl font-bold text-brand-dark">{option.type}</h3>
                <p className="text-sm text-brand-muted mt-1 mb-2">
                  <span className="font-medium">Ideal for:</span> {option.ideal}
                </p>
                <p className="text-sm text-brand-muted mb-5">
                  <span className="font-medium">Duration:</span> {option.duration}
                </p>
                <ul className="space-y-2 mb-6">
                  {option.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2 text-sm text-brand-dark">
                      <span className="text-brand-orange mt-0.5">✓</span> {inc}
                    </li>
                  ))}
                </ul>
                <Link href={option.href} className={`${option.ctaStyle} w-full`}>
                  {option.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BENEFITS ─── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Why Laarish</span>
            <h2 className="section-title">
              Results that{' '}
              <span className="text-brand-orange">matter to schools</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {benefits.map((item) => (
              <div key={item.label} className="card text-center">
                <div className="text-4xl mb-3">{item.emoji}</div>
                <h4 className="font-bold text-brand-dark mb-2">{item.label}</h4>
                <p className="text-sm text-brand-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="section-pad bg-brand-dark text-white">
        <div className="container-pad">
          <div className="max-w-3xl mx-auto text-center">
            <div className="text-5xl mb-5">🏫</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to make your school unforgettable?
            </h2>
            <p className="text-white/70 text-lg mb-8">
              Let's talk. We'll understand your school's needs and design a program
              that fits — without disrupting what already works.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-teal text-base px-10 py-4">
                Book a Call
              </Link>
              <Link href="/super-teacher" className="btn-secondary text-base px-10 py-4">
                Super Teacher Program
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
