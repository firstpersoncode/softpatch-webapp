import { BASE_API_URL } from '@/utils/constants';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

async function getUser() {
  const res = await axios.get(`${BASE_API_URL}/session`, {
    withCredentials: true,
  });

  return res.data;
}

export const useGetUser = () => {
  return useQuery({
    queryKey: ['session'],
    queryFn: async () => {
      return getUser();
    },
    placeholderData: (prev) => prev,
  });
};

async function signin(credentials) {
  const res = await axios.post(`${BASE_API_URL}/session/signin`, credentials, {
    withCredentials: true,
  });

  return res.data;
}

export const useSignIn = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (credentials) => {
      return signin(credentials);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['session'],
      });
      queryClient.invalidateQueries({
        queryKey: ['talent'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter'],
      });
    },
  });
};

async function signup(credentials) {
  const res = await axios.post(`${BASE_API_URL}/session/signup`, credentials, {
    withCredentials: true,
  });

  return res.data;
}

export const useSignUp = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (credentials) => {
      return signup(credentials);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['session'],
      });
      queryClient.invalidateQueries({
        queryKey: ['talent'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter'],
      });
    },
  });
};

export async function signInGoogle(role) {
  const res = await axios.post(
    `${BASE_API_URL}/session/signin/google`,
    {
      entityRole: role,
      frontendUrl: window.location.href,
      callbackUrl: `${process.env.NEXT_PUBLIC_BASE_API_URL}/session/signin/google/callback`,
    },
    {
      withCredentials: true,
    }
  );

  const redirectUrl = res.data.data;
  window.location.href = redirectUrl;
}

export async function validateGoogleToken(token, maxAge) {
  await axios.get(
    `${BASE_API_URL}/session/signin/google/validate?token=${token}&maxAge=${maxAge}`,
    {
      withCredentials: true,
    }
  );

  window.history.replaceState(
    {},
    document.title,
    window.location.pathname + window.location.search
  );
  // window.location.reload();
}

export async function signInLinkedIn(role) {
  const res = await axios.post(
    `${BASE_API_URL}/session/signin/linkedin`,
    { role, frontendUrl: window.location.href },
    {
      withCredentials: true,
    }
  );

  const redirectUrl = res.data.redirectUrl;
  window.location.href = redirectUrl;
}

export async function validateLinkedInToken(token) {
  await axios.get(
    `${BASE_API_URL}/session/signin/linkedin/validate?token=${token}`,
    {
      withCredentials: true,
    }
  );

  window.history.replaceState(
    {},
    document.title,
    window.location.pathname + window.location.search
  );
  // window.location.reload();
}

export async function signOut() {
  return axios.get(`${BASE_API_URL}/session/signout`, {
    withCredentials: true,
  });
}

export const useSignOut = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      return signOut();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['session'],
      });
      queryClient.invalidateQueries({
        queryKey: ['talent'],
      });
      queryClient.invalidateQueries({
        queryKey: ['recruiter'],
      });
    },
  });
};
