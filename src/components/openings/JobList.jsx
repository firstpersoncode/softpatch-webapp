'use client';

import { Box, CircularProgress, Grid, Typography } from '@mui/material';
import JobCard from './JobCard';
import { useGlobalProvider } from '@/providers/GlobalProvider';
import { useCallback, useEffect, useMemo } from 'react';

export default function JobList({ openings: _openings }) {
  const {
    session: { createCheckSession },
    opening: {
      setIsReady,
      filters,
      setFilters,
      jobs: {
        data: openings = _openings || [],
        isFetching,
        status: openingsStatus,
      },
      jobsCount: { data: countOpenings = 0 },
    },
  } = useGlobalProvider();

  const isLastPage = useMemo(
    () => openings.length >= countOpenings,
    [openings, countOpenings]
  );

  const handleNext = useCallback(() => {
    if (!isLastPage) {
      setFilters({ page: filters.page + 1 });
    }
  }, [isLastPage, filters, setFilters]);

  useEffect(() => {
    setIsReady(true);
  }, [setIsReady]);

  useEffect(() => {
    const checkSession = createCheckSession({
      isPublic: true,
      closable: true,
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  useEffect(() => {
    const nextPage = document.getElementById('load-more-trigger');
    if (!nextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isFetching) {
          handleNext();
        }
      },
      { threshold: 1 }
    );

    observer.observe(nextPage);

    return () => {
      observer.disconnect();
    };
  }, [isFetching, handleNext]);

  return (
    <>
      {openings.length > 0 ? (
        <Grid container spacing={2}>
          {openings.map((job) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={job.id}>
              <JobCard job={job} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            py: 6,
          }}
        >
          <Typography variant='body2' color='text.secondary'>
            No jobs found.
          </Typography>
        </Box>
      )}

      <Box id='load-more-trigger' sx={{ py: 4, textAlign: 'center' }}>
        {openingsStatus === 'pending' && (
          <>
            <CircularProgress />
            <Typography variant='body2' color='text.secondary' sx={{ mt: 1 }}>
              Loading more jobs...
            </Typography>
          </>
        )}
      </Box>
    </>
  );
}
