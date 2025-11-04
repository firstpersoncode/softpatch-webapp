import { BASE_API_URL } from '@/utils/constants';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

async function changePassword(password) {
  const res = await axios.post(
    `${BASE_API_URL}/user/password/change`,
    {
      password,
    },
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useChangePassword = () => {
  return useMutation({
    mutationFn: async (password) => {
      return changePassword(password);
    },
  });
};

async function requestChangePassword(email) {
  const res = await axios.post(
    `${BASE_API_URL}/user/password/change/request`,
    {
      email,
    },
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useRequestChangePassword = () => {
  return useMutation({
    mutationFn: async (email) => {
      return requestChangePassword(email);
    },
  });
};

async function requestChangePasswordVerification(otp) {
  const res = await axios.post(
    `${BASE_API_URL}/user/password/change/verification`,
    {
      otp,
    },
    {
      withCredentials: true,
    }
  );

  return res.data;
}

export const useRequestChangePasswordVerification = () => {
  return useMutation({
    mutationFn: async (otp) => {
      return requestChangePasswordVerification(otp);
    },
  });
};
