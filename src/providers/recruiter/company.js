'use client';

import { useEffect, useState } from 'react';
import { useGetCompanies } from '@/services/recruiter/company';

export const companyDefaultContext = {
  isReady: false,
  query: {
    isFetching: false,
    isFetched: false,
    error: null,
    status: 'pending',
  },
  data: null,
};

export function useCompanyProvider({ entity }) {
  const [isReady, setIsReady] = useState(companyDefaultContext.isReady);
  const { data, ...query } = useGetCompanies({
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
