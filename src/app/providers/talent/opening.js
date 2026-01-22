'use client';

import { useCallback, useEffect, useState } from 'react';
import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import { useCountOpenings, useGetOpenings } from '@/app/api/talent/opening';

export const openingDefaultContext = {
  isReady: false,
  query: {
    isFetching: false,
    isFetched: false,
    error: null,
    status: 'pending',
  },
  data: null,
  filters: {
    page: 1,
    limit: 10,
  },
  count: {
    query: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending',
    },
    data: null,
  },
};

export function useOpeningProvider() {
  const [isReady, setIsReady] = useState(openingDefaultContext.isReady);
  const [filters, _setFilters] = useState(openingDefaultContext.filters);

  const {
    session: { user },
  } = useGlobalProvider();
  const { data, ...query } = useGetOpenings({
    enabled: isReady && !!user,
    filters,
  });

  const { data: count, ...countQuery } = useCountOpenings({
    enabled: isReady && !!user,
  });

  const setFilters = useCallback((newFilters) => {
    _setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  useEffect(() => {
    if (!isReady) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsReady(true);
    }
  }, [isReady]);

  return {
    isReady,
    data,
    query,
    filters,
    setFilters,
    count: { data: count, query: countQuery },
  };
}
