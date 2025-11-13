'use client';

import { createContext, useContext } from 'react';
import { useEntityProvider } from './entity';
import { useCompanyProvider } from './company';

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
  company: {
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
  const entityContext = useEntityProvider(defaultContext.entity);
  const companyContext = useCompanyProvider(defaultContext.company, {
    entity: entityContext,
  });

  return (
    <RecruiterContext.Provider
      value={{ entity: entityContext, company: companyContext }}
    >
      {children}
    </RecruiterContext.Provider>
  );
}

export const useRecruiterProvider = () => useContext(RecruiterContext);
