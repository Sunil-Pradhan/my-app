'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import SkeletonCard from './SkeletonCard';
import ContentCard from './ContentCard';
import EmptyState from './EmptyState';


const ContentsList = () => {
  const {pricingOptions, searchKeyword } = useSelector((state) => state.filters);
  const [allItems, setAllItems] = useState([]);
  const [displayedItems, setDisplayedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const itemsPerPage = 12;

  // Pricing option mapping
  const pricingOptionMap = useMemo(() => ({
    paid: 0, // PAID = 0
    free: 1, // FREE = 1
    viewOnly: 2, // VIEW_ONLY = 2
  }), []);

  // Fetch initial data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://closet-recruiting-api.azurewebsites.net/api/data');
        const data = await response.json();
        setAllItems(data);

        // Apply initial filters based on URL state
        const filtered = filterItems(data, pricingOptions, searchKeyword, pricingOptionMap);
        setDisplayedItems(filtered.slice(0, itemsPerPage));
        setHasMore(filtered.length > itemsPerPage);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [pricingOptionMap, pricingOptions, searchKeyword]);

  // Filter function to avoid code duplication
  const filterItems = (items, pricingOpts, keyword, pricingMap) => {
    return items.filter((item) => {
      // Pricing option filter
      const pricingMatch =
        (!pricingOpts.paid && !pricingOpts.free && !pricingOpts.viewOnly) ||
        (pricingOpts.paid && item.pricingOption === pricingMap.paid) ||
        (pricingOpts.free && item.pricingOption === pricingMap.free) ||
        (pricingOpts.viewOnly && item.pricingOption === pricingMap.viewOnly);

      // Search filter
      const searchMatch =
        !keyword ||
        item.creator.toLowerCase().includes(keyword.toLowerCase()) ||
        item.title.toLowerCase().includes(keyword.toLowerCase());

      return pricingMatch && searchMatch;
    });
  };

  // Filter items based on selected options and search keyword
  useEffect(() => {
    const filtered = filterItems(allItems, pricingOptions, searchKeyword, pricingOptionMap);
    setDisplayedItems(filtered.slice(0, itemsPerPage));
    setPage(1);
    setHasMore(filtered.length > itemsPerPage);
  }, [allItems, pricingOptions, searchKeyword, pricingOptionMap]);

  const loadMore = useCallback(() => {
    if (loading || !hasMore) return;

    const filtered = filterItems(allItems, pricingOptions, searchKeyword, pricingOptionMap);
    const nextPage = page + 1;
    const nextItems = filtered.slice(0, nextPage * itemsPerPage);

    setDisplayedItems(nextItems);
    setPage(nextPage);
    setHasMore(nextItems.length < filtered.length);
  }, [allItems, pricingOptions, searchKeyword, page, loading, hasMore, pricingOptionMap]);

  useInfiniteScroll(loadMore, hasMore);

  if (loading && displayedItems.length === 0) {
    return (
      <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  return (
    <div>
      {/* Responsive grid system */}
      <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {displayedItems.map((item) => (
          <ContentCard key={item.id} item={item} />
        ))}
      </div>

      {/* Loading skeletons */}
      {(loading || hasMore) && (
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <SkeletonCard key={`skeleton-${index}`} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {displayedItems.length === 0 && !loading && <EmptyState />}
    </div>
  );
};

export default ContentsList;
