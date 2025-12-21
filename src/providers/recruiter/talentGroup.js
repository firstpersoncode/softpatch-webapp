'use client';

import { useCallback, useState } from 'react';
import {
  useCountSearchTalents,
  useCountTalentGroups,
  useGetTalentGroups,
  useSearchTalents,
} from '@/services/recruiter/talent-group';

export const talentGroupDefaultContext = {
  isReady: false,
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
};

export function useTalentGroupProvider() {
  const [isReady, _setIsReady] = useState(talentGroupDefaultContext.isReady);
  const [filters, _setFilters] = useState(talentGroupDefaultContext.filters);
  const [searchFilters, _setSearchFilters] = useState(
    talentGroupDefaultContext.search.filters
  );
  const [selectedGroup, _setSelectedGroup] = useState(
    talentGroupDefaultContext.selectedGroup
  );

  const { data, ...query } = useGetTalentGroups({
    enabled: isReady,
    filters,
  });

  const { data: count, ...countQuery } = useCountTalentGroups({
    enabled: isReady,
    filters,
  });

  const { data: searchResults, ...searchQuery } = useSearchTalents({
    enabled:
      isReady &&
      Boolean(
        searchFilters.search ||
          (searchFilters.skills && searchFilters.skills.length) ||
          (searchFilters.location && searchFilters.location.length)
      ),
    filters: searchFilters,
  });

  const { data: countSearch, ...countSearchQuery } = useCountSearchTalents({
    enabled:
      isReady &&
      Boolean(
        searchFilters.search ||
          (searchFilters.skills && searchFilters.skills.length) ||
          (searchFilters.location && searchFilters.location.length)
      ),
    filters: searchFilters,
  });

  const setSelectedGroup = useCallback((id) => {
    _setSelectedGroup(id);
  }, []);

  const setFilters = useCallback((newFilters) => {
    _setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const setSearchFilters = useCallback((newFilters) => {
    _setSearchFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const setIsReady = useCallback((value) => {
    _setIsReady((v) => {
      if (v === value) return v;
      return value;
    });
  }, []);

  // useEffect(() => {
  //   if (!isReady) {
  //     // eslint-disable-next-line react-hooks/set-state-in-effect
  //     setIsReady(true);
  //   }
  // }, [isReady]);

  return {
    isReady,
    data,
    query,
    filters,
    setFilters,
    count: { data: count, query: countQuery },
    search: {
      data: searchResults,
      query: searchQuery,
      filters: searchFilters,
      setFilters: setSearchFilters,
      count: { data: countSearch, query: countSearchQuery },
    },

    selectedGroup,
    setSelectedGroup,

    setIsReady,
  };
}
