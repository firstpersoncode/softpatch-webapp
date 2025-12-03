'use client';

import { useEffect, useState } from 'react';
import { useGetAgencies } from '@/services/recruiter/agency';

export const agencyDefaultContext = {
  isReady: false,
  query: {
    isFetching: false,
    isFetched: false,
    error: null,
    status: 'pending',
  },
  data: null,
};

export function useAgencyProvider({ entity }) {
  const [isReady, setIsReady] = useState(agencyDefaultContext.isReady);
  const { data, ...query } = useGetAgencies({
    enabled: isReady && !!entity.data,
  });

  useEffect(() => {
    if (!isReady) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsReady(true);
    }
  }, [isReady]);

  return { isReady, data, query, setIsReady };
}
