import { BASE_API_URL } from '@/app/utils/constants';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

async function getRecommendations() {
  const res = await axios.get(
    `${BASE_API_URL}/talent/skill-test/recommendations`,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useGetRecommendations = ({ enabled }) => {
  return useQuery({
    queryKey: ['talent', 'skill-test', 'recommendations'],
    queryFn: async () => {
      return getRecommendations();
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function getOnGoingTests() {
  const res = await axios.get(`${BASE_API_URL}/talent/skill-test/ongoing`, {
    withCredentials: true,
  });

  return res.data;
}

export const useGetOnGoingTests = ({ enabled }) => {
  return useQuery({
    queryKey: ['talent', 'skill-test', 'ongoing'],
    queryFn: async () => {
      return getOnGoingTests();
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function submitTest(testId) {
  const res = await axios.post(
    `${BASE_API_URL}/talent/skill-test/${testId}/submit`,
    {},
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useSubmitTest = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (testId) => {
      return submitTest(testId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['talent', 'skill-test', 'ongoing'],
      });
    },
  });
};
