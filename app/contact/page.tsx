'use client'

import { useState } from 'react'
import Link from 'next/link'

const roles = [
  'Parent',
  'School Principal / Administrator',
  'Teacher / Educator',
  'Investor',
  'Job Applicant',
  'Partner / Collaborator',
  'Media / Press',
  'Other',
]

const contactInfo = [
  { emoji: '✉️', label: 'Email', value: 'hello@laarish.com', href: 'mailto:hello@laarish.com' },
  { emoji: '💬', label: 'WhatsApp Community', value: 'Join our community', href: 'https://wa.me/919999999999' },
  { emoji: '📍', label: 'Location', value: 'Bengaluru, Karnataka, India', href: null },
]

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, integrate with a backend / email service
    setSubmitted(true)
  }

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="gradient-hero section-pad">
        <div className="container-pad">
          <div className="max-w-2xl mx-auto text-center">
            <span className="pill mb-6 inline-flex">📬 Get In Touch</span>
            <h1 className="text-4xl md:text-5xl font-black text-brand-dark leading-tight">
              We'd love to{' '}
              <span className="text-brand-orange">hear from you.</span>
            </h1>
            <p className="mt-6 text-lg text-brand-muted leading-relaxed">
              Parent, teacher, school leader, or just curious — reach out and a real
              human from our team will respond.
            </p>
          </div>
        </div>
      </section>

      {/* ─── CONTACT LAYOUT ─── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Info Column */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-brand-dark mb-2">Other ways to reach us</h2>
                <p className="text-brand-muted">
                  Pick the channel that works best for you.
                </p>
              </div>

              <div className="space-y-5">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4 p-5 rounded-xl bg-stone-50 border border-brand-border">
                    <span className="text-2xl">{item.emoji}</span>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-0.5">
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="font-medium text-brand-orange hover:text-brand-orange-dark transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="font-medium text-brand-dark">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="font-bold text-brand-dark mb-4">Looking for something specific?</h3>
                <div className="space-y-2">
                  {[
                    { label: 'Buy a Kit', href: 'https://shop.laarish.com' },
                    { label: 'Super Teacher Waitlist', href: 'https://superteacher.laarish.com' },
                    { label: 'School Partnerships', href: '/schools' },
                    { label: 'Careers at Laarish', href: '/careers' },
                  ].map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-brand-orange-bg text-brand-dark hover:text-brand-orange transition-colors text-sm font-medium"
                    >
                      {link.label}
                      <span>→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="text-center py-16">
                  <div className="text-6xl mb-5">🎉</div>
                  <h3 className="text-2xl font-bold text-brand-dark mb-3">
                    Message received!
                  </h3>
                  <p className="text-brand-muted text-lg mb-8">
                    Thank you for reaching out. A member of our team will get back to you
                    within 24–48 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', role: '', message: '' }) }}
                    className="btn-secondary"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-brand-dark mb-1.5">
                        Full Name <span className="text-brand-orange">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl border-2 border-brand-border focus:border-brand-orange focus:outline-none transition-colors text-brand-dark placeholder-stone-400"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-brand-dark mb-1.5">
                        Email Address <span className="text-brand-orange">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl border-2 border-brand-border focus:border-brand-orange focus:outline-none transition-colors text-brand-dark placeholder-stone-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-brand-dark mb-1.5">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl border-2 border-brand-border focus:border-brand-orange focus:outline-none transition-colors text-brand-dark placeholder-stone-400"
                      />
                    </div>

                    {/* Role */}
                    <div>
                      <label htmlFor="role" className="block text-sm font-semibold text-brand-dark mb-1.5">
                        I am a… <span className="text-brand-orange">*</span>
                      </label>
                      <select
                        id="role"
                        name="role"
                        required
                        value={form.role}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border-2 border-brand-border focus:border-brand-orange focus:outline-none transition-colors text-brand-dark bg-white appearance-none"
                      >
                        <option value="" disabled>Select your role</option>
                        {roles.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-brand-dark mb-1.5">
                      Your Message <span className="text-brand-orange">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us what's on your mind — a question, an idea, or just a hello."
                      className="w-full px-4 py-3 rounded-xl border-2 border-brand-border focus:border-brand-orange focus:outline-none transition-colors text-brand-dark placeholder-stone-400 resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full py-4 text-base">
                    Send Message →
                  </button>

                  <p className="text-xs text-center text-brand-muted">
                    We respect your privacy. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── COMMUNITY CTA ─── */}
      <section className="section-pad bg-stone-50">
        <div className="container-pad">
          <div className="max-w-2xl mx-auto text-center">
            <div className="text-5xl mb-5">💬</div>
            <h2 className="section-title mb-4">
              Join the{' '}
              <span className="text-brand-orange">WhatsApp Community</span>
            </h2>
            <p className="text-brand-muted text-lg mb-8">
              Connect with parents and educators who are already on the Laarish journey.
              Share experiences, ask questions, and grow together.
            </p>
            <Link
              href="https://wa.me/919999999999"
              className="btn-primary text-base px-10 py-4"
            >
              💬 Join the Community
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
