'use client';

import { useEffect, useState } from 'react';
import { useGetCompanies } from '@/services/recruiter/company';

export function useCompanyProvider(defaultContext, { entity }) {
  const [isReady, setIsReady] = useState(false);
  const { data, ...query } = useGetCompanies({
    enabled: isReady && !!entity.data,
  });

  useEffect(() => {
    if (!isReady) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsReady(true);
    }
  }, [isReady]);

  return { data, query };
}
