const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[#3C8D5F]/40 bg-[#E6F7ED] px-5 py-2.5 text-sm font-medium text-[#3C8D5F] hover:bg-[#d4f0e0]"

export function LandingFeaturePills() {
  return (
    <div className="flex flex-wrap justify-center gap-4 px-6 pb-16">
      <button type="button" className={pillClass}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        Meetings
      </button>
      <button type="button" className={pillClass}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        Chat
      </button>
      <button type="button" className={pillClass}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
        Activity
      </button>
    </div>
  )
}
