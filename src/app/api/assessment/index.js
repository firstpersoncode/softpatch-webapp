import { BASE_API_URL } from '@/app/utils/constants';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export async function getScheduledAssessment(filters) {
  const qs = new URLSearchParams();
  qs.append('schedule', filters.scheduleId);
  qs.append('candidate', filters.candidateId);
  const res = await axios.get(
    `${BASE_API_URL}/assessment/scheduled?${qs.toString()}`,
    {
      withCredentials: true,
    }
  );
  return res.data;
}

export const useGetScheduledAssessment = ({
  enabled,
  filters,
}) => {
  return useQuery({
    queryKey: ['assessment', 'scheduled', filters.scheduleId, filters.candidateId],
    queryFn: async () => {
      return getScheduledAssessment(filters);
    },
    enabled,
  });
};
