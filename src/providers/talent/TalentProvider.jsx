'use client';

import { createContext, useContext } from 'react';
import { useEntityProvider } from './entity';

const defaultContext = {
  entity: {
    query: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending',
    },
    data: null,
  },
};

const TalentContext = createContext(defaultContext);

export default function TalentProvider({ children }) {
  const entityContext = useEntityProvider(defaultContext.entity);

  return (
    <TalentContext.Provider value={{ entity: entityContext }}>
      {children}
    </TalentContext.Provider>
  );
}

export const useTalentProvider = () => useContext(TalentContext);
