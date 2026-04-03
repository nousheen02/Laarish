import Link from 'next/link'

const footerLinks = {
  'For Families': [
    { label: 'For Parents', href: '/parents' },
    { label: 'Vision Discovery', href: '/vision-discovery' },
    { label: 'Buy a Kit', href: 'https://shop.laarish.com' },
  ],
  'For Educators': [
    { label: 'For Schools', href: '/schools' },
    { label: 'Super Teacher Program', href: '/super-teacher' },
    { label: 'Join Waitlist', href: 'https://superteacher.laarish.com' },
  ],
  'Company': [
    { label: 'About Laarish', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      {/* CTA Band */}
      <div className="gradient-orange py-12 md:py-16">
        <div className="container-pad text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Ready to ignite your child's curiosity?
          </h2>
          <p className="text-white/80 mb-8 text-lg">
            Join thousands of families building real-world skills through play.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="https://shop.laarish.com"
              className="bg-white text-brand-orange font-semibold px-8 py-3 rounded-full hover:bg-brand-orange-bg transition-colors"
            >
              Browse Kits
            </Link>
            <Link
              href="https://wa.me/919999999999"
              className="bg-white/20 border-2 border-white text-white font-semibold px-8 py-3 rounded-full hover:bg-white/30 transition-colors flex items-center justify-center gap-2"
            >
              <span>💬</span> Join WhatsApp Community
            </Link>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="py-12 md:py-16">
        <div className="container-pad">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🌱</span>
                <span className="text-xl font-bold">
                  Laarish<span className="text-brand-orange">.com</span>
                </span>
              </Link>
              <p className="text-white/60 text-sm leading-relaxed">
                Screen-free, profession-led learning systems that turn children's
                curiosity into real-world capability.
              </p>
              <div className="mt-5 space-y-2 text-sm text-white/60">
                <p>📍 Bengaluru, India</p>
                <a href="mailto:hello@laarish.com" className="hover:text-brand-orange transition-colors block">
                  ✉️ hello@laarish.com
                </a>
              </div>
            </div>

            {/* Nav Groups */}
            {Object.entries(footerLinks).map(([group, links]) => (
              <div key={group}>
                <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                  {group}
                </h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-white/60 hover:text-brand-orange text-sm transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom */}
          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-sm">
            <p>© {new Date().getFullYear()} Laarish. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span className="text-xs">🌿 Eco-friendly products</span>
              <span className="text-xs">🔒 No ads. Parent-controlled</span>
              <span className="text-xs">🇮🇳 Made in India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
