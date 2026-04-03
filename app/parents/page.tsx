import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'For Parents — Laarish',
  description:
    'Discover screen-free, hands-on learning kits designed for every age from 0–16. Help your child build real-world skills through guided play.',
}

const ageGroups = [
  {
    range: '0 – 4',
    label: 'Sensory Explorers',
    emoji: '👶',
    color: 'bg-pink-50 border-pink-200',
    pillColor: 'bg-pink-100 text-pink-700',
    desc: 'Safe, tactile kits that stimulate the senses, build motor skills, and lay the foundation for curiosity.',
    examples: ['Texture play', 'Sound discovery', 'Colour & shape exploration'],
  },
  {
    range: '4 – 12',
    label: 'Profession Pioneers',
    emoji: '🔬',
    color: 'bg-brand-orange-bg border-brand-orange-light',
    pillColor: 'bg-orange-100 text-brand-orange-dark',
    desc: 'Hands-on kits where children "become" a profession — chef, scientist, architect, farmer, and more.',
    examples: ['Junior Chef Kit', 'Young Scientist Kit', 'Mini Architect Kit'],
  },
  {
    range: '12 – 18',
    label: 'Future Builders',
    emoji: '🚀',
    color: 'bg-brand-teal-light border-teal-200',
    pillColor: 'bg-teal-100 text-brand-teal-dark',
    desc: 'Project-based kits that challenge teenagers to design, build, and present real solutions.',
    examples: ['Entrepreneurship Kit', 'Tech & Coding Starter', 'Social Impact Project'],
  },
]

const playFlow = [
  { step: '01', emoji: '📦', title: 'Open', desc: 'Unbox a curated profession kit with everything your child needs — no shopping required.' },
  { step: '02', emoji: '📲', title: 'Scan', desc: 'The QR code inside activates an AI mentor guide — missions, stories, and gentle challenges.' },
  { step: '03', emoji: '🛠️', title: 'Build', desc: 'Your child gets hands-on — building, creating, experimenting, and problem-solving.' },
  { step: '04', emoji: '💬', title: 'Reflect', desc: 'Guided questions help children connect what they made to what they want to become.' },
]

const safetyPoints = [
  { emoji: '🌿', title: 'Eco-friendly materials', desc: 'Every material is non-toxic, biodegradable, and planet-conscious.' },
  { emoji: '📵', title: 'No screens needed', desc: 'The kit itself is the experience. The QR is optional guidance, not a screen habit.' },
  { emoji: '🔒', title: 'No ads, ever', desc: 'Your child\'s attention is sacred. Laarish never sells it.' },
  { emoji: '👨‍👩‍👧', title: 'Parent-controlled AI', desc: 'You control what your child accesses. Full transparency on all data.' },
  { emoji: '🏥', title: 'Safety-certified', desc: 'All kits are tested and certified for child safety by age group.' },
  { emoji: '🧠', title: 'Built on child psychology', desc: 'Every activity is designed with developmental milestones in mind.' },
]

const concerns = [
  {
    q: 'My child is glued to the screen. Will this actually work?',
    a: 'Yes — because the kit itself is the experience. There\'s no comparison to a screen. The materials, the missions, the smells, the textures — they\'re inherently more engaging.',
  },
  {
    q: 'I don\'t have time to sit and do activities every day.',
    a: 'Laarish kits are self-paced and designed for children to explore independently. You can join when you want — or let them lead. Many activities take 20–30 minutes.',
  },
  {
    q: 'Will it actually teach anything real?',
    a: 'Every kit is built around real profession skills — not pretend play. A young chef learns measurement, planning, and sequencing. A junior scientist learns hypothesis, observation, and inference.',
  },
]

