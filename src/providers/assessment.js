'use client';

import { useGetScheduledAssessment } from '@/services/assessment';
import { useCallback, useState } from 'react';

export const assessmentDefaultContext = {
  scheduled: {
    data: null,
    query: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending',
    },
    filters: {
      scheduleId: null,
      candidateId: null,
    },
  },
  isReady: false,
};

export function useAssessmentProvider() {
  const [isReady, _setIsReady] = useState(assessmentDefaultContext.isReady);
  const [scheduledFilters, _setScheduledFilters] = useState(
    assessmentDefaultContext.scheduled.filters
  );

  const { data: scheduledAssessment, ...scheduledAssessmentQuery } =
    useGetScheduledAssessment({
      enabled:
        isReady &&
        !!scheduledFilters.scheduleId &&
        !!scheduledFilters.candidateId,
      filters: scheduledFilters,
    });

  const setIsReady = useCallback((value) => {
    _setIsReady((v) => {
      if (v === value) return v;
      return value;
    });
  }, []);

  const setScheduledFilters = useCallback((newFilters) => {
    _setScheduledFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  //   useEffect(() => {
  //     if (!isReady) {
  //       // eslint-disable-next-line react-hooks/set-state-in-effect
  //       setIsReady(true);
  //     }
  //   }, [isReady]);

  return {
    scheduled: {
      data: scheduledAssessment,
      query: scheduledAssessmentQuery,
      filters: scheduledFilters,
      setFilters: setScheduledFilters,
    },
    setIsReady,
  };
}
