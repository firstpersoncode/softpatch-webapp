import { BASE_API_URL } from '@/app/utils/constants';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { uploadResume } from '@/app/api/talent/profile';

export async function getOpenings(filters) {
  const qs = new URLSearchParams();
  if (filters.page) qs.append('page', filters.page);
  if (filters.limit) qs.append('limit', filters.limit);

  if (filters.search) qs.append('search', filters.search);

  if (filters.frameworks && filters.frameworks.length > 0) {
    qs.append('frameworks', filters.frameworks.map((f) => f.id).join(','));
  }

  if (filters.location && filters.location.length > 0) {
    qs.append('location', filters.location.map((f) => f.label).join(','));
  }

  if (filters.work_setup && filters.work_setup.length > 0) {
    qs.append('work_setup', filters.work_setup.join(','));
  }

  if (filters.job_arrangement && filters.job_arrangement.length > 0) {
    qs.append('job_arrangement', filters.job_arrangement.join(','));
  }

  const res = await axios.get(`${BASE_API_URL}/opening?${qs.toString()}`, {
    withCredentials: true,
  });

  return res.data;
}

export const useGetOpenings = ({ enabled, filters }) => {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: [
      'opening',
      'list',
      filters.page,
      filters.limit,
      filters.search,
      filters.frameworks.map((f) => f.id).join(','),
      filters.location.map((f) => f.label).join(','),
      filters.work_setup.join(','),
      filters.job_arrangement.join(','),
    ],
    queryFn: async () => {
      const jobs = await getOpenings(filters);
      const cachedData =
        queryClient.getQueryData([
          'opening',
          'list',
          filters.search,
          filters.frameworks.map((f) => f.id).join(','),
          filters.location.map((f) => f.label).join(','),
          filters.work_setup.join(','),
          filters.job_arrangement.join(','),
        ]) || [];
      const data = [...cachedData, ...jobs];
      queryClient.setQueryData(
        [
          'opening',
          'list',
          filters.search,
          filters.frameworks.map((f) => f.id).join(','),
          filters.location.map((f) => f.label).join(','),
          filters.work_setup.join(','),
          filters.job_arrangement.join(','),
        ],
        data
      );
      return data;
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};

export async function countOpenings(filters) {
  const qs = new URLSearchParams();

  if (filters.search) qs.append('search', filters.search);

  if (filters.frameworks && filters.frameworks.length > 0) {
    qs.append('frameworks', filters.frameworks.map((f) => f.id).join(','));
  }

  if (filters.location && filters.location.length > 0) {
    qs.append('location', filters.location.map((f) => f.label).join(','));
  }

  if (filters.work_setup && filters.work_setup.length > 0) {
    qs.append('work_setup', filters.work_setup.join(','));
  }

  if (filters.job_arrangement && filters.job_arrangement.length > 0) {
    qs.append('job_arrangement', filters.job_arrangement.join(','));
  }

  const res = await axios.get(
    `${BASE_API_URL}/opening/count?${qs.toString()}`,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useCountOpenings = ({ enabled, filters }) => {
  return useQuery({
    queryKey: [
      'opening',
      'count',
      filters.search,
      filters.frameworks.map((f) => f.id).join(','),
      filters.location.map((f) => f.label).join(','),
      filters.work_setup.join(','),
      filters.job_arrangement.join(','),
    ],
    queryFn: async () => {
      return countOpenings(filters);
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};

export async function getOpeningBySlug(slug) {
  const res = await axios.get(`${BASE_API_URL}/opening/${slug}`, {
    withCredentials: true,
  });
  return res.data;
}

export const useGetOpeningBySlug = ({ enabled, slug }) => {
  return useQuery({
    queryKey: ['opening', 'details', slug],
    queryFn: async () => {
      return getOpeningBySlug(slug);
    },
    enabled,
  });
};

async function applyToOpening(application) {
  const res = await axios.post(
    `${BASE_API_URL}/opening/apply`,
    {
      ...application,
      resume: application.resume.id ? 'CURRENT_RESUME' : 'NEW_RESUME',
    },
    {
      withCredentials: true,
    }
  );
  const data = res.data;
  const candidateId = data.data;
  if (!application.resume.id && candidateId) {
    const formData = new FormData();
    formData.append('files', application.resume);
    await axios.post(
      `${BASE_API_URL}/opening/apply/resume/${candidateId}`,
      formData,
      {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    // also update resume in profile
    await uploadResume(application.resume);
  }

  return data;
}

export const useApplyToOpening = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (application) => {
      return applyToOpening(application);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['session'],
      });
      queryClient.invalidateQueries({ queryKey: ['opening', 'list'] });
      queryClient.invalidateQueries({
        queryKey: ['opening', 'details', variables.slug],
      });
      queryClient.invalidateQueries({
        queryKey: ['talent', 'opening', 'list'],
      });
      
    },
  });
};
