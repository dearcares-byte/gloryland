import Image from 'next/image'

const team = [
  { name: 'Efa Brillant Efon', role: 'President', image: '/efa.jpg' },
  { name: 'Vakina Nyonnaam Forgako', role: 'Vice President', image: '/vakina.jpg' },
  { name: 'Mary McDonough', role: 'Treasurer / Secretary', image: '/mary.jpg' },
  { name: 'Melissa Paquet', role: 'Administrator', image: '/melissa.jpg' },
  { name: 'Nicole Gueliambe', role: 'Hospitality & Welfare', image: '/nicole.jpg' },
  { name: 'Marcia Curtis', role: 'Outreach Director', image: '/marcia.jpg' },
  { name: 'Johnstone Tita', role: 'Activity Co-ordinator', image: '/johnstone.jpg' },
]

export default function LeadershipPage() {
  return (
    <>
      {/* Header */}
      <section className="py-20 px-6 border-b" style={{ background: '#FDFAF5', borderColor: '#E8E0D0' }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: '#5A8A3C' }}>The Team</p>
          <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight mb-4" style={{ color: '#1A2E0D' }}>Meet Our Leadership</h1>
          <p className="text-base max-w-xl" style={{ color: '#6B5B45' }}>
            Dedicated individuals who give their time and hearts to our community.
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6" style={{ background: '#FDFAF5' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {team.map(member => (
            <div key={member.name} className="group">
              <div className="relative w-full rounded-2xl overflow-hidden mb-4 shadow-sm" style={{ paddingBottom: '120%', background: '#E8E0D0' }}>
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: 'center top' }}
                />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4" style={{ background: 'linear-gradient(to top, rgba(45,80,22,0.7), transparent)' }}>
                  <p className="text-white text-xs font-semibold">{member.role}</p>
                </div>
              </div>
              <p className="text-xs font-bold uppercase tracking-wider mb-0.5" style={{ color: '#5A8A3C' }}>{member.role}</p>
              <p className="text-sm font-bold" style={{ color: '#1A2E0D' }}>{member.name}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