export default function ParentsPage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="gradient-hero section-pad">
        <div className="container-pad">
          <div className="max-w-3xl mx-auto text-center">
            <span className="pill mb-6 inline-flex">👨‍👩‍👧 For Parents</span>
            <h1 className="text-4xl md:text-5xl font-black text-brand-dark leading-tight text-balance">
              Your child deserves more than{' '}
              <span className="text-brand-orange">another screen.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-brand-muted leading-relaxed">
              Laarish kits turn playtime into a journey of real-world discovery —
              one hands-on mission at a time.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="https://shop.laarish.com" className="btn-primary text-base px-8 py-4">
                Browse Kits →
              </Link>
              <Link href="/vision-discovery" className="btn-secondary text-base px-8 py-4">
                Learn About Vision Discovery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── AGE GROUPS ─── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Kits by Age</span>
            <h2 className="section-title">
              The right kit for every{' '}
              <span className="text-brand-orange">stage of childhood</span>
            </h2>
            <p className="section-sub">
              Each age group gets kits designed specifically for their developmental stage —
              not generic toys, but purposeful experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ageGroups.map((group) => (
              <div
                key={group.range}
                className={`rounded-2xl border-2 ${group.color} p-6 md:p-8`}
              >
                <div className="text-5xl mb-4">{group.emoji}</div>
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${group.pillColor}`}
                >
                  Ages {group.range}
                </span>
                <h3 className="text-xl font-bold text-brand-dark mt-3 mb-2">{group.label}</h3>
                <p className="text-brand-muted text-sm leading-relaxed mb-4">{group.desc}</p>
                <ul className="space-y-1.5">
                  {group.examples.map((ex) => (
                    <li key={ex} className="flex items-center gap-2 text-sm text-brand-dark">
                      <span className="text-brand-orange text-xs">●</span> {ex}
                    </li>
                  ))}
                </ul>
                <Link
                  href="https://shop.laarish.com"
                  className="mt-6 block text-center btn-primary text-sm"
                >
                  Shop Ages {group.range}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW PLAY WORKS ─── */}
      <section className="section-pad bg-stone-50">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">The Experience</span>
            <h2 className="section-title">
              How a Laarish kit{' '}
              <span className="text-brand-orange">unfolds</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {playFlow.map((item) => (
              <div key={item.step} className="card text-center">
                <div className="text-brand-orange font-black text-3xl mb-3">{item.step}</div>
                <div className="text-4xl mb-3">{item.emoji}</div>
                <h3 className="font-bold text-lg text-brand-dark mb-2">{item.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="https://shop.laarish.com" className="btn-primary text-base px-10 py-4">
              Start Your Child's Journey →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── SAFETY & TRUST ─── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Safety & Trust</span>
            <h2 className="section-title">
              Designed with your{' '}
              <span className="text-brand-orange">peace of mind</span>
            </h2>
            <p className="section-sub">
              Every decision we make — from materials to AI — is guided by one question:
              is this safe and right for children?
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {safetyPoints.map((item) => (
              <div key={item.title} className="flex gap-4 p-5 rounded-xl bg-stone-50 border border-brand-border">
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

      {/* ─── PARENT CONCERNS ─── */}
      <section className="section-pad bg-stone-50">
        <div className="container-pad max-w-3xl">
          <div className="text-center mb-12">
            <span className="pill mb-4 inline-flex">Real Questions</span>
            <h2 className="section-title">
              We've heard your{' '}
              <span className="text-brand-orange">concerns</span>
            </h2>
          </div>

          <div className="space-y-5">
            {concerns.map((item) => (
              <div key={item.q} className="card">
                <h4 className="font-bold text-brand-dark mb-3 text-lg">💭 {item.q}</h4>
                <p className="text-brand-muted leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="section-pad bg-brand-orange">
        <div className="container-pad text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Give them the gift of real learning.
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Every Laarish kit is a memory, a skill, and a step toward knowing who they
            truly want to become.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="https://shop.laarish.com"
              className="bg-white text-brand-orange font-semibold px-10 py-4 rounded-full hover:bg-brand-orange-bg transition-colors text-base"
            >
              Browse Kits
            </Link>
            <Link
              href="/vision-discovery"
              className="bg-white/20 border-2 border-white text-white font-semibold px-10 py-4 rounded-full hover:bg-white/30 transition-colors text-base"
            >
              Explore Vision Discovery
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
