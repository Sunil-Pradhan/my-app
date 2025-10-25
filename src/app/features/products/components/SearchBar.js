'use client';

import { useDispatch, useSelector } from 'react-redux';
import { setSearchKeyword } from '../../../../store/slices/filterSlice';
import { Search } from 'lucide-react';
import { useState } from 'react';


const SearchBar = () => {
  const dispatch = useDispatch();
  const { searchKeyword } = useSelector((state) => state.filters);
  const [localKeyword, setLocalKeyword] = useState(searchKeyword);

  const handleSearch = () => {
    dispatch(setSearchKeyword(localKeyword));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleInputChange = (e) => {
    setLocalKeyword(e.target.value);
    // Clear search when input is empty
    if (e.target.value === '') {
      dispatch(setSearchKeyword(''));
    }
  };

  return (
    <div className="mb-6 relative">
      <input
        type="text"
        placeholder="Find the items you're looking for"
        value={localKeyword}
        onChange={handleInputChange}
        onKeyDown={handleKeyPress}
        className="w-full px-4 py-3 pl-4 pr-12 bg-[#1f1e24] border border-gray-600 rounded-lg
                 focus:ring-2 focus:ring-[#66F0FF] focus:border-[#66F0FF] outline-none
                 transition-all duration-300 ease-in-out
                 placeholder-[#96969F] text-white"
      />
      <Search
        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#E7E7E8] cursor-pointer"
        size={20}
        onClick={handleSearch}
      />
    </div>
  );
};

export default SearchBar;
