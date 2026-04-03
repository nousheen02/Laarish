import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Vision Discovery — Laarish',
  description:
    'AI-guided profession journeys paired with hands-on kits. Help your child discover what they truly love — at their own pace.',
}

const journeySteps = [
  {
    num: '01',
    emoji: '📦',
    title: 'Unbox a profession kit',
    desc: 'Your child receives a curated kit themed around a real profession — scientist, chef, farmer, architect, and more.',
  },
  {
    num: '02',
    emoji: '🤖',
    title: 'Meet their AI mentor',
    desc: 'Scanning the QR code activates a friendly AI guide — not a chatbot, but a story-driven mentor that speaks your child\'s language.',
  },
  {
    num: '03',
    emoji: '🎯',
    title: 'Complete missions',
    desc: 'Each mission is a small challenge that builds real skills — problem-solving, observation, creativity, and critical thinking.',
  },
  {
    num: '04',
    emoji: '🌱',
    title: 'Grow the vision',
    desc: 'As your child completes journeys, patterns emerge — showing you and them what they truly love and what they\'re naturally great at.',
  },
]

const ageDepth = [
  {
    range: '4 – 7',
    label: 'Spark Stage',
    emoji: '✨',
    color: 'bg-pink-50 border-pink-200',
    style: 'Storytelling-based missions. Simple questions. Lots of play.',
    skills: ['Observation', 'Sensory learning', 'Asking "why?"'],
  },
  {
    range: '8 – 12',
    label: 'Explore Stage',
    emoji: '🔭',
    color: 'bg-brand-orange-bg border-brand-orange-light',
    style: 'Project-based challenges. Multiple professions. Comparing interests.',
    skills: ['Problem-solving', 'Creativity', 'Research basics'],
  },
  {
    range: '13 – 16',
    label: 'Focus Stage',
    emoji: '🎯',
    color: 'bg-brand-teal-light border-teal-200',
    style: 'Deep dives. Real-world projects. Career path mapping.',
    skills: ['Strategic thinking', 'Self-awareness', 'Goal setting'],
  },
]

const privacyPoints = [
  { emoji: '🔒', title: 'No data sold', desc: 'Your child\'s learning data stays within Laarish. It is never sold or shared with third parties.' },
  { emoji: '👨‍👩‍👧', title: 'Parent dashboard', desc: 'Parents have full visibility into their child\'s journey — and full control over what the AI can access.' },
  { emoji: '📵', title: 'No social features', desc: 'No followers. No comments. No comparison. Just your child and their personal journey.' },
  { emoji: '🛡️', title: 'Child-safe AI', desc: 'Our AI is specifically trained to interact with children safely, positively, and without manipulation.' },
]

const professions = [
  { emoji: '🔬', label: 'Scientist' },
  { emoji: '👨‍🍳', label: 'Chef' },
  { emoji: '🏗️', label: 'Architect' },
  { emoji: '🌾', label: 'Farmer' },
  { emoji: '🎨', label: 'Artist' },
  { emoji: '⚕️', label: 'Doctor' },
  { emoji: '🚀', label: 'Engineer' },
  { emoji: '📚', label: 'Writer' },
  { emoji: '🎭', label: 'Performer' },
  { emoji: '🌿', label: 'Ecologist' },
  { emoji: '💻', label: 'Technologist' },
  { emoji: '🏛️', label: 'Historian' },
]

