import { BASE_API_URL } from '@/app/utils/constants';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

async function getTalentGroups(filters) {
  const qs = new URLSearchParams();
  if (filters.page) qs.append('page', filters.page);
  if (filters.limit) qs.append('limit', filters.limit);
  if (filters.sortBy) qs.append('sortBy', filters.sortBy);
  if (filters.sort) qs.append('sort', filters.sort);

  if (filters.search) qs.append('search', filters.search);

  if (filters.labels && filters.labels.length) {
    qs.append('labels', filters.labels.map((f) => f.id).join(','));
  }
  const res = await axios.get(
    `${BASE_API_URL}/recruiter/talent-group?${qs.toString()}`,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useGetTalentGroups = ({ enabled, filters }) => {
  return useQuery({
    queryKey: [
      'recruiter',
      'talent-group',
      'list',
      filters.page,
      filters.limit,
      filters.sortBy,
      filters.sort,
      filters.search,
      filters.labels.map((f) => f.id).join(','),
    ],
    queryFn: async () => getTalentGroups(filters),
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function countTalentGroups(filters) {
  const qs = new URLSearchParams();
  if (filters.search) qs.append('search', filters.search);

  if (filters.labels && filters.labels.length) {
    qs.append('labels', filters.labels.map((f) => f.id).join(','));
  }
  const res = await axios.get(
    `${BASE_API_URL}/recruiter/talent-group/count?${qs.toString()}`,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useCountTalentGroups = ({ enabled, filters }) => {
  return useQuery({
    queryKey: [
      'recruiter',
      'talent-group',
      'list',
      'count',
      filters.search,
      filters.labels.map((f) => f.id).join(','),
    ],
    queryFn: async () => countTalentGroups(filters),
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function searchTalents(filters) {
  const qs = new URLSearchParams();
  if (filters.page) qs.append('page', filters.page);
  if (filters.limit) qs.append('limit', filters.limit);

  if (filters.search) qs.append('search', filters.search);

  if (filters.skills && filters.skills.length) {
    qs.append('skills', filters.skills.map((f) => f.id).join(','));
  }

  if (filters.location && filters.location.length) {
    qs.append('location', filters.location.map((f) => f.label).join(','));
  }

  const res = await axios.get(
    `${BASE_API_URL}/recruiter/talent-group/search-talents?${qs.toString()}`,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useSearchTalents = ({ enabled, filters }) => {
  return useQuery({
    queryKey: [
      'recruiter',
      'talent-group',
      'search-talents',
      filters.page,
      filters.limit,
      filters.search,
      filters.skills.map((f) => f.id).join(','),
      filters.location.map((f) => f.label).join(','),
    ],
    queryFn: async () => searchTalents(filters),
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function countSearchTalents(filters) {
  const qs = new URLSearchParams();

  if (filters.search) qs.append('search', filters.search);

  if (filters.skills && filters.skills.length) {
    qs.append('skills', filters.skills.map((f) => f.id).join(','));
  }

  if (filters.location && filters.location.length) {
    qs.append('location', filters.location.map((f) => f.label).join(','));
  }

  const res = await axios.get(
    `${BASE_API_URL}/recruiter/talent-group/search-talents/count?${qs.toString()}`,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useCountSearchTalents = ({ enabled, filters }) => {
  return useQuery({
    queryKey: [
      'recruiter',
      'talent-group',
      'search-talents',
      'count',
      filters.search,
      filters.skills.map((f) => f.id).join(','),
      filters.location.map((f) => f.label).join(','),
    ],
    queryFn: async () => countSearchTalents(filters),
    placeholderData: (prev) => prev,
    enabled,
  });
};

async function createTalentGroup(data) {
  const res = await axios.post(`${BASE_API_URL}/recruiter/talent-group`, data, {
    withCredentials: true,
  });

  return res.data;
}

export const useCreateTalentGroup = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      return createTalentGroup(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'talent-group', 'list'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'agency', 'labels'],
      });
    },
  });
};

async function updateTalentGroup(data) {
  const res = await axios.put(`${BASE_API_URL}/recruiter/talent-group`, data, {
    withCredentials: true,
  });

  return res.data;
}

export const useUpdateTalentGroup = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      return updateTalentGroup(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'talent-group', 'list'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'agency', 'labels'],
      });
      // queryClient.invalidateQueries({
      //   queryKey: ['recruiter', 'talent-group', variables.id],
      // });
    },
  });
};

async function deleteTalentGroup(id) {
  const res = await axios.delete(
    `${BASE_API_URL}/recruiter/talent-group/${id}`,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useDeleteTalentGroup = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      return deleteTalentGroup(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'talent-group', 'list'],
      });
      // queryClient.removeQueries({
      //   queryKey: ['recruiter', 'talent-group', id],
      // });
    },
  });
};

export async function inviteTalentCheckEmail(email) {
  const res = await axios.post(
    `${BASE_API_URL}/recruiter/talent-group/invite-talent-check-email`,
    { email },
    {
      withCredentials: true,
    }
  );

  return res.data;
}

async function inviteTalent(userTalent) {
  const res = await axios.post(
    `${BASE_API_URL}/recruiter/talent-group/invite-talent`,
    { ...userTalent, resume: undefined },
    {
      withCredentials: true,
    }
  );

  const data = res.data;
  const talentId = data.data;
  if (userTalent.resume && talentId) {
    const formData = new FormData();
    formData.append('files', userTalent.resume);
    await axios.post(
      `${BASE_API_URL}/recruiter/talent-group/invite-talent/${talentId}/resume`,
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

export const useInviteTalent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (userTalent) => {
      return inviteTalent(userTalent);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['recruiter', 'talent-group', 'search-talents'],
      });
    },
  });
};