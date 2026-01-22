import { BASE_API_URL } from '@/app/utils/constants';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

async function getCompanies() {
  const res = await axios.get(`${BASE_API_URL}/recruiter/company`, {
    withCredentials: true,
  });

  return res.data;
}

export const useGetCompanies = ({ enabled }) => {
  return useQuery({
    queryKey: ['recruiter', 'company', 'list'],
    queryFn: async () => {
      return getCompanies();
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function switchCompany(companyId) {
  const res = await axios.get(
    `${BASE_API_URL}/recruiter/company/switch?companyId=${companyId}`,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useSwitchCompany = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (companyId) => {
      return switchCompany(companyId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'common', 'entity'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline'],
      });
    },
  });
};

async function createCompany(data) {
  const res = await axios.post(`${BASE_API_URL}/recruiter/company`, data, {
    withCredentials: true,
  });

  return res.data;
}

export const useCreateCompany = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      return createCompany(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'company', 'list'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'common', 'entity'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening-pipeline'],
      });
    },
  });
};

async function updateCompany(data) {
  const res = await axios.put(`${BASE_API_URL}/recruiter/company`, data, {
    withCredentials: true,
  });

  return res.data;
}

export const useUpdateCompany = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      return updateCompany(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'company', 'list'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'common', 'entity'],
      });
    },
  });
};
