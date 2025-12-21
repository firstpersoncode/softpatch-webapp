'use client';

import Header from '@/components/Header';
import AssessmentTable from '@/components/recruiter/assessment/AssessmentTable';
import { useGlobalProvider } from '@/providers/GlobalProvider';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';
import { signInGithub } from '@/services/session';
import { GitHub } from '@mui/icons-material';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect } from 'react';

export default function AssessmentsPage() {
  const {
    session: { user, createCheckSession },
  } = useGlobalProvider();

  const {
    entity: { data: entity },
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

  if (!user?.github_username) {
    return (
      <Container maxWidth='md' sx={{ pb: 4 }}>
        <Header logoHref='/recruiter/home' onBack={handleBack} />
        <Box sx={{ textAlign: 'center', my: 10 }}>
          <Typography variant='h6' sx={{ mb: 2 }}>
            GitHub Authorization Required
          </Typography>
          <Typography sx={{ mb: 3 }}>
            Please authorize your GitHub account first before creating
            assessments.
          </Typography>
          <Button
            variant='contained'
            sx={{
              px: 3,
              py: 1,
              textTransform: 'none',
              bgcolor: '#292d30',
              '&:hover': { bgcolor: '#1f2224' },
            }}
            onClick={() => signInGithub('recruiter')}
            startIcon={<GitHub />}
          >
            Authorize GitHub
          </Button>
        </Box>
      </Container>
    );
  }

  if (!entity?.agency?.github_org_slug) {
    return (
      <Container maxWidth='md' sx={{ pb: 4 }}>
        <Header logoHref='/recruiter/home' onBack={handleBack} />
        <Box sx={{ textAlign: 'center', my: 10 }}>
          <Typography variant='h6' sx={{ mb: 2 }}>
            GitHub Organization Required
          </Typography>
          <Typography sx={{ mb: 3 }}>
            Please configure your agency&apos;s GitHub organization before
            creating assessments.
          </Typography>
          <Typography variant='caption' color='grey.600'>
            If you are not an administrator, please contact your agency&apos;s
            administrator to configure the GitHub organization.
          </Typography>
        </Box>
      </Container>
    );
  }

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
