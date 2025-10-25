'use client';
const SkeletonCard = () => {
  return (
    <div className="bg-[#1a191f] rounded-lg shadow-sm border border-[#1a191f] overflow-hidden w-full h-full flex flex-col animate-pulse">
      {/* Image Container - Matches the taller aspect ratio */}
      <div className="relative w-full aspect-3/4 bg-gray-700 shrink-0"></div>

      {/* Content - Matches the exact layout */}
      <div className="py-3 flex-1 flex flex-col justify-center">
        {/* Title skeleton - matches line-clamp-2 and leading-tight */}
        <div className="bg-gray-700 h-4 rounded mb-1 w-full"></div>

        {/* Creator and Price on same line */}
        <div className="flex justify-between items-center mt-1">
          {/* Creator skeleton - left side, takes available space */}
          <div className="bg-gray-600 h-4 rounded flex-1 mr-2"></div>

          {/* Pricing skeleton - right side */}
          <div className="bg-gray-600 h-4 rounded w-12 shrink-0"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
