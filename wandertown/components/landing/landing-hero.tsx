export function LandingHero() {
  return (
    <main className="flex flex-col items-center px-6 pt-16 pb-24 max-w-3xl mx-auto text-center">
      <a
        href="#"
        className="inline-flex items-center gap-2 rounded-full bg-[#EBEBEB] px-4 py-2.5 text-sm text-[#2D2D44] hover:bg-[#e0e0e0] mb-8"
      >
        Just shipped: Celebrate Lunar New Year with new objects
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </a>
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2D2D44] leading-tight tracking-tight mb-6">
        A virtual workspace that feels refreshingly human
      </h1>
      <p className="text-lg md:text-xl text-[#5B5B6D] font-normal mb-10 max-w-2xl">
        Meet, chat, and work together like you&apos;re in person. No scheduling needed for quick
        interactions.
      </p>
      <button
        type="button"
        className="rounded-2xl bg-[#4C67F7] px-8 py-4 text-lg font-semibold text-white hover:bg-[#3d56e6] shadow-sm"
      >
        Create Your Space
      </button>
    </main>
  )
}