export default function VisionDiscoveryPage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="gradient-hero section-pad">
        <div className="container-pad">
          <div className="max-w-3xl mx-auto text-center">
            <span className="pill mb-6 inline-flex">🔭 Vision Discovery</span>
            <h1 className="text-4xl md:text-5xl font-black text-brand-dark leading-tight text-balance">
              What does your child{' '}
              <span className="text-brand-orange">truly love?</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-brand-muted leading-relaxed">
              Vision Discovery is Laarish's AI-guided journey program — helping children
              explore professions hands-on and discover what genuinely excites them.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="https://shop.laarish.com" className="btn-primary text-base px-8 py-4">
                Start the Journey →
              </Link>
              <Link href="/parents" className="btn-secondary text-base px-8 py-4">
                For Parents
              </Link>
            </div>
          </div>

          {/* Profession Tags */}
          <div className="mt-16 flex flex-wrap gap-3 justify-center max-w-2xl mx-auto">
            {professions.map((p) => (
              <span
                key={p.label}
                className="flex items-center gap-2 bg-white border border-brand-border rounded-full px-4 py-2 text-sm font-medium text-brand-dark shadow-sm"
              >
                {p.emoji} {p.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHAT IS IT ─── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="pill mb-4 inline-flex">The Concept</span>
              <h2 className="section-title mt-3 mb-5">
                Not just a quiz.{' '}
                <span className="text-brand-orange">A real journey.</span>
              </h2>
              <p className="text-brand-muted leading-relaxed mb-5">
                Most "career discovery" tools are questionnaires that spit out a profession.
                Vision Discovery is different — it puts children inside a profession through
                real, hands-on activity, and lets genuine interest emerge naturally.
              </p>
              <p className="text-brand-muted leading-relaxed">
                AI acts as a supportive guide — asking great questions, celebrating progress,
                and helping children reflect on what they loved (and didn't love) about each
                experience.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { emoji: '📖', title: 'Story-driven', desc: 'Each profession has a narrative that draws children in.' },
                { emoji: '🎯', title: 'Mission-based', desc: 'Small, achievable challenges that build confidence.' },
                { emoji: '🤝', title: 'Human-first', desc: 'AI guides — humans (parents, teachers) remain central.' },
                { emoji: '🌱', title: 'Evolves with age', desc: 'Journeys deepen as children grow older.' },
              ].map((item) => (
                <div key={item.title} className="card">
                  <div className="text-3xl mb-2">{item.emoji}</div>
                  <h4 className="font-bold text-brand-dark mb-1 text-sm">{item.title}</h4>
                  <p className="text-xs text-brand-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── JOURNEY STEPS ─── */}
      <section className="section-pad bg-stone-50">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">How It Works</span>
            <h2 className="section-title">
              A journey that unfolds{' '}
              <span className="text-brand-orange">step by step</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {journeySteps.map((step) => (
              <div key={step.num} className="flex gap-5 p-6 bg-white rounded-2xl border border-brand-border">
                <div className="flex-shrink-0">
                  <div className="step-number">{step.num}</div>
                </div>
                <div>
                  <div className="text-3xl mb-1">{step.emoji}</div>
                  <h3 className="font-bold text-brand-dark mb-1">{step.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── AGE DEPTH ─── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Age-Appropriate Depth</span>
            <h2 className="section-title">
              The journey deepens as{' '}
              <span className="text-brand-orange">your child grows</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ageDepth.map((stage) => (
              <div key={stage.range} className={`rounded-2xl border-2 ${stage.color} p-6 md:p-8`}>
                <div className="text-5xl mb-4">{stage.emoji}</div>
                <div className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-1">
                  Ages {stage.range}
                </div>
                <h3 className="text-xl font-bold text-brand-dark mb-2">{stage.label}</h3>
                <p className="text-sm text-brand-muted mb-4 leading-relaxed italic">{stage.style}</p>
                <div className="space-y-1.5">
                  {stage.skills.map((skill) => (
                    <div key={skill} className="flex items-center gap-2 text-sm text-brand-dark">
                      <span className="text-brand-orange text-xs">●</span> {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── AI EXPLAINER ─── */}
      <section className="section-pad bg-brand-dark text-white">
        <div className="container-pad max-w-4xl">
          <div className="text-center mb-12">
            <span className="pill-teal mb-4 inline-flex">Technology</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              The AI in Vision Discovery
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-brand-yellow mb-4">What AI does</h3>
              <ul className="space-y-3">
                {[
                  'Tells stories and sets the scene for each profession',
                  'Asks thoughtful questions during and after activities',
                  'Celebrates progress and builds confidence',
                  'Tracks which activities sparked the most interest',
                  'Helps parents understand their child\'s emerging passions',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/80">
                    <span className="text-brand-teal mt-0.5 flex-shrink-0">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-red-400 mb-4">What AI does NOT do</h3>
              <ul className="space-y-3">
                {[
                  'Replace human connection or parental involvement',
                  'Make decisions about your child\'s future',
                  'Collect or sell your child\'s data',
                  'Show ads or manipulate behaviour',
                  'Replace real teachers or mentors',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/80">
                    <span className="text-red-400 mt-0.5 flex-shrink-0">✗</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PRIVACY ─── */}
      <section className="section-pad bg-stone-50">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Privacy & Safety</span>
            <h2 className="section-title">
              Your child's data is{' '}
              <span className="text-brand-orange">yours</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {privacyPoints.map((item) => (
              <div key={item.title} className="flex gap-4 p-6 bg-white rounded-2xl border border-brand-border">
                <span className="text-3xl flex-shrink-0">{item.emoji}</span>
                <div>
                  <h4 className="font-bold text-brand-dark mb-1">{item.title}</h4>
                  <p className="text-sm text-brand-muted leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="section-pad bg-white">
        <div className="container-pad text-center">
          <div className="text-6xl mb-5">🔭</div>
          <h2 className="section-title mb-4">
            Begin your child's{' '}
            <span className="text-brand-orange">Vision Discovery journey</span>
          </h2>
          <p className="section-sub mb-8">
            Start with a single kit. Unlock a world of self-knowledge, hands-on
            skills, and genuine passion.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="https://shop.laarish.com" className="btn-primary text-base px-10 py-4">
              Explore Vision Discovery Kits
            </Link>
            <Link href="/contact" className="btn-secondary text-base px-10 py-4">
              Ask a Question
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
