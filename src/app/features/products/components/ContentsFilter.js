'use client';

import { useDispatch, useSelector } from 'react-redux';
import { setPricingOption, resetFilters } from '../../../../store/slices/filterSlice';

const ContentsFilter = () => {
  const dispatch = useDispatch();
  const { pricingOptions } = useSelector((state) => state.filters);

  const handleCheckboxChange = (option) => {
    dispatch(setPricingOption({ option, value: !pricingOptions[option] }));
  };

  const handleReset = () => {
    dispatch(resetFilters());
  };

  // Check if any pricing option is selected
  const isAnyOptionSelected = Object.values(pricingOptions).some((value) => value === true);

  return (
    <div className="bg-[#100f15] p-4 rounded-lg shadow-sm border border-[#100f15]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Left side - Pricing Options */}
        <div className="flex items-center gap-6">
          <span className="text-sm font-medium text-[#96969F] whitespace-nowrap">
            Pricing Option
          </span>
          <div className="flex items-center gap-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="paid"
                checked={pricingOptions.paid}
                onChange={() => handleCheckboxChange('paid')}
                className="h-4 w-4 appearance-none border border-gray-400 rounded-sm flex items-center justify-center checked:bg-[#66F0FF] checked:border-[#66F0FF] relative before:content-['✔'] before:text-black before:text-[10px] before:opacity-0 checked:before:opacity-100 transition-all duration-200 cursor-pointer"
              />
              <label htmlFor="paid" className="ml-2 text-sm text-[#96969F] whitespace-nowrap">
                Paid
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="free"
                checked={pricingOptions.free}
                onChange={() => handleCheckboxChange('free')}
                className="h-4 w-4 appearance-none border border-gray-400 rounded-sm flex items-center justify-center checked:bg-[#66F0FF] checked:border-[#66F0FF] relative before:content-['✔'] before:text-black before:text-[10px] before:opacity-0 checked:before:opacity-100 transition-all duration-200 cursor-pointer"
              />
              <label htmlFor="free" className="ml-2 text-sm text-[#96969F] whitespace-nowrap">
                Free
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="viewOnly"
                checked={pricingOptions.viewOnly}
                onChange={() => handleCheckboxChange('viewOnly')}
                className="h-4 w-4 appearance-none border border-gray-400 rounded-sm flex items-center justify-center checked:bg-[#66F0FF] checked:border-[#66F0FF] relative before:content-['✔'] before:text-black before:text-[10px] before:opacity-0 checked:before:opacity-100 transition-all duration-200 cursor-pointer"
              />
              <label htmlFor="viewOnly" className="ml-2 text-sm text-[#96969F] whitespace-nowrap">
                View Only
              </label>
            </div>
          </div>
        </div>

        {/* Right side - Reset Button */}
        <div className="w-full sm:w-20 flex justify-center sm:justify-end">
          <button
            onClick={handleReset}
            className={`px-4 py-2 text-xs font-medium text-[#E7E7E8] bg-transparent border border-[#66F0FF]/30 rounded-md transition-all duration-200 hover:bg-[#66F0FF]/10 hover:border-[#66F0FF]/60 focus:outline-none focus:ring-2 focus:ring-[#66F0FF]/50 whitespace-nowrap cursor-pointer w-full sm:w-auto ${
              isAnyOptionSelected
                ? 'opacity-100 visible' // Always show on desktop when selected
                : 'opacity-100 sm:opacity-0 visible sm:invisible' // Always show on mobile, hide on desktop when not selected
            }`}
          >
            RESET
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContentsFilter;
