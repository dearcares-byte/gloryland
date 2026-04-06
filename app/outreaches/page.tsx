import { Heart, Users, Music, BookOpen, Soup, Mic2, Mail } from 'lucide-react'

const outreaches = [
  { icon: Music, title: 'Musical Training', desc: 'We offer free musical training programs to empower youth through the arts and provide a positive creative outlet.', color: '#EBF5E1' },
  { icon: Users, title: 'Breakfast Programs', desc: 'We offer breakfast programs for men, women and youth focus groups to discuss and provide support in areas of drugs, crimes, mental illnesses, life goals and purpose.', color: '#FFF8EC' },
  { icon: Mic2, title: 'Music Concerts', desc: 'We offer art and music concerts especially for youth — celebrating talent, building confidence and bringing the community together.', color: '#EBF5E1' },
  { icon: Heart, title: 'Counselling Services', desc: 'We offer free counselling services to help in all kinds of addictions and personal challenges.', color: '#FFF8EC' },
  { icon: BookOpen, title: 'Capacity Training', desc: 'We offer free capacity training programs to develop people in the areas of arts, community services and leadership.', color: '#EBF5E1' },
  { icon: Soup, title: 'Soup Kitchen', desc: 'We run a soup kitchen with bread to the needy in the community every other week. We also offer food baskets to needy families every December and other festive periods.', color: '#FFF8EC' },
]

export default function OutreachesPage() {
  return (
    <>
      {/* Header */}
      <section className="py-20 px-6 border-b" style={{ background: '#FDFAF5', borderColor: '#E8E0D0' }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: '#5A8A3C' }}>Programs</p>
          <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight mb-4" style={{ color: '#1A2E0D' }}>Our Outreaches</h1>
          <p className="text-base max-w-xl" style={{ color: '#6B5B45' }}>
            Six active programs transforming lives through empowerment, arts and love.
          </p>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 px-6" style={{ background: '#FDFAF5' }}>
        <div className="max-w-5xl mx-auto space-y-5">
          {outreaches.map(({ icon: Icon, title, desc, color }, i) => (
            <div key={title} className="flex gap-6 p-6 rounded-2xl border" style={{ background: color, borderColor: '#DDD5C0' }}>
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm">
                <Icon className="w-5 h-5" style={{ color: '#5A8A3C' }} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white" style={{ color: '#5A8A3C' }}>Program {i + 1}</span>
                  <h3 className="font-bold" style={{ color: '#1A2E0D' }}>{title}</h3>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: '#6B5B45' }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6" style={{ background: '#EBF5E1' }}>
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl font-extrabold mb-3" style={{ color: '#1A2E0D' }}>Want to Get Involved?</h2>
          <p className="text-sm mb-6" style={{ color: '#5A4A3A' }}>
            Reach out to volunteer, participate in a program, or learn more about what we do.
          </p>
          <a href="mailto:glorylandmission2020@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ background: '#5A8A3C' }}
          >
            <Mail className="w-4 h-4" /> Contact Us
          </a>
        </div>
      </section>
    </>
  )
}
