'use client';

import {
  useGetOpeningPipelineCandidates,
  useGetPipelineByOpeningId,
  useGetPipelineSchedules,
} from '@/services/recruiter/opening-pipeline';
import { endOfDay, endOfMonth, set, startOfDay, startOfMonth } from 'date-fns';
import { useCallback, useEffect, useState } from 'react';

export const openingPipelineDefaultContext = {
  isReady: false,
  isInPipeline: false,
  data: null,
  query: {
    isFetching: false,
    isFetched: false,
    error: null,
    status: 'pending',
  },
  schedules: {
    data: null,
    query: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending',
    },
    filters: {
      start_date: startOfMonth(startOfDay(new Date())),
      end_date: endOfMonth(endOfDay(new Date())),
    },
  },
  candidates: {
    data: null,
    query: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending',
    },
    filters: {
      labels: [],
      groups: [],
    },
  },
  labels: {
    data: null,
    query: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending',
    },
  },
};

export function useOpeningPipelineProvider({ company, opening }) {
  const [isReady, _setIsReady] = useState(
    openingPipelineDefaultContext.isReady
  );
  const [isInPipeline, _setIsInPipeline] = useState(
    openingPipelineDefaultContext.isInPipeline
  );
  const [filterCandidates, _setFilterCandidates] = useState(
    openingPipelineDefaultContext.candidates.filters
  );
  const [filterSchedules, _setFilterSchedules] = useState(
    openingPipelineDefaultContext.schedules.filters
  );

  const setIsReady = useCallback((value) => {
    _setIsReady((v) => {
      if (v === value) return v;
      return value;
    });
  }, []);

  const setIsInPipeline = useCallback((value) => {
    _setIsInPipeline((v) => {
      if (v === value) return v;
      return value;
    });
  }, []);

  const setFilterCandidates = useCallback((newFilters) => {
    _setFilterCandidates((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const setFilterSchedules = useCallback((newFilters) => {
    _setFilterSchedules((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const { data: schedules, ...schedulesQuery } = useGetPipelineSchedules({
    enabled: isReady && !!company.data,
    filters: filterSchedules,
  });

  const { data: pipeline, ...pipelineQuery } = useGetPipelineByOpeningId({
    enabled: isReady && isInPipeline && !!opening.openingDetails.data,
    openingId: opening.openingDetails.data?.id,
  });

  const { data: candidates, ...candidatesQuery } =
    useGetOpeningPipelineCandidates({
      enabled: isReady && isInPipeline && !!pipeline,
      filters: filterCandidates,
      id: pipeline?.id,
    });

  useEffect(() => {
    if (!isReady) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      _setIsReady(true);
    }
  }, [isReady]);

  return {
    isReady,
    isInPipeline,

    data: pipeline,
    query: pipelineQuery,

    candidates: {
      data: candidates,
      query: candidatesQuery,
      filters: filterCandidates,
      setFilters: setFilterCandidates,
    },

    schedules: {
      data: schedules,
      query: schedulesQuery,
      filters: filterSchedules,
      setFilters: setFilterSchedules,
    },

    setIsReady,
    setIsInPipeline,
  };
}
