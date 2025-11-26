'use client';

import { useState } from 'react';
import {
  useCountOpenings,
  useGetInactiveOpenings,
  useGetOpeningById,
  useGetOpenings,
} from '@/services/recruiter/opening';

export const openingDefaultContext = {
  isReady: false,
  count: {
    query: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending',
    },
    data: null,
  },
  inactive: {
    query: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending',
    },
    data: null,
  },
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
    sort: 'desc',
    sortBy: 'created_at',
    search: '',
    labels: [],
    frameworks: [],
    work_setup: [],
    job_arrangement: [],
    location: [],
  },
  openingDetails: {
    query: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending',
    },
    data: null,
  },
  selectedOpening: null,
};

export function useOpeningProvider({ company }) {
  const [isReady, _setIsReady] = useState(openingDefaultContext.isReady);
  const [filters, _setFilters] = useState(openingDefaultContext.filters);
  const [selectedOpening, setSelectedOpening] = useState(
    openingDefaultContext.selectedOpening
  );

  const { data, ...query } = useGetOpenings({
    enabled: isReady && !!company.data,
    filters,
  });

  const { data: count, ...countQuery } = useCountOpenings({
    enabled: isReady && !!company.data,
    filters,
  });

  const { data: inactive, ...inactiveQuery } = useGetInactiveOpenings({
    enabled: false, // DISABLE FOR NOW (NOT NEEDED YET)
  });

  const { data: openingDetails, ...openingDetailsQuery } = useGetOpeningById({
    enabled: isReady && !!selectedOpening,
    id: selectedOpening,
  });

  const setFilters = (newFilters) => {
    _setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const setIsReady = (value) => {
    _setIsReady(v => {
      if (v === value) return v;
      return value;
    });
  };

  // useEffect(() => {
  //   if (!isReady) {
  //     // eslint-disable-next-line react-hooks/set-state-in-effect
  //     setIsReady(true);
  //   }
  // }, [isReady]);

  return {
    data,
    query,
    filters,
    setFilters,
    count: { data: count, query: countQuery },
    inactive: { data: inactive, query: inactiveQuery },
    openingDetails: { data: openingDetails, query: openingDetailsQuery },
    selectedOpening,
    setSelectedOpening,

    setIsReady,
  };
}
