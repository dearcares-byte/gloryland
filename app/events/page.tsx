import { Calendar, MapPin, Mail } from 'lucide-react'

const events = [
  { title: 'Counselling Services Open', date: 'Date & Time TBD', location: 'Montreal', desc: 'Free counselling services open to the community. Contact us to register or learn more.', recurring: false },
  { title: 'Leadership Training Conference', date: 'Wed, Oct 30', location: 'Montreal', desc: 'A conference designed to equip and inspire community leaders.', recurring: false },
  { title: "Men's Focus Group Discussion", date: 'Multiple Dates · Sat, Jul 13', location: 'Montreal', desc: 'A safe space for men to discuss life, purpose, mental health and community.', recurring: true },
  { title: 'Youth Empowerment', date: 'Multiple Dates · Sun, May 26', location: 'Montreal', desc: 'Empowering youth through education, arts and mentorship.', recurring: true },
  { title: 'Art & Music Workshop', date: 'Fri, May 26', location: 'Montréal', desc: 'A creative workshop for artists and musicians of all skill levels.', recurring: false },
]

export default function EventsPage() {
  return (
    <>
      {/* Header */}
      <section className="py-20 px-6 border-b" style={{ background: '#FDFAF5', borderColor: '#E8E0D0' }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: '#5A8A3C' }}>Calendar</p>
          <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight mb-4" style={{ color: '#1A2E0D' }}>Upcoming Events</h1>
          <p className="text-base max-w-xl" style={{ color: '#6B5B45' }}>
            Join us at our community events and programs happening throughout the year.
          </p>
        </div>
      </section>

      {/* Events */}
      <section className="py-20 px-6" style={{ background: '#FDFAF5' }}>
        <div className="max-w-3xl mx-auto space-y-4">
          {events.map(event => (
            <div key={event.title} className="bg-white rounded-2xl border overflow-hidden shadow-sm hover:shadow-md transition-shadow" style={{ borderColor: '#E8E0D0' }}>
              <div className="flex">
                <div className="w-1.5 shrink-0 rounded-l-2xl" style={{ background: '#5A8A3C' }} />
                <div className="p-6 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <h3 className="font-bold" style={{ color: '#1A2E0D' }}>{event.title}</h3>
                    {event.recurring && (
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full" style={{ background: '#EBF5E1', color: '#2D5016' }}>
                        Recurring
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-4 mb-3">
                    <span className="flex items-center gap-1.5 text-xs" style={{ color: '#8B7355' }}>
                      <Calendar className="w-3.5 h-3.5" style={{ color: '#5A8A3C' }} />{event.date}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs" style={{ color: '#8B7355' }}>
                      <MapPin className="w-3.5 h-3.5" style={{ color: '#5A8A3C' }} />{event.location}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: '#6B5B45' }}>{event.desc}</p>
                  <a href="mailto:glorylandmission2020@gmail.com"
                    className="text-xs font-bold uppercase tracking-wide transition-colors hover:underline"
                    style={{ color: '#5A8A3C' }}
                  >
                    RSVP / More info →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 px-6" style={{ background: '#EBF5E1' }}>
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl font-extrabold mb-3" style={{ color: '#1A2E0D' }}>Questions about an event?</h2>
          <p className="text-sm mb-6" style={{ color: '#5A4A3A' }}>We'd love to hear from you — reach out anytime.</p>
          <a href="mailto:glorylandmission2020@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white"
            style={{ background: '#5A8A3C' }}
          >
            <Mail className="w-4 h-4" /> Get in touch
          </a>
        </div>
      </section>
    </>
  )
}
