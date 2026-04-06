import { Heart, Users, Soup, Music } from 'lucide-react'

const impacts = [
  { icon: Heart, label: 'Fund counselling sessions for community members in need' },
  { icon: Users, label: 'Support breakfast programs and focus group discussions' },
  { icon: Soup, label: 'Help run our weekly soup kitchen and food basket program' },
  { icon: Music, label: 'Provide free musical training and arts workshops for youth' },
]

export default function DonationPage() {
  return (
    <>
      {/* Header */}
      <section className="py-20 px-6 border-b" style={{ background: '#FDFAF5', borderColor: '#E8E0D0' }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: '#5A8A3C' }}>Give</p>
          <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight mb-4" style={{ color: '#1A2E0D' }}>Support Our Mission</h1>
          <p className="text-base max-w-xl" style={{ color: '#6B5B45' }}>
            Your generosity powers our programs and transforms lives across Montreal.
          </p>
        </div>
      </section>

      <section className="py-20 px-6" style={{ background: '#FDFAF5' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

          {/* Impact */}
          <div>
            <h2 className="text-2xl font-extrabold mb-4" style={{ color: '#1A2E0D' }}>Your Gift Makes a Real Difference</h2>
            <p className="text-sm leading-relaxed mb-8" style={{ color: '#5A4A3A' }}>
              Every contribution — large or small — directly supports our outreach programs, counselling services, arts workshops and food programs across the Montreal community.
            </p>
            <div className="space-y-4">
              {impacts.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-start gap-4 p-4 rounded-xl" style={{ background: '#EBF5E1' }}>
                  <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center shrink-0 shadow-sm">
                    <Icon className="w-4 h-4" style={{ color: '#5A8A3C' }} />
                  </div>
                  <p className="text-sm leading-relaxed pt-1.5" style={{ color: '#3A4A2A' }}>{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Donate */}
          <div className="bg-white rounded-3xl border p-8 shadow-sm" style={{ borderColor: '#DDD5C0' }}>
            <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{ background: '#EBF5E1' }}>
              <Heart className="w-6 h-6" style={{ color: '#5A8A3C' }} />
            </div>
            <h3 className="text-xl font-extrabold mb-2" style={{ color: '#1A2E0D' }}>Ready to Give?</h3>
            <p className="text-sm leading-relaxed mb-8" style={{ color: '#6B5B45' }}>
              Click below to make a secure donation. Thank you for believing in our mission and the people we serve.
            </p>
            <a
              href="https://give.tithe.ly/?formId=bd04df4b-289d-4e65-9aac-0ed98f910b18"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-4 rounded-full text-sm font-bold text-white transition-opacity hover:opacity-90"
              style={{ background: '#5A8A3C' }}
            >
              Donate Now
            </a>
            <p className="text-xs text-center mt-4" style={{ color: '#A89880' }}>Secure giving powered by Tithe.ly</p>
          </div>
        </div>
      </section>
    </>
  )
}
