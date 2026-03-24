import Link from "next/link";

export default function ContactSalesPage() {
  return (
    <div className="min-h-screen bg-[#F7F6F3] px-6 py-16 font-sans">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm font-medium text-[#4A3B8C] hover:underline">
          ← Back to home
        </Link>
        <h1 className="mt-8 text-4xl font-bold text-[#2D2D44]">Contact sales</h1>
        <p className="mt-4 text-lg text-[#5B5B6D]">
          Add a contact form or Calendly embed here. This page is linked from the main nav and
          footer.
        </p>
      </div>
    </div>
  );
}
