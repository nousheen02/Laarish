'use client'

import { useState } from 'react'
import Link from 'next/link'
import logo from '../assets/laarish-logo.png'


const navLinks = [
  { label: 'For Parents', href: '/parents' },
  { label: 'For Schools', href: '/schools' },
  { label: 'Vision Discovery', href: '/vision-discovery' },
  { label: 'Super Teacher', href: '/super-teacher' },
  { label: 'About', href: '/about' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-brand-border">
      <div className="container-pad">
        <nav className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <img src={logo} alt="Laarish – Experiential Toys" className="navbar__logo-img" />
<span className="navbar__logo-fallback">...</span> 
              Laarish<span className="text-brand-orange">.com</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-brand-muted hover:text-brand-orange px-3 py-2 rounded-lg transition-colors duration-150"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="https://superteacher.laarish.com"
              className="btn-ghost text-sm"
            >
              Super Teacher
            </Link>
            <Link
              href="https://shop.laarish.com"
              className="btn-primary text-sm px-5 py-2.5"
            >
              Buy a Kit
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg text-brand-muted hover:text-brand-dark"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden border-t border-brand-border py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-sm font-medium text-brand-muted hover:text-brand-orange hover:bg-brand-orange-bg rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-2 px-4">
              <Link
                href="https://superteacher.laarish.com"
                className="btn-secondary text-sm w-full"
                onClick={() => setOpen(false)}
              >
                Join Super Teacher Waitlist
              </Link>
              <Link
                href="https://shop.laarish.com"
                className="btn-primary text-sm w-full"
                onClick={() => setOpen(false)}
              >
                Buy a Kit
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
