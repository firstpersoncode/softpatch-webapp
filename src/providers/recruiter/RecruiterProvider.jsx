'use client';

import { createContext, useContext } from 'react';
import { useEntityProvider } from './entity';
import { useCompanyProvider } from './company';
import { useOpeningProvider } from './opening';
import { useTalentGroupProvider } from './talentGroup';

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
  opening: {
    count: {
      query: {
        isFetching: false,
        isFetched: false,
        error: null,
        status: 'pending',
      },
      data: null,
    },
    inactive: {
      query: {
        isFetching: false,
        isFetched: false,
        error: null,
        status: 'pending',
      },
      data: null,
    },
    query: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending',
    },
    data: null,
    filters: {
      page: 1,
      limit: 10,
      sort: 'desc',
      sortBy: 'created_at',
      search: '',
      labels: [],
      frameworks: [],
      work_setup: [],
      job_arrangement: [],
      location: [],
    },
    openingDetails: {
      query: {
        isFetching: false,
        isFetched: false,
        error: null,
        status: 'pending',
      },
      data: null,
    },
    selectedOpening: null,
  },
  talentGroup: {
    selectedGroup: null,
    query: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending',
    },
    data: null,
    filters: {
      page: 1,
      limit: 10,
      sort: 'desc',
      sortBy: 'created_at',
      search: '',
      labels: [],
    },
    count: {
      query: {
        isFetching: false,
        isFetched: false,
        error: null,
        status: 'pending',
      },
      data: null,
    },
    search: {
      query: {
        isFetching: false,
        isFetched: false,
        error: null,
        status: 'pending',
      },
      data: null,
      filters: {
        page: 1,
        limit: 10,
        search: '',
        skills: [],
        location: [],
      },
      count: {
        query: {
          isFetching: false,
          isFetched: false,
          error: null,
          status: 'pending',
        },
        data: null,
      },
    },
  },
};

const RecruiterContext = createContext(defaultContext);

export default function RecruiterProvider({ children }) {
  const entityContext = useEntityProvider(defaultContext.entity);
  const companyContext = useCompanyProvider(defaultContext.company, {
    entity: entityContext,
  });
  const openingContext = useOpeningProvider(defaultContext.opening, {
    company: companyContext,
  });
  const talentGroupContext = useTalentGroupProvider(
    defaultContext.talentGroup,
    {
      company: companyContext,
    }
  );

  return (
    <RecruiterContext.Provider
      value={{
        entity: entityContext,
        company: companyContext,
        opening: openingContext,
        talentGroup: talentGroupContext,
      }}
    >
      {children}
    </RecruiterContext.Provider>
  );
}

export const useRecruiterProvider = () => useContext(RecruiterContext);
