'use client';

import Header from '@/components/Header';
import AssessmentTable from '@/components/recruiter/assessment/AssessmentTable';
import { useGlobalProvider } from '@/providers/GlobalProvider';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';
import { Button, Container, Stack, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect } from 'react';

export default function AssessmentsPage() {
  const {
    session: { createCheckSession },
  } = useGlobalProvider();

  const {
    assessment: { setIsReady },
  } = useRecruiterProvider();

  const router = useRouter();

  const handleBack = useCallback(() => {
    router.replace('/recruiter/home');
  }, [router]);

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'recruiter',
      header: {
        title: 'Welcome Back!',
        content: 'Please sign in to continue viewing assessments.',
      },
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  useEffect(() => {
    setIsReady(true);

    return () => {
      setIsReady(false);
    };
  }, [setIsReady]);

  return (
    <>
      <Container maxWidth='md' sx={{ pb: 4 }}>
        <Header logoHref='/recruiter/home' onBack={handleBack} />
        <Typography
          variant='h4'
          component='h1'
          sx={{
            fontWeight: 700,
            mt: 4,
            mb: 1,
          }}
        >
          Assessments
        </Typography>
        <Typography sx={{ mb: 6 }} variant='body2' color='text.secondary'>
          Browse and manage all your skill assessments
        </Typography>
        <AssessmentTable />
        <Stack
          direction='row'
          justifyContent='flex-end'
          spacing={2}
          sx={{ mt: 2 }}
        >
          <Button onClick={handleBack} variant='outlined' sx={{ px: 3, py: 1 }}>
            Back
          </Button>
        </Stack>
      </Container>
    </>
  );
}
