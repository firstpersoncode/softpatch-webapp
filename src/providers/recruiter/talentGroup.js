'use client';

import { useEffect, useState } from 'react';
import {
  useCountSearchTalents,
  useCountTalentGroups,
  useGetTalentGroups,
  useSearchTalents,
} from '@/services/recruiter/talent-group';

export function useTalentGroupProvider(defaultContext, { company }) {
  const [isReady, setIsReady] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [filters, _setFilters] = useState(defaultContext.filters);
  const [searchFilters, _setSearchFilters] = useState(
    defaultContext.search.filters
  );
  const [selectedGroup, setSelectedGroup] = useState(
    defaultContext.selectedGroup
  );

  const { data, ...query } = useGetTalentGroups({
    enabled: isReady && !!company.data,
    filters,
  });

  const { data: count, ...countQuery } = useCountTalentGroups({
    enabled: isReady && !!company.data,
    filters,
  });

  const { data: searchResults, ...searchQuery } = useSearchTalents({
    enabled: isReady && !!company.data && isSearching,
    filters: searchFilters,
  });

  const { data: countSearch, ...countSearchQuery } = useCountSearchTalents({
    enabled: isReady && !!company.data && isSearching,
    filters: searchFilters,
  });

  const setFilters = (newFilters) => {
    _setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const setSearchFilters = (newFilters) => {
    _setSearchFilters((prev) => ({ ...prev, ...newFilters }));
  };

  useEffect(() => {
    if (!isReady) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsReady(true);
    }
  }, [isReady]);

  return {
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
      isSearching,
      setIsSearching,
    },

    selectedGroup,
    setSelectedGroup,
  };
}
