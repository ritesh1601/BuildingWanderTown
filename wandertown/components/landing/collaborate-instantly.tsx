export function CollaborateInstantlySection() {
  return (
    <section className="px-6 py-20 max-w-6xl mx-auto">
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[#2D2D44] md:text-4xl">
            Collaborate instantly
          </h2>
          <p className="mt-4 text-lg text-[#5B5B6D]">
            Walk up to someone&apos;s desk, start a conversation, or jump into a room — without
            sending a calendar invite for every quick question.
          </p>
          <ul className="mt-8 space-y-3 text-[#2D2D44]">
            {["Spatial audio that respects distance", "Private areas when you need focus", "Screenshare with one click"].map(
              (item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E6F7ED] text-[#3C8D5F]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  {item}
                </li>
              )
            )}
          </ul>
        </div>
        <div className="rounded-2xl border border-[#EBEBEB] bg-white p-8 shadow-sm">
          <div className="aspect-[4/3] rounded-xl bg-[#F7F6F3]" />
        </div>
      </div>
    </section>
  );
}
