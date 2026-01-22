'use client';

import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import { useEffect } from 'react';
import { Container } from '@mui/material';
import ProfileHeader from './components/ProfileHeader';
import HomeMenu from './components/HomeMenu';
import ProfileCompleteness from './components/ProfileCompleteness';
import Header from '@/app/components/Header';
import ActiveApplications from './components/ActiveApplications';

export default function TalentHome() {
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
      <Header logoHref='/openings' actions={<HomeMenu />} />
      <ProfileHeader />
      <ProfileCompleteness />
      <ActiveApplications maxLength={3} />
      {/* <SkillTestsRecommendation /> */}
    </Container>
  );
}
