export function MinimizeDistractionsSection() {
  return (
    <section className="border-y border-[#EBEBEB] bg-white/60 px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#2D2D44] md:text-4xl">
            Minimize distractions
          </h2>
          <p className="mt-4 text-lg text-[#5B5B6D]">
            Status, presence, and boundaries work together so your team knows when you&apos;re
            available — and when you&apos;re heads-down.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {[
            { title: "Do not disturb", desc: "Mute the office while you finish deep work." },
            { title: "Focus rooms", desc: "Reserve quiet space for calls or writing." },
            { title: "Clear presence", desc: "See who's around without constant pings." },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-[#EBEBEB] bg-[#F7F6F3] p-6 text-left"
            >
              <h3 className="font-semibold text-[#2D2D44]">{card.title}</h3>
              <p className="mt-2 text-sm text-[#5B5B6D]">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
