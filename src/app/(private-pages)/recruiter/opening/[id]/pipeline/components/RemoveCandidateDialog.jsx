'use client';

import {
  Typography,
  Dialog as MuiDialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material';

import { useUpdateCandidateStatus } from '@/app/api/recruiter/opening-pipeline';
import { useEffect, useState } from 'react';
import { useSnackbar } from 'notistack';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';

export default function RemoveCandidateDialog({ open, onClose, candidate }) {
  const { enqueueSnackbar } = useSnackbar();
  const [submitting, setSubmitting] = useState(false);

  const {
    openingPipeline: { data: pipeline, query: pipelineQuery },
  } = useRecruiterProvider();
  const updateCandidateStatus = useUpdateCandidateStatus(pipeline?.id);

  const handleConfirmRemove = async () => {
    if (!candidate) return;
    try {
      setSubmitting(true);
      await updateCandidateStatus.mutateAsync({
        candidateId: candidate.id,
        status: 'candidate',
      });
      enqueueSnackbar('Candidate removed from pipeline successfully', {
        variant: 'success',
      });
      onClose();
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.data?.message || err.message || err;
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (updateCandidateStatus.error) {
      const serviceError = updateCandidateStatus.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (submitting) setSubmitting(false);
    }
  }, [updateCandidateStatus.error, submitting, enqueueSnackbar]);

  return (
    <MuiDialog
      open={open}
      onClose={onClose}
      maxWidth='xs'
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle>Confirm Remove</DialogTitle>
      <DialogContent>
        <Typography>
          Are you sure you want to remove &quot;
          {candidate?.talent?.profile?.name || ''}&quot; from the pipeline?
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          Cancel
        </Button>
        <Button
          disabled={submitting || pipelineQuery.isFetching}
          onClick={handleConfirmRemove}
          variant='contained'
          color='error'
          sx={{ textTransform: 'none' }}
        >
          Confirm
        </Button>
      </DialogActions>
    </MuiDialog>
  );
}
