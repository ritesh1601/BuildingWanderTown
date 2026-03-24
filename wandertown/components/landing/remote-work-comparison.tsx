export function RemoteWorkSection() {
  return (
    <section className="px-6 py-20 max-w-6xl mx-auto">
      <h2 className="text-center text-3xl font-bold tracking-tight text-[#2D2D44] md:text-4xl">
        Remote work, without the tradeoffs
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-[#5B5B6D]">
        Get the spontaneity of an office and the flexibility of working from anywhere.
      </p>
      <div className="mt-12 overflow-hidden rounded-2xl border border-[#EBEBEB] bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#EBEBEB] bg-[#F7F6F3]">
              <th className="px-6 py-4 font-semibold text-[#2D2D44]"> </th>
              <th className="px-6 py-4 font-semibold text-[#4A3B8C]">Gather</th>
              <th className="px-6 py-4 font-medium text-[#5B5B6D]">Typical video chat</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EBEBEB]">
            {[
              ["Casual collisions", "✓", "—"],
              ["Persistent space", "✓", "—"],
              ["No meeting links for quick chats", "✓", "—"],
            ].map(([label, a, b]) => (
              <tr key={String(label)}>
                <td className="px-6 py-4 text-[#2D2D44]">{label}</td>
                <td className="px-6 py-4 text-[#3C8D5F]">{a}</td>
                <td className="px-6 py-4 text-[#5B5B6D]">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
