import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Heart, Users, Music, BookOpen, Soup, Mic2 } from 'lucide-react'

const outreaches = [
  { icon: Music, title: 'Musical Training', desc: 'Free musical training empowering youth through the arts.' },
  { icon: Users, title: 'Breakfast Programs', desc: 'Focus groups for men, women and youth on mental health, addiction and life goals.' },
  { icon: Mic2, title: 'Music Concerts', desc: 'Art and music concerts celebrating community talent, especially for youth.' },
  { icon: Heart, title: 'Counselling Services', desc: 'Free counselling to help individuals overcome addictions and find direction.' },
  { icon: BookOpen, title: 'Capacity Training', desc: 'Free skills programs in arts, community service and leadership.' },
  { icon: Soup, title: 'Soup Kitchen', desc: 'Weekly soup kitchen and food baskets for families in need year-round.' },
]

export default function Home() {
  return (
    <>
      {/* Hero — split layout */}
      <section className="min-h-[90dvh] grid grid-cols-1 md:grid-cols-2">
        {/* Left: text */}
        <div className="flex flex-col justify-center px-8 md:px-16 py-20 order-2 md:order-1" style={{ background: '#FDFAF5' }}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-8 w-fit" style={{ background: '#EBF5E1', color: '#2D5016' }}>
            🌱 Montreal Community Nonprofit · Est. 2020
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6" style={{ color: '#1A2E0D' }}>
            Discover Love.<br />
            <span style={{ color: '#5A8A3C' }}>Find Hope.</span><br />
            Fulfill Your Destiny.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed mb-10 max-w-md" style={{ color: '#5A4A3A' }}>
            Glory Land Mission is a community nonprofit serving everyone in Montreal — through empowerment, arts, counselling, and love outreaches.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/outreaches"
              className="px-6 py-3 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: '#5A8A3C' }}
            >
              Our Programs
            </Link>
            <Link href="/donation"
              className="px-6 py-3 rounded-full text-sm font-semibold border-2 transition-colors hover:bg-[#EBF5E1]"
              style={{ borderColor: '#5A8A3C', color: '#2D5016' }}
            >
              Donate
            </Link>
            <Link href="/events"
              className="px-6 py-3 rounded-full text-sm font-semibold transition-colors hover:underline"
              style={{ color: '#5A8A3C' }}
            >
              Upcoming Events →
            </Link>
          </div>
        </div>

        {/* Right: image */}
        <div className="relative min-h-[50vh] md:min-h-full order-1 md:order-2">
          <Image src="/hero.jpg" alt="Glory Land Mission community" fill className="object-cover" priority />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(45,80,22,0.4))' }} />
          {/* Floating stat card */}
          <div className="absolute bottom-8 left-8 right-8 md:left-auto md:right-8 md:max-w-xs bg-white rounded-2xl p-5 shadow-lg">
            <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: '#5A8A3C' }}>Our Impact</p>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[{ n: '4+', l: 'Years' }, { n: '6', l: 'Programs' }, { n: '∞', l: 'Lives' }].map(s => (
                <div key={s.l}>
                  <p className="text-2xl font-extrabold" style={{ color: '#2D5016' }}>{s.n}</p>
                  <p className="text-xs" style={{ color: '#8B7355' }}>{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission strip */}
      <div className="py-5 px-6 text-center text-sm font-semibold" style={{ background: '#5A8A3C', color: '#fff' }}>
        Serving all communities regardless of ethnicity, gender or religious affiliation — principally the Black community of Montreal.
      </div>

      {/* About */}
      <section className="py-20 px-6" style={{ background: '#FDFAF5' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative rounded-3xl overflow-hidden shadow-md" style={{ aspectRatio: '5/4', background: '#E8E0D0' }}>
            <Image src="/about.jpg" alt="About Glory Land Mission" fill className="object-cover" />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white" style={{ background: 'linear-gradient(to top, rgba(45,80,22,0.85), transparent)' }}>
              <p className="text-xs font-semibold uppercase tracking-wider">Founded 2020</p>
              <p className="text-lg font-bold" style={{ fontFamily: 'Lora, serif' }}>Rooted in love, built for community</p>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: '#5A8A3C' }}>Who We Are</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 leading-tight" style={{ color: '#1A2E0D' }}>
              A nonprofit built on the belief that love conquers all.
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: '#5A4A3A' }}>
              We serve everyone in the community — regardless of ethnicity, gender or religion. Our values are rooted in the belief that the greatest love is to be a channel of hope through knowledge, service and integrity.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: '#5A4A3A' }}>
              Over four years, we've seen remarkable transformation — youth overcoming addiction, finding purpose, pursuing education and career.
            </p>
            <Link href="/about" className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: '#5A8A3C' }}>
              Read our story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 px-6" style={{ background: '#EBF5E1' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: '#5A8A3C' }}>What We Do</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold" style={{ color: '#1A2E0D' }}>Six Ways We Serve</h2>
            </div>
            <Link href="/outreaches" className="text-sm font-semibold flex items-center gap-1.5 shrink-0" style={{ color: '#5A8A3C' }}>
              All programs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {outreaches.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#EBF5E1' }}>
                    <Icon className="w-5 h-5" style={{ color: '#5A8A3C' }} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: '#8FBB6E' }}>Program {i + 1}</p>
                    <h3 className="font-bold mb-2 text-sm" style={{ color: '#1A2E0D' }}>{title}</h3>
                    <p className="text-xs leading-relaxed" style={{ color: '#6B5B45' }}>{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6" style={{ background: '#F7F3EC' }}>
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: '#EBF5E1' }}>
            <Heart className="w-7 h-7" style={{ color: '#5A8A3C' }} />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4" style={{ color: '#1A2E0D' }}>
            Ready to Make a Difference?
          </h2>
          <p className="text-base leading-relaxed mb-8" style={{ color: '#5A4A3A' }}>
            Whether you want to volunteer, attend an event, or support our work financially — every action matters.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/donation"
              className="px-8 py-3.5 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: '#5A8A3C' }}
            >
              Donate Now
            </Link>
            <Link href="/events"
              className="px-8 py-3.5 rounded-full text-sm font-semibold border-2 transition-colors hover:bg-[#EBF5E1]"
              style={{ borderColor: '#5A8A3C', color: '#2D5016' }}
            >
              See Events
            </Link>
            <a href="mailto:glorylandmission2020@gmail.com"
              className="px-8 py-3.5 rounded-full text-sm font-semibold transition-colors hover:underline"
              style={{ color: '#5A8A3C' }}
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
