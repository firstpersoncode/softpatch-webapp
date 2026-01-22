import { BASE_API_URL } from '@/app/utils/constants';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

async function saveProfile(profile) {
  const res = await axios.post(`${BASE_API_URL}/talent/profile`, profile, {
    withCredentials: true,
  });

  return res.data;
}

export async function uploadResume(file) {
  const formData = new FormData();
  formData.append('files', file);

  const res = await axios.post(`${BASE_API_URL}/talent/profile/resume`, formData, {
    withCredentials: true,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return res.data;
}

export const useSaveProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile) => {
      const res = await saveProfile({ ...profile, resume: undefined });
      if (profile.resume && !profile.resume.id) {
        return uploadResume(profile.resume);
      }
      return res;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['talent', 'common', 'entity'],
      });
    },
  });
};

async function saveExperiences(experiences) {
  const res = await axios.post(
    `${BASE_API_URL}/talent/profile/experiences`,
    experiences,
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useSaveExperiences = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (experiences) => {
      return saveExperiences(experiences);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['talent', 'common', 'entity'],
      });
    },
  });
};

async function saveProjects(projects) {
  const res = await axios.post(`${BASE_API_URL}/talent/profile/projects`, projects, {
    withCredentials: true,
  });

  return res.data;
}

export const useSaveProjects = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (projects) => {
      return saveProjects(projects);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['talent', 'common', 'entity'],
      });
    },
  });
};

async function saveSkills(skills) {
  const res = await axios.post(`${BASE_API_URL}/talent/profile/skills`, skills, {
    withCredentials: true,
  });

  return res.data;
}

export const useSaveSkills = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (skills) => {
      return saveSkills(skills);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['talent', 'common', 'entity'],
      });
    },
  });
};
