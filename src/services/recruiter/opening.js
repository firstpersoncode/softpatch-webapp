import { BASE_API_URL } from '@/utils/constants';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

async function getOpeningLabels() {
  const res = await axios.get(`${BASE_API_URL}/recruiter/opening/labels`, {
    withCredentials: true,
  });

  return res.data;
}

export const useGetOpeningLabels = ({ enabled }) => {
  return useQuery({
    queryKey: ['recruiter', 'opening', 'labels'],
    queryFn: async () => {
      return getOpeningLabels();
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function getOpenings(filters) {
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
  if (filters.work_setup && filters.work_setup.length) {
    qs.append('work_setup', filters.work_setup.join(','));
  }
  if (filters.job_arrangement && filters.job_arrangement.length) {
    qs.append('job_arrangement', filters.job_arrangement.join(','));
  }
  if (filters.location && filters.location.length) {
    qs.append('location', filters.location.map((f) => f.label).join(','));
  }

  const res = await axios.get(
    `${BASE_API_URL}/recruiter/opening?${qs.toString()}`,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useGetOpenings = ({ enabled, filters }) => {
  return useQuery({
    queryKey: [
      'recruiter',
      'opening',
      'list',
      filters.page,
      filters.limit,
      filters.sortBy,
      filters.sort,
      filters.search,
      filters.labels.map((f) => f.id).join(','),
      filters.frameworks.map((f) => f.id).join(','),
      filters.work_setup.join(','),
      filters.job_arrangement.join(','),
      filters.location.map((f) => f.label).join(','),
    ],
    queryFn: async () => {
      return getOpenings(filters);
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function countOpenings(filters) {
  const qs = new URLSearchParams();
  // if (filters.page) qs.append('page', filters.page);
  // if (filters.limit) qs.append('limit', filters.limit);
  // if (filters.sortBy) qs.append('sortBy', filters.sortBy);
  // if (filters.sort) qs.append('sort', filters.sort);

  if (filters.search) qs.append('search', filters.search);

  if (filters.labels && filters.labels.length) {
    qs.append('labels', filters.labels.map((f) => f.id).join(','));
  }

  if (filters.frameworks && filters.frameworks.length) {
    qs.append('frameworks', filters.frameworks.map((f) => f.id).join(','));
  }
  if (filters.work_setup && filters.work_setup.length) {
    qs.append('work_setup', filters.work_setup.join(','));
  }
  if (filters.job_arrangement && filters.job_arrangement.length) {
    qs.append('job_arrangement', filters.job_arrangement.join(','));
  }
  if (filters.location && filters.location.length) {
    qs.append('location', filters.location.map((f) => f.label).join(','));
  }

  const res = await axios.get(
    `${BASE_API_URL}/recruiter/opening/count?${qs.toString()}`,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useCountOpenings = ({ enabled, filters }) => {
  return useQuery({
    queryKey: [
      'recruiter',
      'opening',
      'list',
      'count',
      filters.search,
      filters.labels.map((f) => f.id).join(','),
      filters.frameworks.map((f) => f.id).join(','),
      filters.work_setup.join(','),
      filters.job_arrangement.join(','),
      filters.location.map((f) => f.label).join(','),
      // filters.page,
      // filters.limit,
      // filters.sortBy,
      // filters.sort,
    ],
    queryFn: async () => {
      return countOpenings(filters);
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function getInactiveOpenings() {
  const res = await axios.get(`${BASE_API_URL}/recruiter/opening/inactive`, {
    withCredentials: true,
  });

  return res.data;
}

export const useGetInactiveOpenings = ({ enabled }) => {
  return useQuery({
    queryKey: ['recruiter', 'opening', 'list', 'inactive'],
    queryFn: async () => {
      return getInactiveOpenings();
    },
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function createOpening(data) {
  const res = await axios.post(`${BASE_API_URL}/recruiter/opening`, data, {
    withCredentials: true,
  });

  return res.data;
}

export const useCreateOpening = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      return createOpening(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening', 'list'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening', 'labels'],
      });
    },
  });
};

async function createOpeningPipeline(data) {
  const res = await axios.post(
    `${BASE_API_URL}/recruiter/opening/pipeline`,
    data,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useCreateOpeningPipeline = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      return createOpeningPipeline(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening', 'list'],
      });
    },
  });
};

async function finishOpeningPipeline(id) {
  const res = await axios.get(
    `${BASE_API_URL}/recruiter/opening/pipeline/${id}/finish`,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useFinishOpeningPipeline = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      return finishOpeningPipeline(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening', 'list'],
      });
    },
  });
};

async function getOpeningById(id) {
  const res = await axios.get(`${BASE_API_URL}/recruiter/opening/${id}`, {
    withCredentials: true,
  });

  return res.data;
}

export const useGetOpeningById = ({ enabled, id }) => {
  return useQuery({
    queryKey: ['recruiter', 'opening', 'detail', id],
    queryFn: async () => {
      return getOpeningById(id);
    },
    // placeholderData: (prev) => prev,
    enabled,
  });
};

async function updateOpening(opening) {
  const res = await axios.put(
    `${BASE_API_URL}/recruiter/opening/update`,
    opening,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useUpdateOpening = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (opening) => {
      return updateOpening(opening);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening', 'list'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening', 'labels'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening', 'detail', variables.id],
      });
    },
  });
};

async function deleteOpening(id) {
  const res = await axios.delete(
    `${BASE_API_URL}/recruiter/opening/${id}`,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useDeleteOpening = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      return deleteOpening(id);
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'opening', 'list'],
      });
      queryClient.removeQueries({
        queryKey: ['recruiter', 'opening', 'detail', id],
      });
    },
  });
};
