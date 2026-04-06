import Image from 'next/image'

const values = [
  {
    title: 'Our Values',
    emoji: '💚',
    text: 'Our values are embedded in our belief that Love conquers all. The greatest love is to be a channel of hope to someone through knowledge, service and integrity.',
  },
  {
    title: 'Our Vision',
    emoji: '🌱',
    text: 'Our vision is to help people discover love, find hope in living and fulfill their destiny on earth.',
  },
  {
    title: 'Our Mission',
    emoji: '🤝',
    text: 'Our mission is to serve our community through empowerment, entertainment, arts and love outreaches.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="py-20 px-6 border-b" style={{ background: '#FDFAF5', borderColor: '#E8E0D0' }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: '#5A8A3C' }}>Who We Are</p>
          <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight mb-4" style={{ color: '#1A2E0D' }}>About Us</h1>
          <p className="text-base max-w-xl" style={{ color: '#6B5B45' }}>
            A community nonprofit rooted in love, founded in 2020, serving Montreal.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-6" style={{ background: '#FDFAF5' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-extrabold mb-6" style={{ color: '#1A2E0D' }}>Serving Our Community Since 2020</h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: '#5A4A3A' }}>
              We are a community nonprofit charity organization founded in 2020. We serve everyone in the community irrespective of their ethnicity, gender or religious affiliations — principally the Black community.
            </p>
            <p className="text-base leading-relaxed" style={{ color: '#5A4A3A' }}>
              We help people discover love, find hope in living and fulfill their destiny on earth.
            </p>
          </div>
          <div className="relative rounded-3xl overflow-hidden shadow-md" style={{ aspectRatio: '4/3', background: '#E8E0D0' }}>
            <Image src="/about.jpg" alt="Glory Land Mission" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6" style={{ background: '#EBF5E1' }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.2em] mb-10 text-center" style={{ color: '#5A8A3C' }}>What We Stand For</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map(v => (
              <div key={v.title} className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="text-3xl mb-4">{v.emoji}</div>
                <h3 className="text-lg font-bold mb-3" style={{ color: '#1A2E0D' }}>{v.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#6B5B45' }}>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
