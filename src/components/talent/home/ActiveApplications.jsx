'use client';

import { useTalentProvider } from '@/providers/talent/TalentProvider';
import {
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Box,
  Skeleton,
  Stack,
  Button,
} from '@mui/material';
import Link from 'next/link';
import { useMemo } from 'react';

const getStatus = (status) => {
  switch (status) {
    case 'pending':
      return { label: 'Pending', color: 'warning' };
    case 'review':
      return { label: 'Under Review', color: 'info' };
    case 'screening':
      return { label: 'Screening', color: 'info' };
    case 'interview':
      return { label: 'Interview', color: 'primary' };
    case 'offered':
      return { label: 'Offered', color: 'success' };
    case 'rejected':
      return { label: 'Rejected', color: 'error' };
    default:
      return { label: 'Unknown', color: 'default' };
  }
};

const ActiveApplications = () => {
  const {
    entity: { data: entity },
  } = useTalentProvider();

  const applications = [
    {
      title: 'Frontend Developer',
      company: { name: 'Tech Solutions Inc.' },
      status: 'interview',
    },
    {
      title: 'UI/UX Designer',
      company: { name: 'Creative Minds LLC' },
      status: 'review',
    },
  ];

  return (
    <Stack
      alignItems='center'
      justifyContent='center'
      spacing={4}
      sx={{ my: 15 }}
    >
      {!entity ? (
        <Skeleton variant='text' width={210} height={40} />
      ) : (
        <>
          <Typography
            sx={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}
            variant='h4'
            gutterBottom
          >
            Your Active Applications
          </Typography>
          <Typography
            variant='body1'
            color='text.secondary'
            sx={{ maxWidth: 600, textAlign: 'center', fontSize: '.85rem' }}
          >
            {applications.length > 0
              ? 'Here are your current active applications.'
              : 'You have no active applications at the moment.'}
          </Typography>
        </>
      )}
      <Box sx={{ width: '100%' }}>
        {applications.length > 0 ? (
          <Stack spacing={2}>
            {applications.map((application, index) => (
              <Card key={index} variant='outlined'>
                <CardContent>
                  <Grid container spacing={2} alignItems='center'>
                    <Grid size={{ xs: 8 }}>
                      <Typography variant='h6' fontWeight='600'>
                        {application.title}
                      </Typography>
                      <Typography variant='body2' color='text.secondary'>
                        {application.company.name}
                      </Typography>
                    </Grid>
                    <Grid size={{ xs: 4 }} sx={{ textAlign: 'right' }}>
                      <Chip
                        label={getStatus(application.status).label}
                        color={getStatus(application.status).color}
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            ))}

            <Box sx={{ textAlign: 'center', mt: 4 }}>
              <Button
                variant='contained'
                color='primary'
                href='/talent/applications'
                LinkComponent={Link}
                sx={{ textTransform: 'none' }}
              >
                View All Applications
              </Button>
            </Box>
          </Stack>
        ) : (
          <Box sx={{ textAlign: 'center' }}>
            <Button
              variant='contained'
              color='primary'
              href='/openings'
              LinkComponent={Link}
              sx={{ textTransform: 'none' }}
            >
              Browse Jobs
            </Button>
          </Box>
        )}
      </Box>
    </Stack>
  );
};

export default ActiveApplications;
