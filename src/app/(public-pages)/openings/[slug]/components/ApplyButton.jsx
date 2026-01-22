'use client';

import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import { useGetEntity } from '@/app/api/talent/common';
import { Send } from '@mui/icons-material';
import { Box, Button, CircularProgress } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import ApplicationDialog from './ApplicationDialog';
import { useSnackbar } from 'notistack';
import { useApplyToOpening, useGetOpeningBySlug } from '@/app/api/opening';
import { useRouter } from 'next/navigation';
import {
  trackJobApplication,
  trackJobApplicationFailure,
} from '@/app/utils/analytics';

export default function ApplyButton({ job }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const { enqueueSnackbar } = useSnackbar();
  const {
    session: { user, userQuery, createCheckSession },
  } = useGlobalProvider();

  const { data: opening = job, status } = useGetOpeningBySlug({
    slug: job.slug,
    enabled: !!job,
  });

  const applyToOpening = useApplyToOpening();

  const { data: talent } = useGetEntity({
    enabled: !!user,
  });

  const isApplied = useMemo(() => {
    if (!talent || !opening) return false;

    return opening.pipelines.some((p) =>
      p.candidates.some(
        (c) => c.talent.id === talent.id && c.status !== 'rejected'
      )
    );
  }, [talent, opening]);

  const onSubmit = async (form) => {
    setSubmitting(true);
    try {
      const currentPipeline = opening.pipelines.find((p) => !p.finished_at);
      await applyToOpening.mutateAsync({
        pipeline_id: currentPipeline.id,
        slug: opening.slug,
        ...form,
      });
      
      // Track successful job application
      trackJobApplication(
        opening.id || opening.slug,
        opening.title,
        talent?.id
      );
      
      enqueueSnackbar('Application submitted successfully', {
        variant: 'success',
      });
      setDialogOpen(false);
      setTimeout(() => {
        router.refresh();
      }, 1000);
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.data?.message || err.message || err;
      
      // Track failed job application
      const errorType = err.response?.status === 400 ? 'validation_error' : 
                       err.response?.status === 409 ? 'duplicate_application' : 'server_error';
      trackJobApplicationFailure(
        opening.id || opening.slug,
        opening.title,
        errorType,
        errorMessage,
        talent?.id
      );
      
      console.error(errorMessage);
      enqueueSnackbar(errorMessage, { variant: 'error' });
      setSubmitting(false);
    }
  };

  useEffect(() => {
    const checkSession = createCheckSession({
      isPublic: true,
      closable: true,
      role: 'talent',
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  useEffect(() => {
    if (applyToOpening.error) {
      const serviceError = applyToOpening.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (submitting) setSubmitting(false);
    }
  }, [applyToOpening.error, submitting, enqueueSnackbar]);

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
          disabled={
            userQuery.status === 'pending' ||
            status === 'pending' ||
            (user && !talent) ||
            isApplied
          }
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
            userQuery.status === 'pending' || status === 'pending' ? (
              <CircularProgress size={20} />
            ) : undefined
          }
          endIcon={<Send />}
        >
          {user && !talent
            ? 'Only Talent Can Apply'
            : isApplied
            ? 'Applied'
            : 'Apply Now'}
        </Button>
      </Box>

      <ApplicationDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={onSubmit}
        job={opening}
        user={user}
        talent={talent}
        isApplied={isApplied}
        isSubmitting={submitting}
      />
    </>
  );
}
