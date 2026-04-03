import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Careers — Laarish',
  description:
    'Join the Laarish team. We\'re building a world where every child has the chance to discover what they truly love.',
}

const roleCategories = [
  {
    emoji: '🎨',
    category: 'Design & Content',
    roles: [
      { title: 'UX Designer', type: 'Full-time', location: 'Bengaluru / Remote' },
      { title: 'Content Writer (Child Education Focus)', type: 'Full-time', location: 'Remote' },
      { title: 'Illustrator & Kit Designer', type: 'Contract', location: 'Remote' },
    ],
  },
  {
    emoji: '💻',
    category: 'Technology',
    roles: [
      { title: 'Full Stack Engineer (Next.js / Node)', type: 'Full-time', location: 'Bengaluru / Remote' },
      { title: 'AI/ML Engineer', type: 'Full-time', location: 'Bengaluru' },
      { title: 'Mobile Developer (React Native)', type: 'Full-time', location: 'Remote' },
    ],
  },
  {
    emoji: '📚',
    category: 'Education & Curriculum',
    roles: [
      { title: 'Curriculum Designer (Experiential Learning)', type: 'Full-time', location: 'Bengaluru' },
      { title: 'Child Psychologist (Consultant)', type: 'Contract', location: 'Remote' },
      { title: 'Teacher Training Facilitator', type: 'Part-time', location: 'Multiple cities' },
    ],
  },
  {
    emoji: '📈',
    category: 'Growth & Partnerships',
    roles: [
      { title: 'School Partnership Manager', type: 'Full-time', location: 'Multiple cities' },
      { title: 'Community & Social Media Lead', type: 'Full-time', location: 'Remote' },
      { title: 'Operations & Logistics Lead', type: 'Full-time', location: 'Bengaluru' },
    ],
  },
]

const whyLaarish = [
  { emoji: '🌱', title: 'Mission-driven work', desc: 'Every line of code, every lesson designed, every kit shipped — it all goes toward a child discovering their potential.' },
  { emoji: '🏡', title: 'Flexible & remote-first', desc: 'We care about output and impact, not where you sit. Most roles are fully or hybrid remote.' },
  { emoji: '🚀', title: 'Early-stage energy', desc: 'You\'ll have real ownership, real decisions, and real impact from day one — no bureaucracy, no waiting.' },
  { emoji: '🎓', title: 'Learning culture', desc: 'We\'re an experiential learning company — our team learns the same way we teach: by doing, reflecting, and growing.' },
  { emoji: '🤝', title: 'Great people', desc: 'We hire for values and curiosity as much as skills. The team is warm, sharp, and deeply committed to the mission.' },
  { emoji: '💰', title: 'Competitive compensation', desc: 'Fair pay, equity options for early employees, and benefits that treat you like a whole human being.' },
]

export default function CareersPage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="gradient-hero section-pad">
        <div className="container-pad">
          <div className="max-w-3xl mx-auto text-center">
            <span className="pill mb-6 inline-flex">🚀 Join the Team</span>
            <h1 className="text-4xl md:text-5xl font-black text-brand-dark leading-tight text-balance">
              Help us raise a{' '}
              <span className="text-brand-orange">generation of creators.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-brand-muted leading-relaxed">
              At Laarish, your work doesn't end at a screen — it ripples into classrooms,
              playrooms, and the futures of real children.
            </p>
          </div>
        </div>
      </section>

      {/* ─── WHY LAARISH ─── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Why Us</span>
            <h2 className="section-title">
              Why people choose to{' '}
              <span className="text-brand-orange">work at Laarish</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyLaarish.map((item) => (
              <div key={item.title} className="card">
                <div className="text-4xl mb-3">{item.emoji}</div>
                <h3 className="font-bold text-brand-dark mb-2">{item.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── OPEN ROLES ─── */}
      <section className="section-pad bg-stone-50">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Open Positions</span>
            <h2 className="section-title">
              Find your place in the{' '}
              <span className="text-brand-orange">Laarish story</span>
            </h2>
          </div>

          <div className="space-y-8">
            {roleCategories.map((cat) => (
              <div key={cat.category}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{cat.emoji}</span>
                  <h3 className="text-xl font-bold text-brand-dark">{cat.category}</h3>
                </div>
                <div className="space-y-3">
                  {cat.roles.map((role) => (
                    <div
                      key={role.title}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-white rounded-xl border border-brand-border hover:border-brand-orange hover:shadow-sm transition-all duration-200"
                    >
                      <div className="mb-3 sm:mb-0">
                        <h4 className="font-semibold text-brand-dark">{role.title}</h4>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-brand-muted bg-stone-100 px-2 py-0.5 rounded-full">
                            {role.type}
                          </span>
                          <span className="text-xs text-brand-muted">📍 {role.location}</span>
                        </div>
                      </div>
                      <Link
                        href={`/contact?role=${encodeURIComponent(role.title)}`}
                        className="btn-primary text-sm px-5 py-2 flex-shrink-0"
                      >
                        Apply →
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── OPEN APPLICATION ─── */}
      <section className="section-pad bg-white">
        <div className="container-pad max-w-2xl text-center">
          <div className="text-5xl mb-5">💌</div>
          <h2 className="section-title mb-4">
            Don't see the right role?
          </h2>
          <p className="text-brand-muted text-lg mb-8 leading-relaxed">
            We hire for attitude and values more than job titles. If you believe in what
            Laarish is building — and you can contribute meaningfully — we want to hear
            from you.
          </p>
          <Link href="/contact" className="btn-primary text-base px-10 py-4">
            Send Us an Open Application
          </Link>
        </div>
      </section>

      {/* ─── VALUES ─── */}
      <section className="section-pad bg-brand-orange">
        <div className="container-pad text-center text-white">
          <h2 className="text-3xl font-bold mb-4">We look for these in everyone we hire</h2>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {[
              'Genuine curiosity',
              'Ownership mindset',
              'Empathy for children',
              'Comfort with ambiguity',
              'Learning-first attitude',
              'Clear communication',
              'Bias for action',
              'Collaboration over ego',
            ].map((val) => (
              <span
                key={val}
                className="bg-white/20 border border-white/30 text-white px-4 py-2 rounded-full text-sm font-medium"
              >
                {val}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
