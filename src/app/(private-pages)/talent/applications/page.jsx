'use client';

import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import { useEffect } from 'react';
import { Container } from '@mui/material';
import HomeMenu from '@/app/(private-pages)/talent/home/components/HomeMenu';
import Header from '@/app/components/Header';
import ActiveApplications from '@/app/(private-pages)/talent/home/components/ActiveApplications';
import { useRouter } from 'next/navigation';

export default function TalentApplications() {
  const router = useRouter();
  const {
    session: { createCheckSession },
  } = useGlobalProvider();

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
    <Container maxWidth='md' sx={{ pb: 4 }}>
      <Header
        logoHref='/talent/home'
        onBack={() => router.replace('/talent/home')}
        actions={<HomeMenu />}
      />
      <ActiveApplications viewMore={false} title='Applications' />
    </Container>
  );
}
