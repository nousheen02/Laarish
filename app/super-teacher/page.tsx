import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Super Teacher Program — Laarish',
  description:
    'Join the Super Teacher program and transform how you teach. Learn experiential methods, child psychology, and AI-enhanced insights to spark real learning.',
}

const whatTeachersLearn = [
  {
    emoji: '🧠',
    title: 'Child Psychology',
    desc: 'Understand how children learn, what truly motivates them, and how to design experiences for different developmental stages.',
  },
  {
    emoji: '🛠️',
    title: 'Experiential Teaching',
    desc: 'Master hands-on lesson design — activity-based, inquiry-driven, and deeply memorable for students.',
  },
  {
    emoji: '🤖',
    title: 'AI as a Teaching Tool',
    desc: 'Learn how to use AI insights to understand individual students better — not replace human connection, but enhance it.',
  },
  {
    emoji: '🪞',
    title: 'Reflective Practice',
    desc: 'Build the habit of observing, questioning, and improving your own teaching — continuously.',
  },
  {
    emoji: '🎯',
    title: 'Profession-Led Facilitation',
    desc: 'How to run Laarish profession kits in a classroom setting — with confidence and creativity.',
  },
  {
    emoji: '🤝',
    title: 'Parent Engagement',
    desc: 'Strategies to bring parents into the learning journey — turning them from spectators into partners.',
  },
]

const programBenefits = [
  { emoji: '📜', label: 'Official Certification', desc: 'Become a certified Laarish Super Teacher — recognised across our school network.' },
  { emoji: '🌐', label: 'National Community', desc: 'Join a community of passionate educators transforming classrooms across India.' },
  { emoji: '📦', label: 'Full Kit Access', desc: 'Access to all Laarish profession kits for your classroom throughout the program.' },
  { emoji: '📊', label: 'Student Insights', desc: 'AI-powered dashboards showing each student\'s progress, interests, and next challenges.' },
  { emoji: '📅', label: 'Ongoing Support', desc: 'Monthly live sessions, resource updates, and a dedicated program coordinator.' },
  { emoji: '🏆', label: 'Recognition', desc: 'Super Teachers are featured in our community and recommended to partner schools.' },
]

const programFormat = [
  {
    phase: 'Phase 1',
    title: 'Foundation',
    duration: '2 weeks',
    emoji: '🌱',
    desc: 'Self-paced modules on child psychology, experiential learning theory, and the Laarish pedagogy framework.',
  },
  {
    phase: 'Phase 2',
    title: 'Practice',
    duration: '4 weeks',
    emoji: '🔨',
    desc: 'Live workshops, peer collaboration, and real classroom implementation with expert observation and feedback.',
  },
  {
    phase: 'Phase 3',
    title: 'Mastery',
    duration: '2 weeks',
    emoji: '🎓',
    desc: 'Certification assessment, community induction, and designing your own Laarish-integrated lesson unit.',
  },
]

const forSchools = [
  { emoji: '📈', title: 'Measurable impact', desc: 'Track student engagement, skill development, and academic alignment through Laarish dashboards.' },
  { emoji: '🧑‍🏫', title: 'Energised teachers', desc: 'Super Teachers report higher job satisfaction and stronger student relationships.' },
  { emoji: '🌍', title: 'School reputation', desc: 'Be known as a school that prepares children for life — not just exams.' },
  { emoji: '🏛️', title: 'Curriculum integration', desc: 'Super Teachers know how to embed experiential activities without disrupting core syllabus delivery.' },
]

