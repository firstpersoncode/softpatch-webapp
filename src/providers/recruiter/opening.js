'use client';

import { useEffect, useState } from 'react';
import { useCountOpenings, useGetInactiveOpenings, useGetOpeningById, useGetOpenings } from '@/services/recruiter/opening';

export function useOpeningProvider(defaultContext, { company }) {
  const [isReady, setIsReady] = useState(false);
  const [filters, _setFilters] = useState(defaultContext.filters);
  const [selectedOpening, setSelectedOpening] = useState(defaultContext.selectedOpening);

  const { data, ...query } = useGetOpenings({
    enabled: isReady && !!company.data,
    filters,
  });

  const { data: count, ...countQuery } = useCountOpenings({
    enabled: isReady && !!company.data,
    filters,
  });

  const { data: inactive, ...inactiveQuery } = useGetInactiveOpenings({
    enabled: isReady && !!company.data,
  });

  console.log('selectedOpening',selectedOpening)

  const { data: openingDetails, ...openingDetailsQuery } = useGetOpeningById({
    enabled: isReady && !!selectedOpening,
    id: selectedOpening,
  });

  const setFilters = (newFilters) => {
    _setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  useEffect(() => {
    if (!isReady) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsReady(true);
    }
  }, [isReady]);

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
  };
}
