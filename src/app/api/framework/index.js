import { BASE_API_URL } from '@/app/utils/constants';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

async function getFrameworks() {
  const res = await axios.get(`${BASE_API_URL}/framework`, {
    withCredentials: true,
  });

  return res.data;
}

export const useGetFrameworks = ({ enabled }) => {
  return useQuery({
    queryKey: ['frameworks'],
    queryFn: async () => {
      return getFrameworks();
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};
