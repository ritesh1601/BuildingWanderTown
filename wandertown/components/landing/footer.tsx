import Link from "next/link";

const footerLinks = [
  { href: "/pricing", label: "Pricing" },
  { href: "/contact-sales", label: "Contact sales" },
  { href: "/docs", label: "Help & docs" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-[#EBEBEB] bg-[#F7F6F3] px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#2D2D44]">
            <circle cx="6" cy="6" r="2.5" fill="currentColor" />
            <circle cx="18" cy="6" r="2.5" fill="currentColor" />
            <circle cx="12" cy="14" r="2.5" fill="currentColor" />
            <path
              d="M8.2 7.5L10.5 12M15.8 7.5L13.5 12M12 11.5V14"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-semibold text-[#2D2D44]">Gather</span>
        </div>
        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-[#5B5B6D]">
          {footerLinks.map(({ href, label }) => (
            <Link key={href} href={href} className="hover:text-[#2D2D44]">
              {label}
            </Link>
          ))}
        </nav>
        <p className="text-sm text-[#5B5B6D]">© {new Date().getFullYear()} Gather. Demo landing.</p>
      </div>
    </footer>
  );
}
