import { BASE_API_URL } from '@/utils/constants';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

async function getAssessmentLabels() {
  const res = await axios.get(`${BASE_API_URL}/recruiter/assessment/labels`, {
    withCredentials: true,
  });

  return res.data;
}

export const useGetAssessmentLabels = ({ enabled }) => {
  return useQuery({
    queryKey: ['recruiter', 'assessments', 'labels'],
    queryFn: async () => {
      return getAssessmentLabels();
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function getAssessments(filters) {
  const qs = new URLSearchParams();
  if (filters.page) qs.append('page', filters.page);
  if (filters.limit) qs.append('limit', filters.limit);
  if (filters.sortBy) qs.append('sortBy', filters.sortBy);
  if (filters.sort) qs.append('sort', filters.sort);

  if (filters.search) qs.append('search', filters.search);

  if (filters.labels && filters.labels.length) {
    qs.append('labels', filters.labels.map((f) => f.id).join(','));
  }

  if (filters.frameworks && filters.frameworks.length) {
    qs.append('frameworks', filters.frameworks.map((f) => f.id).join(','));
  }

  const res = await axios.get(
    `${BASE_API_URL}/recruiter/assessment?${qs.toString()}`,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useGetAssessments = ({ enabled, filters }) => {
  return useQuery({
    queryKey: [
      'recruiter',
      'assessments',
      'list',
      filters.page,
      filters.limit,
      filters.sortBy,
      filters.sort,
      filters.search,
      filters.labels.map((f) => f.id).join(','),
      filters.frameworks.map((f) => f.id).join(','),
    ],
    queryFn: async () => getAssessments(filters),
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function countAssessments(filters) {
  const qs = new URLSearchParams();
  if (filters.search) qs.append('search', filters.search);

  if (filters.labels && filters.labels.length) {
    qs.append('labels', filters.labels.map((f) => f.id).join(','));
  }

  if (filters.frameworks && filters.frameworks.length) {
    qs.append('frameworks', filters.frameworks.map((f) => f.id).join(','));
  }

  const res = await axios.get(
    `${BASE_API_URL}/recruiter/assessment/count?${qs.toString()}`,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useCountAssessments = ({ enabled, filters }) => {
  return useQuery({
    queryKey: [
      'recruiter',
      'assessments',
      'list',
      'count',
      filters.search,
      filters.labels.map((f) => f.id).join(','),
      filters.frameworks.map((f) => f.id).join(','),
    ],
    queryFn: async () => countAssessments(filters),
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function getAssessmentById(id) {
  const res = await axios.get(`${BASE_API_URL}/recruiter/assessment/${id}`, {
    withCredentials: true,
  });

  return res.data;
}

export const useGetAssessmentById = ({ enabled, id }) => {
  return useQuery({
    queryKey: ['recruiter', 'assessments', id],
    queryFn: async () => {
      return getAssessmentById(id);
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function createAssessment(data) {
  const res = await axios.post(
    `${BASE_API_URL}/recruiter/assessment`,
    { ...data, file: undefined },
    {
      withCredentials: true,
    }
  );

  const newAssessment = res.data.data;
  if (data.file) {
    const formData = new FormData();
    formData.append('files', data.file);

    await axios.post(
      `${BASE_API_URL}/recruiter/assessment/${newAssessment.id}/file`,
      formData,
      {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
  }

  return newAssessment;
}

export const useCreateAssessment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      return createAssessment(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'assessments', 'list'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'assessments', 'labels'],
      });
    },
  });
};

async function updateAssessment(data) {
  const res = await axios.put(
    `${BASE_API_URL}/recruiter/assessment`,
    {
      ...data,
      file: undefined,
      should_update_file: !data.file || (data.file && !data.file.id),
    },
    {
      withCredentials: true,
    }
  );

  const updatedAssessment = res.data.data;
  if (data.file && !data.file.id) {
    const formData = new FormData();
    formData.append('files', data.file);

    await axios.post(
      `${BASE_API_URL}/recruiter/assessment/${updatedAssessment.id}/file`,
      formData,
      {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
  }

  return updatedAssessment;
}

export const useUpdateAssessment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      return updateAssessment(data);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'assessments', 'list'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'assessments', 'labels'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'assessments', variables.id],
      });
    },
  });
};

async function deleteAssessment(id) {
  const res = await axios.delete(`${BASE_API_URL}/recruiter/assessment/${id}`, {
    withCredentials: true,
  });

  return res.data;
}

export const useDeleteAssessment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      return deleteAssessment(id);
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'assessments', 'list'],
      });
      queryClient.removeQueries({
        queryKey: ['recruiter', 'assessments', id],
      });
    },
  });
};
