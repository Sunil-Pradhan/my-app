import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter, useSearchParams } from 'next/navigation';
import { setFiltersFromURL } from '../store/slices/filterSlice';

export const useURLSync = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const filters = useSelector((state) => state.filters);

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();

    // Add pricing options
    const selectedPricing = [];
    if (filters.pricingOptions.paid) selectedPricing.push('paid');
    if (filters.pricingOptions.free) selectedPricing.push('free');
    if (filters.pricingOptions.viewOnly) selectedPricing.push('viewOnly');

    if (selectedPricing.length > 0) {
      params.set('pricing', selectedPricing.join(','));
    }

    // Add search keyword
    if (filters.searchKeyword) {
      params.set('keyword', filters.searchKeyword);
    }

    // Get current URL without query params
    const currentPath = window.location.pathname;
    const newUrl = params.toString() ? `${currentPath}?${params.toString()}` : currentPath;

    // Update URL without page reload
    window.history.replaceState(null, '', newUrl);
  }, [filters, router]);

  // Initialize filters from URL on component mount
  useEffect(() => {
    const pricingOptions = {
      paid: false,
      free: false,
      viewOnly: false,
    };

    const pricingParam = searchParams.get('pricing');
    if (pricingParam) {
      const pricingArray = pricingParam.split(',');
      pricingOptions.paid = pricingArray.includes('paid');
      pricingOptions.free = pricingArray.includes('free');
      pricingOptions.viewOnly = pricingArray.includes('viewOnly');
    }

    const searchKeyword = searchParams.get('keyword') || '';

    dispatch(setFiltersFromURL({
      pricingOptions,
      searchKeyword,
    }));
  }, [dispatch, searchParams]);

  return null;
}
