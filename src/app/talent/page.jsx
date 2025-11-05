'use client';

import { useSession } from '@/providers/SessionProvider';
import { useEffect } from 'react';
import { Box, Container, Grid } from '@mui/material';
import ProfileHeader from '@/components/talent/home/ProfileHeader';
import HomeMenu from '@/components/talent/home/HomeMenu';
import SkillTestsRecommendation from '@/components/talent/home/SkillTestsRecommendation';
import ProfileCompleteness from '@/components/talent/home/ProfileCompleteness';
import Header from '@/components/talent/Header';
import ActiveApplications from '@/components/talent/home/ActiveApplications';

export default function Home() {
  const { createCheckSession } = useSession();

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
    <Box sx={{ maxHeight: '100vh', overflowY: 'auto', pb: 4 }}>
      <Container maxWidth='md'>
        <Header logoHref='/openings' actions={<HomeMenu />} />
        <ProfileHeader />
        <ProfileCompleteness />
        <ActiveApplications />
        <SkillTestsRecommendation />
      </Container>
    </Box>
  );
}
