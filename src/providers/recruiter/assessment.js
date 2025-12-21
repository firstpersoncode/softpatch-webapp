'use client';

import { useCallback, useState } from 'react';
import {
  useCountAssessments,
  useGetAssessmentById,
  useGetAssessments,
} from '@/services/recruiter/assessment';

export const assessmentDefaultContext = {
  isReady: false,
  selectedAssessment: null,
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
  assessmentDetails: {
    query: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending',
    },
    data: null,
  },
};

export function useAssessmentProvider() {
  const [isReady, _setIsReady] = useState(assessmentDefaultContext.isReady);
  const [filters, _setFilters] = useState(assessmentDefaultContext.filters);
  const [selectedAssessment, _setSelectedAssessment] = useState(
    assessmentDefaultContext.selectedAssessment
  );

  const { data, ...query } = useGetAssessments({
    enabled: isReady,
    filters,
  });

  const { data: count, ...countQuery } = useCountAssessments({
    enabled: isReady,
    filters,
  });

  const { data: assessmentDetails, ...assessmentDetailsQuery } =
    useGetAssessmentById({
      enabled: isReady && !!selectedAssessment,
      id: selectedAssessment,
    });

  const setSelectedAssessment = useCallback((assessmentId) => {
    _setSelectedAssessment(assessmentId);
  }, []);

  const setFilters = useCallback((newFilters) => {
    _setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const setIsReady = useCallback((value) => {
    _setIsReady(v => {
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
    assessmentDetails: {
      data: assessmentDetails,
      query: assessmentDetailsQuery,
    },
    selectedAssessment,
    setSelectedAssessment,

    setIsReady,
  };
}
