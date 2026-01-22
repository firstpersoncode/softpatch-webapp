'use client';

import {
  Box,
  Stack,
  Typography,
  Paper,
  LinearProgress,
  Button,
  Skeleton,
  CircularProgress,
} from '@mui/material';
import { CheckCircleOutline } from '@mui/icons-material';
import { useTalentProvider } from '@/app/providers/talent/TalentProvider';
import { useMemo } from 'react';
import Link from 'next/link';

export default function ProfileCompleteness() {
  const {
    entity: { query: entityQuery, data: entity },
  } = useTalentProvider();
  const experiences = useMemo(() => entity?.experiences || [], [entity]);
  const projects = useMemo(() => entity?.projects || [], [entity]);
  const skills = useMemo(() => entity?.skills || [], [entity]);
  const resumes = useMemo(() => entity?.resumes || [], [entity]);
  const profile = useMemo(() => entity?.profile || null, [entity]);

  const completeness = useMemo(() => {
    if (entityQuery.status === 'pending') return 0;

    let score = 0;
    if (profile) {
      if (profile.name) score += 10;
      if (profile.title) score += 5;
      if (profile.country) score += 10;
      if (profile.nationality) score += 10;
      if (profile.dob) score += 10;
      if (profile.about) score += 5;
    }
    if (experiences.length > 0) score += 20;
    if (projects.length > 0) score += 10;
    if (skills.length > 0) score += 10;
    if (resumes.length > 0) score += 10;

    return Math.min(score, 100);
  }, [entityQuery.status, profile, experiences, projects, skills, resumes]);

  const recommendation = useMemo(() => {
    if (entityQuery.status === 'pending') return { message: '', action: null };

    if (!profile?.name)
      return {
        message: 'Add your name to make your profile more personal.',
        action: '/talent/profile?field=name',
        actionLabel: 'Add Name',
      };
    if (!profile?.dob)
      return {
        message:
          'Providing your date of birth can help employers understand your background.',
        action: '/talent/profile?field=dob',
        actionLabel: 'Add Date of Birth',
      };
    if (!profile?.title)
      return {
        message: 'Include your job title to attract relevant employers.',
        action: '/talent/profile?field=title',
        actionLabel: 'Add Job Title',
      };
    if (!profile?.country)
      return {
        message: 'Specify your country to connect with local opportunities.',
        action: '/talent/profile?field=country',
        actionLabel: 'Add Country',
      };
    if (!profile?.nationality)
      return {
        message: 'Add your nationality to enhance your profile credibility.',
        action: '/talent/profile?field=nationality',
        actionLabel: 'Add Nationality',
      };

    if (!profile?.about)
      return {
        message:
          'Write a brief about yourself to showcase your personality and skills.',
        action: '/talent/profile?field=about',
        actionLabel: 'Add About',
      };
    if (resumes.length === 0)
      return {
        message:
          'Upload a resume to provide employers with a detailed overview of your qualifications.',
        action: '/talent/profile?field=resume',
        actionLabel: 'Upload Resume',
      };
    if (experiences.length === 0)
      return {
        message:
          'Add work experiences to demonstrate your professional background.',
        action: '/talent/profile/experiences',
        actionLabel: 'Add Work Experience',
      };
    if (projects.length === 0)
      return {
        message: 'Showcase your projects to highlight your practical skills.',
        action: '/talent/profile/projects',
        actionLabel: 'Add Projects',
      };
    if (skills.length === 0)
      return {
        message: 'List your skills to attract potential employers.',
        action: '/talent/profile/skills',
        actionLabel: 'Add Skills',
      };

    return { message: '', action: null };
  }, [profile, entityQuery.status, experiences, projects, skills, resumes]);

  return (
    <Paper
      elevation={1}
      sx={{
        mb: 4,
        p: 2,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: 'bacgkground.paper',
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: 'primary.200',
          boxShadow: '0 2px 12px rgba(25, 118, 210, 0.08)',
        },
        // maxWidth: 600,
        // mx: 'auto',
      }}
    >
      <Stack direction='row' alignItems='center' sx={{ mb: 1.5, gap: 3 }}>
        <Stack direction='row' alignItems='center'>
          {entityQuery.status === 'pending' ? (
            <CircularProgress sx={{ p: 1 }} size={35} />
          ) : (
            <Box
              sx={{
                p: 1,
                borderRadius: 1.5,
                bgcolor: 'primary.50',
                color: 'primary.main',
                display: 'flex',
              }}
            >
              <CheckCircleOutline fontSize='medium' />
            </Box>
          )}
          <Typography
            variant='body2'
            sx={{
              color: 'grey.600',
              fontSize: '0.85rem',
              display: { xs: 'none', sm: 'block' },
            }}
          >
            Profile Completeness
          </Typography>
        </Stack>

        <Box>
          {entityQuery.status === 'pending' ? (
            <Skeleton width={100} height={50} />
          ) : (
            <Typography
              variant='h3'
              fontWeight='600'
              sx={{
                color:
                  completeness < 40
                    ? 'error.main'
                    : completeness < 70
                    ? 'warning.main'
                    : 'success.main',
                fontSize: '1.5rem',
                lineHeight: 1,
              }}
            >
              {completeness}%
            </Typography>
          )}
        </Box>

        <Box sx={{ flexGrow: 1 }}>
          <LinearProgress
            variant={
              entityQuery.status === 'pending' ? 'indeterminate' : 'determinate'
            }
            value={entityQuery.status === 'pending' ? undefined : completeness}
            sx={{
              height: 6,
              borderRadius: 3,
              bgcolor: 'grey.100',
              '& .MuiLinearProgress-bar': {
                borderRadius: 3,
              },
            }}
            color={
              entityQuery.status === 'pending'
                ? 'success'
                : completeness < 40
                ? 'error'
                : completeness < 70
                ? 'warning'
                : 'success'
            }
          />
        </Box>
      </Stack>

      {entityQuery.status !== 'pending' ? (
        recommendation.message ? (
          <Box
            sx={{
              mt: 2,
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'stretch', sm: 'center' },
              justifyContent: 'center',
              gap: 2,
            }}
          >
            <Typography
              variant='body2'
              sx={{
                color: 'grey.700',
                fontSize: '0.875rem',
                textAlign: 'center',
              }}
            >
              {recommendation.message}
            </Typography>
            {recommendation.action && (
              <Button
                variant='contained'
                size='small'
                LinkComponent={Link}
                href={recommendation.action}
                sx={{ textTransform: 'none' }}
              >
                {recommendation.actionLabel || 'Take Action'}
              </Button>
            )}
          </Box>
        ) : (
          <Box
            sx={{
              mt: 2,
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'stretch', sm: 'center' },
              justifyContent: 'center',
              gap: 2,
            }}
          >
            <Typography
              variant='body2'
              sx={{
                color: 'grey.600',
                textAlign: 'center',
                fontSize: '0.875rem',
              }}
            >
              Great job! Your profile is very professional.
            </Typography>
            <Button
              variant='contained'
              size='small'
              LinkComponent={Link}
              href='/talent/profile'
              sx={{ textTransform: 'none' }}
            >
              View Profile
            </Button>
          </Box>
        )
      ) : (
        <Skeleton width='100%' height={40} />
      )}
    </Paper>
  );
}
