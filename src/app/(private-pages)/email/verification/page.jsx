'use client';

import { Container, Box, Fade } from '@mui/material';
import { useCallback, useEffect } from 'react';
import { useRequestVerifyEmail, useVerifyEmail } from '@/app/api/user';
import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import OTPVerification from '@/app/components/OTPVerification';
import { useRouter } from 'next/navigation';

const VerifyEmail = () => {
  const {
    session: { user },
    otpVerification: { setMode, redirectUrl },
  } = useGlobalProvider();

  const router = useRouter();

  const verifyEmail = useVerifyEmail();
  const requestVerifyEmail = useRequestVerifyEmail();

  const onSuccess = useCallback(() => {
    router.replace(redirectUrl || (user ? `/${user.entity_role}/home` : '/'));
    // window.location.href = redirectUrl || '/';
  }, [user, router, redirectUrl]);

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
              verifyService={verifyEmail}
              requestService={requestVerifyEmail}
              onSuccess={onSuccess}
            />
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};
export default VerifyEmail;
