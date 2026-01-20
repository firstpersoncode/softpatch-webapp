'use client';

import {
  useGetCandidateLogs,
  useGetCandidateNotes,
  useGetCandidateSchedules,
  useGetOpeningPipelineCandidates,
  useGetPipelineByOpeningId,
  useGetPipelineSchedules,
} from '@/services/recruiter/opening-pipeline';
import { endOfDay, endOfMonth, set, startOfDay, startOfMonth } from 'date-fns';
import { useCallback, useEffect, useMemo, useState } from 'react';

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
  selectedCandidate: null,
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
  candidateNotes: {
    data: null,
    query: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending',
    },
  },
  candidateLogs: {
    data: null,
    query: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending',
    },
  },
  candidateSchedules: {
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
    openingPipelineDefaultContext.isReady,
  );
  const [isInPipeline, _setIsInPipeline] = useState(
    openingPipelineDefaultContext.isInPipeline,
  );
  const [filterCandidates, _setFilterCandidates] = useState(
    openingPipelineDefaultContext.candidates.filters,
  );
  const [filterSchedules, _setFilterSchedules] = useState(
    openingPipelineDefaultContext.schedules.filters,
  );
  const [selectedCandidate, _setSelectedCandidate] = useState(
    openingPipelineDefaultContext.selectedCandidate,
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

  const setSelectedCandidate = useCallback((id) => {
    _setSelectedCandidate(id);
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

  const { data: candidateNotes, ...candidateNotesQuery } = useGetCandidateNotes(
    {
      enabled:
        isReady && isInPipeline && !!pipeline?.id && !!selectedCandidate?.id,
      candidateId: selectedCandidate?.id,
      pipelineId: pipeline?.id,
    },
  );

  const { data: candidateLogs, ...candidateLogsQuery } = useGetCandidateLogs({
    enabled:
      isReady && isInPipeline && !!pipeline?.id && !!selectedCandidate?.id,
    candidateId: selectedCandidate?.id,
    pipelineId: pipeline?.id,
  });

  const { data: candidateSchedules, ...candidateSchedulesQuery } =
    useGetCandidateSchedules({
      enabled:
        isReady && isInPipeline && !!pipeline?.id && !!selectedCandidate?.id,
      candidateId: selectedCandidate?.id,
      pipelineId: pipeline?.id,
    });

  const filteredCandidates = useMemo(() => {
    if (!candidates?.length) return [];
    return candidates.filter((candidate) => {
      let labelsIncluded = true;
      let groupsIncluded = true;

      if (filterCandidates.labels.length > 0) {
        const candidateLabelIds = candidate.labels.map((label) => label.id);
        const filterLabelIds = filterCandidates.labels.map((f) => f.id);
        labelsIncluded = filterLabelIds.some((labelId) =>
          candidateLabelIds.includes(labelId),
        );
      }
      if (filterCandidates.groups.length > 0) {
        const candidateGroupIds = candidate.groups.map((group) => group.id);
        const filterGroupIds = filterCandidates.groups.map((f) => f.id);
        groupsIncluded = filterGroupIds.some((groupId) =>
          candidateGroupIds.includes(groupId),
        );
      }
      return labelsIncluded && groupsIncluded;
    });
  }, [candidates, filterCandidates]);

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
      data: filteredCandidates,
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

    candidateNotes: {
      data: candidateNotes,
      query: candidateNotesQuery,
    },

    candidateLogs: {
      data: candidateLogs,
      query: candidateLogsQuery,
    },

    candidateSchedules: {
      data: candidateSchedules,
      query: candidateSchedulesQuery,
    },

    selectedCandidate,
    setSelectedCandidate,

    setIsReady,
    setIsInPipeline,
  };
}
