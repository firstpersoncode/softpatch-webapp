'use client';

import { useSession } from '@/providers/SessionProvider';
import { useEffect } from 'react';
import { Box, Button, Typography } from '@mui/material';
import { signOut } from '@/services/session';

export default function Home() {
  const { createCheckSession, user } = useSession();

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'talent',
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
    <Box>
      <Typography variant='h4' gutterBottom>
        Welcome to the Talent Page
      </Typography>

      {!!user && <Button
        variant='contained'
        color='primary'
        onClick={() => {
            alert('Logging out...')
            signOut();
        }}
      >
        Log Out
      </Button>}
    </Box>
  );
}
