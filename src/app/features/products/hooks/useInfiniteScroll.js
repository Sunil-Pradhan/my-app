'use client';

//Import react hooks
import { useState, useEffect, useCallback } from 'react';

export const useInfiniteScroll = (loadMore, hasMore) => {
  const [isFetching, setIsFetching] = useState(false);

  const handleScroll = useCallback(() => {
    if (
      window.innerHeight + document.documentElement.scrollTop !==
        document.documentElement.offsetHeight ||
      isFetching ||
      !hasMore
    ) {
      return;
    }
    setIsFetching(true);
  }, [isFetching, hasMore]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (!isFetching) return;
    loadMore();
    setIsFetching(false);
  }, [isFetching, loadMore]);

  return [isFetching, setIsFetching];
};
