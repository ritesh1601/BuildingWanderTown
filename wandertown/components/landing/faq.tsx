const items = [
  {
    q: "Do I need to install anything?",
    a: "You can run Gather in the browser. Desktop apps are available for the best performance and notifications.",
  },
  {
    q: "How is this different from Zoom or Meet?",
    a: "Gather is a persistent virtual office. You move around, bump into people, and chat without scheduling every interaction.",
  },
  {
    q: "Is my data secure?",
    a: "We use industry-standard encryption and give you controls for who can enter your space.",
  },
];

export function FAQSection() {
  return (
    <section className="px-6 py-20 max-w-3xl mx-auto">
      <h2 className="text-center text-3xl font-bold tracking-tight text-[#2D2D44] md:text-4xl">
        Frequently asked questions
      </h2>
      <dl className="mt-12 space-y-6">
        {items.map(({ q, a }) => (
          <div key={q} className="rounded-2xl border border-[#EBEBEB] bg-white p-6 shadow-sm">
            <dt className="font-semibold text-[#2D2D44]">{q}</dt>
            <dd className="mt-2 text-[#5B5B6D]">{a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
