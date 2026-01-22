import { BASE_API_URL } from '@/app/utils/constants';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

async function getEntity() {
  const res = await axios.get(`${BASE_API_URL}/talent/entity`, {
    withCredentials: true,
  });

  return res.data;
}

export const useGetEntity = ({ enabled }) => {
  return useQuery({
    queryKey: ['talent', 'common', 'entity'],
    queryFn: async () => {
      return getEntity();
    },
    // placeholderData: (prev) => prev,
    enabled,
  });
};
