'use client';

import { useEffect, useState } from 'react';
import { useGetEntity } from '@/services/recruiter/common';
import { useGlobalProvider } from '../GlobalProvider';

export function useEntityProvider(defaultContext) {
  const [isReady, setIsReady] = useState(false);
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

  return { data, query };
}
