'use client';

import { useEffect, useState } from 'react';
import { useGetEntity } from '@/app/api/recruiter/common';
import { useGlobalProvider } from '@/app/providers/GlobalProvider';

export const entityDefaultContext = {
  isReady: false,
  query: {
    isFetching: false,
    isFetched: false,
    error: null,
    status: 'pending',
  },
  data: null,
};

export function useEntityProvider() {
  const [isReady, setIsReady] = useState(entityDefaultContext.isReady);
  const {
    session: { user },
  } = useGlobalProvider();
  const { data, ...query } = useGetEntity({ enabled: isReady && !!user });

  useEffect(() => {
    if (!isReady) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsReady(true);
    }
  }, [isReady]);

  return { isReady, data, query };
}
