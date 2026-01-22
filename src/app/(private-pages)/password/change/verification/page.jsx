'use client';

import { Container, Box, Fade } from '@mui/material';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  useRequestChangePassword,
  useRequestChangePasswordVerification,
} from '@/app/api/user';
import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import OTPVerification from '@/app/components/OTPVerification';

const VerifyChangePassword = () => {
  const router = useRouter();

  const {
    otpVerification: { setMode },
  } = useGlobalProvider();

  const requestChangePassword = useRequestChangePassword();
  const requestChangePasswordVerification =
    useRequestChangePasswordVerification();

  useEffect(() => {
    setMode('verification');
  }, [setMode]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: (theme) => theme.palette.grey[50],
      }}
    >
      <Container
        sx={{
          position: 'relative',
          px: 2,
          pb: 4,
        }}
        maxWidth='sm'
      >
        <Fade in={true} timeout={800}>
          <Box>
            <OTPVerification
              verifyService={requestChangePasswordVerification}
              requestService={requestChangePassword}
              onSuccess={() => {
                router.replace('/password/change/reset');
              }}
            />
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};
export default VerifyChangePassword;
