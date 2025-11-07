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

const RecruiterContext = createContext(defaultContext);

export default function RecruiterProvider({ children }) {
  const entityContext = useEntityProvider(defaultContext);

  return (
    <RecruiterContext.Provider value={{ entity: entityContext }}>
      {children}
    </RecruiterContext.Provider>
  );
}

export const useRecruiterProvider = () => useContext(RecruiterContext);
