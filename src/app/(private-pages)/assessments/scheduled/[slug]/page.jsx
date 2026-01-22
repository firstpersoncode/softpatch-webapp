'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Container,
  Grid,
  Typography,
  Button,
  Stack,
  CircularProgress,
  Box,
  Chip,
  Skeleton,
  Alert,
} from '@mui/material';
import {
  AccessTime,
  Business,
  Code,
  Info,
  Language,
  Person,
  Work,
  CheckCircle,
  GitHub,
  Assignment,
} from '@mui/icons-material';
import Header from '@/app/components/Header';
import { useRouter } from 'next/navigation';
import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import RenderRichText from '@/app/components/RenderRichText';
import Section from '@/app/components/Section';
import InfoItem from '@/app/components/InfoItem';
import { format } from 'date-fns';
import Link from 'next/link';
import { signInGithub } from '@/app/api/session';

export default function AssessmentPage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(null);
  const countdownRef = useRef(null);

  const {
    assessment: {
      scheduled: {
        data: scheduledAssessment,
        query: scheduledAssessmentQuery,
        setFilters,
      },
      setIsReady,
    },
    session: { user, createCheckSession },
  } = useGlobalProvider();

  const existingFile = useMemo(() => {
    return scheduledAssessment?.files?.[0] || null;
  }, [scheduledAssessment?.files]);

  const fileLink = useMemo(() => {
    if (!existingFile) return '#';
    return existingFile.location;
  }, [existingFile]);

  const prerequisites = useMemo(() => {
    if (!scheduledAssessment || !scheduledAssessment.prerequisites) return null;
    return scheduledAssessment.prerequisites
      .replace(
        '{{candidate_email}}',
        `<span style="border: 1px dashed black; padding: 4px;">${scheduledAssessment.candidate?.talent?.user?.email}</span>`
      )
      .replace(
        '{{repository_https}}',
        `<pre><code style="padding: 8px; font-size: 0.75rem;">git clone ${
          scheduledAssessment.repository
            ? scheduledAssessment.repository.clone_url
            : 'Loading clone url ...'
        }</code></pre>`
      )
      .replace(
        '{{repository_ssh}}',
        `<pre><code style="padding: 8px; font-size: 0.75rem;">git clone ${
          scheduledAssessment.repository
            ? scheduledAssessment.repository.git_url
            : 'Loading ssh url ...'
        }</code></pre>`
      );
  }, [scheduledAssessment]);

  useEffect(() => {
    const checkSession = createCheckSession({
      // role: 'recruiter',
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

  useEffect(() => {
    setIsReady(true);

    return () => {
      setIsReady(false);
    };
  }, [setIsReady]);

  // Set the selected assessment ID when component mounts
  useEffect(() => {
    const qs = new URLSearchParams(window.location.search);
    const scheduleId = qs.get('schedule');
    const candidateId = qs.get('candidate');

    if (!scheduleId || !candidateId) {
      router.replace(user?.entity_role ? `/${user.entity_role}/home` : '/');
      return;
    }

    setFilters({
      scheduleId,
      candidateId,
    });
  }, [setFilters, router, user]);

  useEffect(() => {
    if (
      scheduledAssessment &&
      scheduledAssessment.schedule &&
      scheduledAssessment.schedule.end_date
    ) {
      const endTime = new Date(scheduledAssessment.schedule.end_date).getTime();

      countdownRef.current = setInterval(() => {
        const now = new Date().getTime();
        const distance = endTime - now;

        if (distance < 0) {
          setCountdown(
            format(new Date(scheduledAssessment.schedule.end_date), 'p')
          );
          clearInterval(countdownRef.current);
          return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setCountdown(
          `${days > 0 ? `${days}d ` : ''}${hours
            .toString()
            .padStart(2, '0')}h ${minutes
            .toString()
            .padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`
        );
      }, 1000);
    }

    return () => {
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, [scheduledAssessment]);

  if (!!user && !user.github_username) {
    return (
      <Container maxWidth='md' sx={{ pb: 4 }}>
        <Header logoHref={`/${user.entity_role}/home`} />
        <Box sx={{ textAlign: 'center', my: 10 }}>
          <Typography variant='h6' sx={{ mb: 2 }}>
            GitHub Authorization Required
          </Typography>
          <Typography sx={{ mb: 3 }}>
            Please authorize your GitHub account first before working on the
            assessment.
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
            onClick={() => signInGithub('talent')}
            startIcon={<GitHub />}
          >
            Authorize GitHub
          </Button>
        </Box>
      </Container>
    );
  }

  if (!!user && !!scheduledAssessment && !scheduledAssessment.agency?.github_org_slug) {
    return (
      <Container maxWidth='md' sx={{ pb: 4 }}>
        <Header logoHref={`/${user.entity_role}/home`} />
        <Box sx={{ textAlign: 'center', my: 10 }}>
          <Typography variant='h6' sx={{ mb: 2 }}>
            GitHub Organization Required
          </Typography>
          <Alert severity='warning' sx={{ mb: 3 }}>
            {user.entity_role === 'recruiter'
              ? 'Configure the Github Organization or ask your administrator to configure it for your agency in order to access assessment repositories.'
              : 'The agency you are applying to has not configured a GitHub organization. Please contact the recruiter for assistance.'}
          </Alert>
        </Box>
      </Container>
    );
  }

  // Show error state if failed to load assessment details
  if (scheduledAssessmentQuery.error) {
    return (
      <Container maxWidth='md' sx={{ pb: 4 }}>
        <Header logoHref={user ? `/${user.entity_role}/home` : '/'} />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '400px',
          }}
        >
          <Typography color='error'>
            Failed to load assessment details. Please try again.
          </Typography>
        </Box>
      </Container>
    );
  }

  // Show loading state while fetching assessment details
  if (scheduledAssessmentQuery.status === 'pending' || !scheduledAssessment) {
    return (
      <Container maxWidth='md' sx={{ pb: 4 }}>
        <Header logoHref={user ? `/${user.entity_role}/home` : '/'} />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '400px',
          }}
        >
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth='lg' sx={{ pb: 4 }}>
      <Header logoHref={`/${user?.entity_role}/home`} />
      <Stack direction='row' alignItems='center' spacing={2} sx={{ mb: 3 }}>
        <Typography
          variant='h5'
          fontWeight='600'
          sx={{ fontSize: '1.25rem', textAlign: 'left', my: 3 }}
        >
          {scheduledAssessment.title}
        </Typography>
        <Chip label={scheduledAssessment.level} color='secondary' />
      </Stack>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 7.5 }}>
          {prerequisites && (
            <Section
              title='Prerequisites'
              icon={<CheckCircle fontSize='small' />}
            >
              <RenderRichText content={prerequisites} />
            </Section>
          )}

          <Section title='Assessment' icon={<Assignment fontSize='small' />}>
            <RenderRichText content={scheduledAssessment.description} />
          </Section>
        </Grid>

        <Grid size={{ xs: 12, sm: 4.5 }}>
          <Section title='Deadline' icon={<AccessTime color='info' />}>
            <InfoItem
              label='Date'
              value={format(
                new Date(scheduledAssessment.schedule.start_date),
                'dd MMMM yyyy'
              )}
              icon={<></>}
            />

            <InfoItem
              label='Ends at'
              value={countdown ? countdown : <Skeleton width={80} />}
              icon={<></>}
            />

            <InfoItem
              label='Time Zone'
              value={scheduledAssessment.candidate?.pipeline?.opening?.timezone}
              icon={<></>}
            />
          </Section>
          <Section title='Info' icon={<Info color='info' />}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <InfoItem
                label='Repository Link'
                value={
                  scheduledAssessment.repository ? (
                    <Link
                      href={scheduledAssessment.repository.html_url}
                      target='_blank'
                      rel='noopener noreferrer'
                    >
                      <Typography
                        component='span'
                        sx={{
                          textDecoration: 'underline',
                          color: 'primary.main',
                          fontSize: '0.9rem',
                        }}
                      >
                        {scheduledAssessment.repository.html_url}
                      </Typography>
                    </Link>
                  ) : (
                    <Skeleton width={150} />
                  )
                }
                icon={<GitHub fontSize='small' />}
              />

              <InfoItem
                label='Candidate'
                value={
                  <>
                    <Typography
                      component='span'
                      variant='body2'
                      sx={{ display: 'block' }}
                    >
                      {scheduledAssessment.candidate?.talent?.profile?.name}
                    </Typography>
                    <Typography
                      component='span'
                      variant='caption'
                      sx={{ display: 'block', color: 'text.secondary' }}
                    >
                      {scheduledAssessment.candidate?.talent?.user?.email}
                    </Typography>
                  </>
                }
                icon={<Person fontSize='small' />}
              />

              <InfoItem
                label='Recruiter'
                value={
                  <>
                    <Typography
                      component='span'
                      variant='body2'
                      sx={{ display: 'block' }}
                    >
                      {
                        scheduledAssessment.schedule?.owner?.recruiter?.profile
                          ?.name
                      }
                    </Typography>
                    <Typography
                      component='span'
                      variant='caption'
                      sx={{ display: 'block', color: 'text.secondary' }}
                    >
                      {scheduledAssessment.schedule?.owner?.email}
                    </Typography>
                  </>
                }
                icon={<Person fontSize='small' />}
              />

              <InfoItem
                label='Opening'
                value={scheduledAssessment.candidate?.pipeline?.opening?.title}
                icon={<Work fontSize='small' />}
              />

              <InfoItem
                label='Company'
                value={
                  scheduledAssessment.candidate?.pipeline?.opening?.company
                    ?.profile?.name
                }
                icon={<Business fontSize='small' />}
              />

              {existingFile && (
                <InfoItem
                  label='Assessment File'
                  value={
                    <Button
                      variant='outlined'
                      component='a'
                      href={fileLink}
                      target='_blank'
                      rel='noopener noreferrer'
                    >
                      View File
                    </Button>
                  }
                  icon={<Language fontSize='small' />}
                />
              )}
            </Box>
          </Section>

          {scheduledAssessment.frameworks.length > 0 && (
            <Section title='Stacks' icon={<Code fontSize='small' />}>
              <Stack direction='row' spacing={1} flexWrap='wrap' useFlexGap>
                {scheduledAssessment.frameworks.map((framework, index) => (
                  <Chip
                    key={index}
                    label={framework.name || framework}
                    size='small'
                    sx={{
                      height: '24px',
                      fontSize: '0.7rem',
                      fontWeight: '500',
                      bgcolor: 'primary.50',
                      color: 'primary.700',
                      border: '1px solid',
                      borderColor: 'primary.200',
                      '& .MuiChip-label': { px: 1 },
                    }}
                  />
                ))}
              </Stack>
            </Section>
          )}
        </Grid>
      </Grid>
    </Container>
  );
}
