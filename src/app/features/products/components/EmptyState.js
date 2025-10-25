//Import lucide icon
import { Inbox } from 'lucide-react';


const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <Inbox size={64} className="text-gray-400 mb-4" />
      <h3 className="text-xl font-bold text-white mb-2">
        No Results Found
      </h3>
      <p className="text-[#bfbfc6] text-center">
        Check the spelling, or try a different search term.
      </p>
    </div>
  );
};

export default EmptyState;
