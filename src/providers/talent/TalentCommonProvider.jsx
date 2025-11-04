'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useGetEntity } from '@/services/talent/common';
import { useSession } from '../SessionProvider';

const talentCommonContext = {
  entityQuery: {
    isFetching: false,
    isFetched: false,
    error: null,
  },
  entity: null,
};

const TalentCommonContext = createContext(talentCommonContext);

export default function TalentCommonProvider({ children }) {
  const [isReady, setIsReady] = useState(false);
  const { user } = useSession();
  const { data, ...entityQuery } = useGetEntity({ enabled: isReady && !!user });

  useEffect(() => {
    if (!isReady) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsReady(true);
    }
  }, [isReady]);

  return (
    <TalentCommonContext.Provider
      value={{ entityQuery, entity: data }}
    >
      {children}
    </TalentCommonContext.Provider>
  );
}

export const useTalentCommon = () => useContext(TalentCommonContext);
