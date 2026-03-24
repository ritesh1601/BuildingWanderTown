import Link from "next/link";

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-[#F7F6F3] px-6 py-16 font-sans">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm font-medium text-[#4A3B8C] hover:underline">
          ← Back to home
        </Link>
        <h1 className="mt-8 text-4xl font-bold text-[#2D2D44]">Help &amp; docs</h1>
        <p className="mt-4 text-lg text-[#5B5B6D]">
          Documentation and guides will live here. Linked from the footer.
        </p>
      </div>
    </div>
  );
}
