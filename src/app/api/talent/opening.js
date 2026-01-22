import { BASE_API_URL } from '@/app/utils/constants';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

async function getOpenings(filters) {
  const qs = new URLSearchParams();
  if (filters.page) qs.append('page', filters.page);
  if (filters.limit) qs.append('limit', filters.limit);
  const res = await axios.get(
    `${BASE_API_URL}/talent/opening?${qs.toString()}`,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useGetOpenings = ({ enabled, filters }) => {
  return useQuery({
    queryKey: ['talent', 'opening', 'list', filters.page, filters.limit],
    queryFn: async () => {
      return getOpenings(filters);
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};

export async function countOpenings() {
  const res = await axios.get(`${BASE_API_URL}/talent/opening/count`, {
    withCredentials: true,
  });

  return res.data;
}

export const useCountOpenings = ({ enabled }) => {
  return useQuery({
    queryKey: ['talent', 'opening', 'count'],
    queryFn: async () => {
      return countOpenings();
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};
