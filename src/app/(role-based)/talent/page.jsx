'use client';

import { useGlobalProvider } from '@/providers/GlobalProvider';
import { useEffect } from 'react';
import { Container } from '@mui/material';
import ProfileHeader from '@/components/talent/home/ProfileHeader';
import HomeMenu from '@/components/talent/home/HomeMenu';
// import SkillTestsRecommendation from '@/components/talent/home/SkillTestsRecommendation';
import ProfileCompleteness from '@/components/talent/home/ProfileCompleteness';
import Header from '@/components/Header';
import ActiveApplications from '@/components/talent/home/ActiveApplications';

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
