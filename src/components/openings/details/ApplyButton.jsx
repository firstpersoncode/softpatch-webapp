'use client';

import { useGlobalProvider } from '@/providers/GlobalProvider';
import { useGetEntity } from '@/services/talent/common';
import { Send } from '@mui/icons-material';
import { Box, Button, CircularProgress } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import ApplicationDialog from './ApplicationDialog';
import { useSnackbar } from 'notistack';

export default function ApplyButton({ job }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { enqueueSnackbar } = useSnackbar();
  const {
    session: { user, userQuery, createCheckSession },
  } = useGlobalProvider();

  const { data: talent, ...query } = useGetEntity({
    enabled: userQuery.status !== 'pending' && !!user,
  });

  const isApplied = useMemo(() => {
    if (!talent || !job) return false;

    return job.pipelines.some((p) =>
      p.candidates.some((c) => c.talent.id === talent.id)
    );
  }, [talent, job]);

  const onSubmit = async (form) => {
    setSubmitting(true);
    console.log('Application submitted:', form);
    enqueueSnackbar('Application submitted successfully', {
      variant: 'success',
    });
    setDialogOpen(false);
    setSubmitting(false);
  };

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

  return (
    <>
      <Box
        sx={{
          position: { xs: 'fixed', sm: 'static' },
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: 'background.paper',
          p: { xs: 2, sm: 0 },
          boxShadow: { xs: '0 -2px 8px rgba(0,0,0,0.1)', sm: 'none' },
        }}
      >
        <Button
          fullWidth
          disabled={userQuery.status === 'pending'}
          variant='contained'
          color='primary'
          onClick={() => {
            setDialogOpen(true);
          }}
          sx={{
            // display: { xs: 'none', md: 'inline-flex' },
            textTransform: 'none',
          }}
          startIcon={
            userQuery.status === 'pending' ? (
              <CircularProgress size={20} />
            ) : undefined
          }
          endIcon={<Send />}
        >
          {isApplied ? 'Applied' : 'Apply Now'}
        </Button>
      </Box>

      <ApplicationDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={onSubmit}
        job={job}
        user={user}
        talent={talent}
        isApplied={isApplied}
        isSubmitting={submitting}
      />
    </>
  );
}