export default function SuperTeacherPage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="gradient-hero section-pad">
        <div className="container-pad">
          <div className="max-w-3xl mx-auto text-center">
            <span className="pill-teal mb-6 inline-flex">👩‍🏫 Super Teacher Program</span>
            <h1 className="text-4xl md:text-5xl font-black text-brand-dark leading-tight text-balance">
              Teaching that{' '}
              <span className="text-brand-teal">sparks.</span>{' '}
              Not just delivers.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-brand-muted leading-relaxed">
              The Super Teacher program gives educators the mindset, methods, and tools to
              transform their classrooms into places children never want to leave.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="https://superteacher.laarish.com"
                className="btn-teal text-base px-8 py-4"
              >
                Join the Waitlist →
              </Link>
              <Link href="/schools" className="btn-secondary text-base px-8 py-4">
                For Schools
              </Link>
            </div>
            <p className="mt-6 text-sm text-brand-muted">
              Limited seats per cohort · Applications open year-round
            </p>
          </div>
        </div>
      </section>

      {/* ─── WHAT IS SUPER TEACHER ─── */}
      <section className="section-pad bg-white">
        <div className="container-pad max-w-3xl">
          <div className="text-center mb-10">
            <span className="pill mb-4 inline-flex">The Definition</span>
            <h2 className="section-title mt-3">
              What makes a{' '}
              <span className="text-brand-orange">Super Teacher?</span>
            </h2>
          </div>

          <div className="bg-brand-orange rounded-2xl p-8 md:p-10 text-white mb-8">
            <p className="text-xl md:text-2xl font-semibold leading-relaxed text-center">
              "A Super Teacher doesn't just cover the syllabus — they uncover the child.
              They don't fill buckets; they light fires."
            </p>
          </div>

          <div className="space-y-4">
            {[
              'They notice what excites each child — and build on it.',
              'They design experiences, not just lessons.',
              'They ask better questions than they give answers.',
              'They use technology as a tool, not a crutch.',
              'They make children feel capable, curious, and seen.',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 bg-stone-50 rounded-xl border border-brand-border">
                <span className="text-brand-orange font-bold flex-shrink-0">→</span>
                <p className="text-brand-dark">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHAT TEACHERS LEARN ─── */}
      <section className="section-pad bg-stone-50">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill-teal mb-4 inline-flex">Curriculum</span>
            <h2 className="section-title">
              What you'll learn in the{' '}
              <span className="text-brand-teal">Super Teacher Program</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whatTeachersLearn.map((item) => (
              <div key={item.title} className="card">
                <div className="text-4xl mb-3">{item.emoji}</div>
                <h3 className="font-bold text-brand-dark mb-2">{item.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROGRAM FORMAT ─── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Program Structure</span>
            <h2 className="section-title">
              8 weeks to become a{' '}
              <span className="text-brand-orange">certified Super Teacher</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {programFormat.map((phase, i) => (
              <div key={phase.phase} className="relative">
                {i < programFormat.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-full w-8 flex items-center justify-center z-10 -translate-x-1">
                    <span className="text-brand-orange text-xl">→</span>
                  </div>
                )}
                <div className="card border-t-4 border-brand-orange">
                  <div className="text-sm font-bold text-brand-orange uppercase tracking-wider mb-1">
                    {phase.phase}
                  </div>
                  <div className="text-4xl mb-3">{phase.emoji}</div>
                  <h3 className="text-lg font-bold text-brand-dark mb-1">{phase.title}</h3>
                  <p className="text-xs text-brand-muted mb-3 font-medium">{phase.duration}</p>
                  <p className="text-sm text-brand-muted leading-relaxed">{phase.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BENEFITS FOR TEACHERS ─── */}
      <section className="section-pad bg-stone-50">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Benefits</span>
            <h2 className="section-title">
              What Super Teachers{' '}
              <span className="text-brand-orange">receive</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {programBenefits.map((item) => (
              <div key={item.label} className="flex gap-4 p-5 bg-white rounded-xl border border-brand-border">
                <span className="text-3xl flex-shrink-0">{item.emoji}</span>
                <div>
                  <h4 className="font-bold text-brand-dark mb-1">{item.label}</h4>
                  <p className="text-sm text-brand-muted leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOR SCHOOLS ─── */}
      <section className="section-pad bg-brand-dark text-white">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill-yellow mb-4 inline-flex">For School Leaders</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Why schools send teachers to Super Teacher
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {forSchools.map((item) => (
              <div key={item.title} className="bg-white/10 rounded-xl p-5">
                <div className="text-3xl mb-3">{item.emoji}</div>
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/contact" className="btn-teal text-base px-10 py-4">
              Book a School Consultation →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── WAITLIST CTA ─── */}
      <section className="section-pad bg-brand-teal">
        <div className="container-pad text-center">
          <div className="text-6xl mb-5">👩‍🏫</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to become a Super Teacher?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Seats are limited. Join the waitlist today and be first to know when
            the next cohort opens.
          </p>
          <Link
            href="https://superteacher.laarish.com"
            className="bg-white text-brand-teal-dark font-bold px-12 py-4 rounded-full hover:bg-brand-teal-light transition-colors text-lg"
          >
            Join the Waitlist →
          </Link>
          <p className="mt-4 text-white/60 text-sm">
            No commitment required. We'll reach out when spots open.
          </p>
        </div>
      </section>
    </>
  )
}
