'use client';

import { useGlobalProvider } from '@/providers/GlobalProvider';
import { useEffect } from 'react';
import { Alert, Container, Skeleton } from '@mui/material';

export default function RecruiterHome() {
  const {
    session: { user, userQuery, createCheckSession },
  } = useGlobalProvider();

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'recruiter',
      header: {
        title: 'Welcome Back!',
        content: 'Please sign in to continue.',
      },
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  return (
    <Container maxWidth='md' sx={{ pb: 4 }}>
      {userQuery.status === 'pending' || !user ? (
        <Skeleton width='100%' height='50px' />
      ) : (
        <Alert severity='info' sx={{ mt: 2 }}>
          In Progress. More features will be added soon.
        </Alert>
      )}
    </Container>
  );
}
