'use client';

import { Box, Typography, Skeleton } from '@mui/material';
import { useMemo } from 'react';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';

export default function ProfileHeader() {
  const {
    entity: { query: entityQuery, data: entity },
  } = useRecruiterProvider();
  const profile = useMemo(() => entity?.profile || null, [entity]);

  return (
    <Box sx={{ my: 3 }}>
      {!entity || entityQuery.status === 'pending' ? (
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
          Hi, {profile?.name || 'There'}!
        </Typography>
      )}

      <Typography
        variant='h6'
        sx={{
          color: 'grey.600',
          fontWeight: '400',
          fontSize: '.85rem',
        }}
      >
        Welcome back
      </Typography>
      <Typography
        variant='body2'
        color='text.secondary'
        sx={{ mt: 1, fontSize: '.9rem' }}
      >
        Manage your job openings, candidates, and interviews all in one place.
      </Typography>
    </Box>
  );
}
