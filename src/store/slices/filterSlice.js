import { createSlice } from '@reduxjs/toolkit';


// Helper function to get initial state from URL
const getInitialStateFromURL = () => {
  if (typeof window === 'undefined') {
    return {
      pricingOptions: {
        paid: false,
        free: false,
        viewOnly: false,
      },
      searchKeyword: '',
    };
  }

  const urlParams = new URLSearchParams(window.location.search);

  // Get pricing options from URL
  const pricingParam = urlParams.get('pricing');
  const pricingOptions = {
    paid: false,
    free: false,
    viewOnly: false,
  };

  if (pricingParam) {
    const pricingArray = pricingParam.split(',');
    pricingOptions.paid = pricingArray.includes('paid');
    pricingOptions.free = pricingArray.includes('free');
    pricingOptions.viewOnly = pricingArray.includes('viewOnly');
  }

  // Get search keyword from URL
  const searchKeyword = urlParams.get('keyword') || '';

  return {
    pricingOptions,
    searchKeyword,
  };
};


const initialState = getInitialStateFromURL();

const filterSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setPricingOption: (state, action) => {
      const { option, value } = action.payload;
      state.pricingOptions[option] = value;
    },
    setSearchKeyword: (state, action) => {
      state.searchKeyword = action.payload;
    },
    resetFilters: (state) => {
      state.pricingOptions = {
        paid: false,
        free: false,
        viewOnly: false,
      };
      state.searchKeyword = '';
    },
    setFiltersFromURL: (state, action) => {
      return { ...state, ...action.payload };
    },
  },
});

export const { setPricingOption, setSearchKeyword, resetFilters, setFiltersFromURL } = filterSlice.actions;
export default filterSlice.reducer;
