import { BASE_API_URL } from '@/app/utils/constants';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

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
    queryKey: ['recruiter', 'assessments', 'detail', id],
    queryFn: async () => {
      return getAssessmentById(id);
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function createAssessment(assessment) {
  const res = await axios.post(
    `${BASE_API_URL}/recruiter/assessment`,
    { ...assessment, file: undefined },
    {
      withCredentials: true,
    }
  );

  const data = res.data
  const newAssessmentId = data.data;
  if (assessment.file) {
    const formData = new FormData();
    formData.append('files', assessment.file);

    await axios.post(
      `${BASE_API_URL}/recruiter/assessment/${newAssessmentId}/file`,
      formData,
      {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
  }

  return data;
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
        queryKey: ['recruiter', 'agency', 'labels'],
      });
    },
  });
};

async function updateAssessment(assessment) {
  const res = await axios.put(
    `${BASE_API_URL}/recruiter/assessment`,
    {
      ...assessment,
      file: undefined,
      should_update_file: !assessment.file || (assessment.file && !assessment.file.id),
    },
    {
      withCredentials: true,
    }
  );

  const data = res.data;
  const updatedAssessmentId = data.data;
  if (assessment.file && !assessment.file.id) {
    const formData = new FormData();
    formData.append('files', assessment.file);

    await axios.post(
      `${BASE_API_URL}/recruiter/assessment/${updatedAssessmentId}/file`,
      formData,
      {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
  }

  return data;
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
        queryKey: ['recruiter', 'agency', 'labels'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'assessments', 'detail', variables.id],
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
        queryKey: ['recruiter', 'assessments', 'detail', id],
      });
    },
  });
};
