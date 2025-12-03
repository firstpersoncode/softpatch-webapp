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
  CardActionArea,
  TablePagination,
} from '@mui/material';
import Link from 'next/link';
import { useMemo } from 'react';

const getStatus = (status) => {
  switch (status) {
    case 'pending':
      return { label: 'Pending', color: 'warning' };
    case 'confirmed':
      return { label: 'Application accepted', color: 'info' };
    case 'reviewed':
      return { label: 'Under Review', color: 'info' };
    case 'interview':
      return { label: 'Interview', color: 'primary' };
    case 'assessment':
      return { label: 'Assessment', color: 'primary' };
    case 'shortlisted':
      return { label: 'Shortlisted', color: 'success' };
    case 'offered':
      return { label: 'Offered', color: 'success' };
    case 'dismissed':
      return { label: 'Rejected', color: 'error' };
    default:
      return { label: 'Under Review', color: 'info' };
  }
};

const ActiveApplications = ({
  maxLength = 0,
  viewMore = true,
  title = 'Your Active Applications',
}) => {
  const {
    entity: { data: entity },
    opening: {
      data: _openings = [],
      query: openingQuery,
      count: { data: openingsCount, query: openingsCountQuery },
      filters,
      setFilters,
    },
  } = useTalentProvider();

  const openings = useMemo(() => {
    let res = _openings;
    if (maxLength > 0) res = res.slice(0, maxLength);
    return res.map((opening) => ({
      ...opening,
      title: opening.pipeline.opening.title,
      company: opening.pipeline.opening.company,
      status: opening.notes[0]?.data?.status ?? 'pending',
    }));
  }, [maxLength, _openings]);

  const handleChangePage = (event, newPage) => {
    setFilters({ page: newPage + 1 });
  };

  const handleChangeRowsPerPage = (event) => {
    setFilters({ page: 1, limit: parseInt(event.target.value, 10) });
  };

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
        <Box sx={{ textAlign: 'center' }}>
          <Typography
            sx={{
              textAlign: 'center',
              fontSize: '1.5rem',
              fontWeight: 'bold',
              mb: 2,
            }}
          >
            {title}
          </Typography>
          <Typography
            variant='body1'
            color='text.secondary'
            sx={{ maxWidth: 600, textAlign: 'center', fontSize: '.85rem' }}
          >
            {openings.length > 0
              ? 'Here are your current active applications.'
              : 'You have no active applications at the moment.'}
          </Typography>
        </Box>
      )}
      <Box sx={{ width: '100%' }}>
        {openingQuery.status === 'pending' ? (
          <Stack spacing={2}>
            {[1, 2].map((skeleton) => (
              <Skeleton
                key={skeleton}
                variant='rectangular'
                height={80}
                sx={{ borderRadius: 2 }}
              />
            ))}
          </Stack>
        ) : openings.length > 0 ? (
          <Stack spacing={2}>
            {openings.map((opening, index) => (
              <Card key={index} variant='outlined'>
                <CardActionArea
                  // LinkComponent={Link}
                  // href={`/talent/applications/${opening.id}`}
                >
                  <CardContent>
                    <Grid container spacing={2} alignItems='center'>
                      <Grid size={{ xs: 8 }}>
                        <Typography variant='h6' fontWeight='600'>
                          {opening.title}
                        </Typography>
                        <Typography variant='body2' color='text.secondary'>
                          {opening.company.profile.name}
                        </Typography>
                      </Grid>
                      <Grid size={{ xs: 4 }} sx={{ textAlign: 'right' }}>
                        <Chip
                          label={getStatus(opening.status).label}
                          color={getStatus(opening.status).color}
                        />
                      </Grid>
                    </Grid>
                  </CardContent>
                </CardActionArea>
              </Card>
            ))}

            {viewMore ? (
              _openings.length > maxLength && (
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
              )
            ) : (
              <>
                {!openingsCount || openingsCountQuery.status === 'pending' ? (
                  <Box
                    sx={{ mt: 1, display: 'flex', justifyContent: 'flex-end' }}
                  >
                    <Skeleton width={250} height={50} />
                  </Box>
                ) : (
                  <TablePagination
                    component='div'
                    count={openingsCount}
                    page={filters.page - 1}
                    onPageChange={handleChangePage}
                    rowsPerPage={filters.limit}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                  />
                )}
              </>
            )}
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
