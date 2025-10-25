'use client';

export default function Error({ reset }) {
  return (
    <div className="min-h-screen bg-[#1a191f] flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Something went wrong!</h2>
        <button
          onClick={reset}
          className={`px-4 py-2 font-medium text-[#E7E7E8] bg-transparent border border-[#66F0FF]/30 rounded-md transition-all duration-200 hover:bg-[#66F0FF]/10 hover:border-[#66F0FF]/60 focus:outline-none focus:ring-2 focus:ring-[#66F0FF]/50 whitespace-nowrap cursor-pointer w-full sm:w-auto`}
        >
          Try again
        </button>
      </div>
    </div>
  );
}
