'use client';

import {
  Box,
  Grid,
  IconButton,
  Stack,
  Typography,
  Divider,
  Paper,
  Skeleton,
} from '@mui/material';
import Link from 'next/link';
import { Edit } from '@mui/icons-material';
import { useTalentCommon } from '@/providers/talent/TalentCommonProvider';
import { useMemo } from 'react';

export default function ProfileHeader() {
  const { entityQuery, entity } = useTalentCommon();
  const experiences = useMemo(() => entity?.experiences || [], [entity]);
  const profile = useMemo(() => entity?.profile || null, [entity]);

  const age = profile?.dob
    ? Math.floor((new Date() - new Date(profile?.dob)) / 31557600000)
    : null;

  const yearsOfExperience = useMemo(() => {
    if (!experiences || experiences.length === 0) return 0;

    const minStartYear = Math.min(
      ...experiences
        .filter((exp) => exp.start_year)
        .map((exp) => Number(exp.start_year))
    );
    const currentYear = Number(new Date().getFullYear());
    return currentYear - minStartYear;
  }, [experiences]);

  return (
    <Paper
      elevation={0}
      sx={{
        mb: 4,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'grey.100',
        overflow: 'hidden',
        backgroundImage:
          'linear-gradient(to right, rgba(240,245,255,0.8), rgba(240,245,255,0.4))',
      }}
    >
      <Stack
        direction='row'
        justifyContent='space-between'
        alignItems='flex-start'
        sx={{
          px: 2,
          py: 3,
        }}
      >
        <Box sx={{ flex: 1 }}>
          {!entity || entityQuery.isFetching ? (
            <Skeleton variant='text' height={50} width='300px' />
          ) : (
            <Typography
              variant='h4'
              fontWeight='600'
              sx={{
                color: 'grey.900',
                letterSpacing: '-0.01em',
                fontSize: '1.75rem',
                mb: 1,
              }}
            >
              {profile?.name || 'Complete Your Profile'}
            </Typography>
          )}

          {profile?.job_title && (
            <Typography
              variant='h6'
              sx={{
                color: 'grey.600',
                fontWeight: '400',
                mb: 3,
                fontSize: '.85rem',
              }}
            >
              {profile.job_title}
            </Typography>
          )}

          {/* Personal Information Section */}
          {(profile?.country ||
            profile?.nationality ||
            age ||
            yearsOfExperience > 0) && (
            <Box>
              <Divider sx={{ mb: 2.5, borderColor: 'grey.300' }} />
              <Grid container spacing={3}>
                {profile?.country && (
                  <Grid item xs={12} sm={6} md={3}>
                    <Typography
                      variant='caption'
                      sx={{
                        color: 'grey.500',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        fontWeight: '500',
                        fontSize: '0.55rem',
                      }}
                      display='block'
                    >
                      Location
                    </Typography>
                    <Typography
                      variant='body1'
                      sx={{
                        fontWeight: '500',
                        color: 'grey.800',
                        mt: 0.5,
                        fontSize: '0.9rem',
                      }}
                    >
                      {profile.country}
                    </Typography>
                  </Grid>
                )}

                {/* {profile?.nationality && (
                  <Grid item xs={12} sm={6} md={3}>
                    <Typography
                      variant='caption'
                      sx={{
                        color: 'grey.500',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        fontWeight: '500',
                        fontSize: '0.55rem',
                      }}
                      display='block'
                    >
                      Nationality
                    </Typography>
                    <Typography
                      variant='body1'
                      sx={{
                        fontWeight: '500',
                        color: 'grey.800',
                        mt: 0.5,
                        fontSize: '0.9rem',
                      }}
                    >
                      {profile.nationality}
                    </Typography>
                  </Grid>
                )} */}

                {age && (
                  <Grid item xs={12} sm={6} md={3}>
                    <Typography
                      variant='caption'
                      sx={{
                        color: 'grey.500',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        fontWeight: '500',
                        fontSize: '0.55rem',
                      }}
                      display='block'
                    >
                      Age
                    </Typography>
                    <Typography
                      variant='body1'
                      sx={{
                        fontWeight: '500',
                        color: 'grey.800',
                        mt: 0.5,
                        fontSize: '0.9rem',
                      }}
                    >
                      {age} {age > 1 ? 'Years' : 'Year'}
                    </Typography>
                  </Grid>
                )}

                {yearsOfExperience > 0 && (
                  <Grid item xs={12} sm={6} md={3}>
                    <Typography
                      variant='caption'
                      sx={{
                        color: 'grey.500',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        fontWeight: '500',
                        fontSize: '0.55rem',
                      }}
                      display='block'
                    >
                      Experience
                    </Typography>
                    <Typography
                      variant='body1'
                      sx={{
                        fontWeight: '500',
                        color: 'grey.800',
                        mt: 0.5,
                        fontSize: '0.9rem',
                      }}
                    >
                      {yearsOfExperience}{' '}
                      {yearsOfExperience > 1 ? 'Years' : 'Year'}
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </Box>
          )}
        </Box>

        {entity && !entityQuery.isFetching && (
          <IconButton
            component={Link}
            href='/talent/profile'
            sx={{
              bgcolor: 'primary.main',
              color: 'white',
              ml: 3,
              width: 44,
              height: 44,
              borderRadius: 1.5,
              transition: 'all 0.2s ease',
              '&:hover': {
                bgcolor: 'primary.dark',
                transform: 'translateY(-1px)',
                boxShadow: '0 3px 8px rgba(25, 118, 210, 0.2)',
              },
            }}
          >
            <Edit fontSize='small' />
          </IconButton>
        )}
      </Stack>
    </Paper>
  );
}
