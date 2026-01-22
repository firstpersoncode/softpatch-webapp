import { BASE_API_URL } from '@/app/utils/constants';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

async function saveProfile(profile) {
  const res = await axios.post(`${BASE_API_URL}/recruiter/profile`, profile, {
    withCredentials: true,
  });

  return res.data;
}

export const useSaveProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile) => {
      return saveProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'common', 'entity'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'company', 'list'],
      });
    },
  });
};
