'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  Typography,
  Button,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { useRouter } from 'next/navigation';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';
import { useFinishOpeningPipeline } from '@/services/recruiter/opening-pipeline';
import Dialog from '@/components/Dialog';
import { useSnackbar } from 'notistack';

export default function FinishPipelineDialog({ open, onClose }) {
  const { enqueueSnackbar } = useSnackbar();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const {
    opening: {
      openingDetails: { data: openingDetails },
    },
  } = useRecruiterProvider();

  const finishOpeningPipeline = useFinishOpeningPipeline();

  const confirmFinishPipeline = useCallback(async () => {
    if (!openingDetails || !openingDetails.pipelines[0]) return;
    try {
      setSubmitting(true);
      await finishOpeningPipeline.mutateAsync({
        pipelineId: openingDetails.pipelines[0].id,
        openingId: openingDetails.id,
      });
      onClose();
      enqueueSnackbar('Pipeline finished successfully, redirecting...', {
        variant: 'success',
      });
      router.push('/recruiter/home');
    } catch (error) {
      const errorMessage =
        error.response?.data || error.data || error.message || error;
      // enqueueSnackbar(errorMessage, { variant: 'error' });
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [finishOpeningPipeline, openingDetails, onClose, router, enqueueSnackbar]);

  useEffect(() => {
    if (finishOpeningPipeline.error) {
      const serviceError = finishOpeningPipeline.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      if (submitting) setSubmitting(false);
    }
  }, [finishOpeningPipeline.error, submitting, enqueueSnackbar]);

  return (
    <Dialog
      id='finish-pipeline-dialog'
      open={open}
      onClose={onClose}
      maxWidth='xs'
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle>Finish this Opening Pipeline?</DialogTitle>
      <DialogContent>
        <Typography>
          Are you sure you want to finish this opening pipeline? This action
          cannot be undone.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          Cancel
        </Button>
        <Button
          onClick={confirmFinishPipeline}
          variant='contained'
          color='primary'
          sx={{ textTransform: 'none' }}
        >
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
}
