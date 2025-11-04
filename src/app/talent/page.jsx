'use client';

import { useSession } from '@/providers/SessionProvider';
import { useEffect } from 'react';
import { Container, Grid } from '@mui/material';
import ProfileHeader from '@/components/talent/home/ProfileHeader';
import SideBar from '@/components/talent/home/Sidebar';
import SkillTestsRecommendation from '@/components/talent/home/SkillTestsRecommendation';
import ProfileCompleteness from '@/components/talent/home/ProfileCompleteness';
import Header from '@/components/talent/Header';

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
    <Grid container>
      <Grid size={{ xs: 12, sm: 3 }}>
        <SideBar />
      </Grid>
      <Grid
        size={{ xs: 12, sm: 9 }}
        sx={{ maxHeight: '100vh', overflowY: 'auto' }}
      >
        <Container maxWidth='md'>
          <Header logoMarginLeft={{ xs: '30px', sm: 0 }} />
          <ProfileHeader />
          <ProfileCompleteness />
          <SkillTestsRecommendation />
        </Container>
      </Grid>
    </Grid>
  );
}
