'use client';

import { useCountOpenings, useGetOpenings } from '@/services/opening';
import { useCallback, useState } from 'react';

export const openingDefaultContext = {
  jobs: {
    data: null,
    query: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending',
    },
  },
  jobsCount: {
    data: null,
    query: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending',
    },
  },
  isReady: false,
  filters: {
    page: 1,
    limit: 10,
    // sort: 'desc',
    // sortBy: 'created_at',
    search: '',
    frameworks: [],
    location: [],
    work_setup: [],
    job_arrangement: [],
  },
};

export function useOpeningProvider() {
  const [isReady, _setIsReady] = useState(openingDefaultContext.isReady);
  const [filters, _setFilters] = useState(openingDefaultContext.filters);

  const { data, ...query } = useGetOpenings({
    enabled: isReady,
    filters,
  });

  const { data: count, ...countQuery } = useCountOpenings({
    enabled: isReady,
    filters,
  });

  const setIsReady = useCallback((value) => {
    _setIsReady((v) => {
      if (v === value) return v;
      return value;
    });
  }, []);

  const setFilters = useCallback((newFilters) => {
    _setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  //   useEffect(() => {
  //     if (!isReady) {
  //       // eslint-disable-next-line react-hooks/set-state-in-effect
  //       setIsReady(true);
  //     }
  //   }, [isReady]);

  return {
    jobs: { data, ...query },
    jobsCount: { data: count, ...countQuery },
    isReady,
    setIsReady,
    filters,
    setFilters,
  };
}
