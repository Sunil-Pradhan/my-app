import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#1a191f] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-4">404</h1>
        <h2 className="text-2xl font-bold text-white mb-4">Page Not Found</h2>
        <p className="text-gray-400 mb-8">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className={`px-4 py-2 font-medium text-[#E7E7E8] bg-transparent border border-[#66F0FF]/30 rounded-md transition-all duration-200 hover:bg-[#66F0FF]/10 hover:border-[#66F0FF]/60 focus:outline-none focus:ring-2 focus:ring-[#66F0FF]/50 whitespace-nowrap cursor-pointer inline-block`}
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
