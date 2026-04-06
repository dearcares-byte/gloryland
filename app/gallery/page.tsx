const galleryImages = [
  { src: '/artnmusic', alt: 'Art & Music Event' },
]

export default function GalleryPage() {
  return (
    <>
      {/* Header */}
      <section className="py-24 px-6" style={{ background: '#2D4A1E' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8" style={{ background: '#A8C48A' }} />
            <p className="text-xs font-semibold tracking-[0.3em] uppercase" style={{ color: '#A8C48A' }}>Photos</p>
          </div>
          <h1 className="text-6xl sm:text-7xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>Gallery</h1>
          <p className="mt-4 text-base max-w-xl" style={{ color: 'rgba(255,255,255,0.55)' }}>
            Moments from our community events and programs.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-6" style={{ background: '#FDFAF5' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <div className="h-px w-8" style={{ background: '#6B8F4E' }} />
            <p className="text-sm font-semibold" style={{ color: '#2D4A1E' }}>December 2023 Youth Music Concert</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {/* Placeholder tiles — replace src values with actual image paths as they are added */}
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-xl overflow-hidden aspect-square flex items-center justify-center" style={{ background: '#E8E0D0' }}>
                <p className="text-xs" style={{ color: '#A89880' }}>Photo {i + 1}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-sm mt-10" style={{ color: '#8B7355' }}>
            More photos coming soon. Follow us on social media for updates.
          </p>
        </div>
      </section>
    </>
  )
}
