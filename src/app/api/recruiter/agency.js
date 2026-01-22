import { BASE_API_URL } from '@/app/utils/constants';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

async function getAgencyLabels() {
  const res = await axios.get(`${BASE_API_URL}/recruiter/agency/labels`, {
    withCredentials: true,
  });

  return res.data;
}

export const useGetAgencyLabels = ({ enabled }) => {
  return useQuery({
    queryKey: ['recruiter', 'agency', 'labels'],
    queryFn: async () => {
      return getAgencyLabels();
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function getAgencies() {
  const res = await axios.get(`${BASE_API_URL}/recruiter/agency`, {
    withCredentials: true,
  });

  return res.data;
}

export const useGetAgencies = ({ enabled }) => {
  return useQuery({
    queryKey: ['recruiter', 'agency', 'list'],
    queryFn: async () => {
      return getAgencies();
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function switchAgency(agencyId) {
  const res = await axios.get(
    `${BASE_API_URL}/recruiter/agency/switch?agencyId=${agencyId}`,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useSwitchAgency = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (agencyId) => {
      return switchAgency(agencyId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'common', 'entity'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'company'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'assessments'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'talent-group'],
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

async function updateAgency(data) {
  const res = await axios.put(`${BASE_API_URL}/recruiter/agency`, data, {
    withCredentials: true,
  });

  return res.data;
}

export const useUpdateAgency = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      return updateAgency(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'agency', 'list'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'common', 'entity'],
      });
    },
  });
};

async function saveGithub(data) {
  const res = await axios.put(
    `${BASE_API_URL}/recruiter/agency/github`,
    data,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useSaveGithub = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      return saveGithub(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'common', 'entity'],
      });
    },
  });
};