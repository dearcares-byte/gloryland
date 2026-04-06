import Link from 'next/link'
import { Mail, Phone, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ background: '#F0EBE0' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b" style={{ borderColor: '#D9D0C0' }}>

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: '#5A8A3C' }}>GL</div>
              <p className="font-bold text-base" style={{ color: '#2D5016' }}>Glory Land Mission</p>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: '#6B5B45' }}>
              A community nonprofit organization dedicated to empowering lives through love, education, and outreach.
            </p>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: '#8B7355' }}>
              <Heart className="w-3.5 h-3.5" style={{ color: '#5A8A3C' }} />
              <span>Serving Montreal since 2020</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs font-bold tracking-[0.15em] uppercase mb-5" style={{ color: '#5A8A3C' }}>Quick Links</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about' },
                { label: 'Leadership', href: '/leadership' },
                { label: 'Outreaches', href: '/outreaches' },
                { label: 'Events', href: '/events' },
                { label: 'Gallery', href: '/gallery' },
                { label: 'Donate', href: '/donation' },
              ].map(l => (
                <Link key={l.href} href={l.href}
                  className="text-sm transition-colors hover:text-[#2D5016]"
                  style={{ color: '#6B5B45' }}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-bold tracking-[0.15em] uppercase mb-5" style={{ color: '#5A8A3C' }}>Get In Touch</p>
            <div className="flex flex-col gap-3">
              <a href="tel:+15143361261" className="flex items-center gap-3 text-sm transition-colors hover:text-[#2D5016]" style={{ color: '#6B5B45' }}>
                <Phone className="w-4 h-4 shrink-0" style={{ color: '#5A8A3C' }} />
                +1 514-336-1261
              </a>
              <a href="mailto:glorylandmission2020@gmail.com" className="flex items-center gap-3 text-sm transition-colors hover:text-[#2D5016]" style={{ color: '#6B5B45' }}>
                <Mail className="w-4 h-4 shrink-0" style={{ color: '#5A8A3C' }} />
                glorylandmission2020@gmail.com
              </a>
            </div>
            <div className="mt-6">
              <a href="/donation"
                className="inline-block px-6 py-2.5 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: '#5A8A3C' }}
              >
                Support Our Work
              </a>
            </div>
          </div>
        </div>

        <p className="pt-8 text-center text-xs" style={{ color: '#A89880' }}>
          © {new Date().getFullYear()} Glory Land Mission · Montreal, Canada. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
