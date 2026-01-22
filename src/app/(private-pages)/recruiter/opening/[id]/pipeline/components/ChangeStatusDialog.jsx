'use client';

import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Stack,
  TextField,
  MenuItem,
} from '@mui/material';
import Dialog from '@/app/components/Dialog';
import { useCallback, useEffect, useState } from 'react';
import { useSnackbar } from 'notistack';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import { useUpdateCandidateStatus } from '@/app/api/recruiter/opening-pipeline';

const STATUS_OPTIONS = [
  { value: 'accepted', label: 'Accepted' },
  { value: 'screening', label: 'Review' },
  { value: 'shortlisted', label: 'Shortlisted' },
];

export default function ChangeStatusDialog({ open, onClose, candidate }) {
  const { enqueueSnackbar } = useSnackbar();
  const [status, setStatus] = useState('accepted');
  const [submitting, setSubmitting] = useState(false);

  const {
    openingPipeline: { data: openingPipeline },
  } = useRecruiterProvider();

  const updateCandidateStatus = useUpdateCandidateStatus(openingPipeline?.id);

  const onSubmit = useCallback(async () => {
    if (!candidate?.id) return;
    try {
      setSubmitting(true);
      await updateCandidateStatus.mutateAsync({
        candidateId: candidate.id,
        status,
      });
      enqueueSnackbar('Status updated successfully', {
        variant: 'success',
      });
      onClose();
    } catch (error) {
      const errorMessage =
        error.response?.data || error.data || error.message || error;
      // enqueueSnackbar(errorMessage, { variant: 'error' });
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [candidate?.id, status, updateCandidateStatus, onClose, enqueueSnackbar]);

  useEffect(() => {
    if (candidate?.status) {
      setStatus(candidate.status);
    }
  }, [candidate]);

  useEffect(() => {
    if (updateCandidateStatus.error) {
      const serviceError = updateCandidateStatus.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      if (submitting) setSubmitting(false);
    }
  }, [updateCandidateStatus.error, submitting, enqueueSnackbar]);

  return (
    <Dialog
      id='change-status-dialog'
      open={open}
      onClose={onClose}
      maxWidth='xs'
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle>
        <Stack
          direction='row'
          alignItems='center'
          justifyContent='space-between'
        >
          <Typography variant='h6'>Change Status</Typography>
        </Stack>
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            select
            label='Status'
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            fullWidth
          >
            {STATUS_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          Cancel
        </Button>
        <Button
          disabled={submitting}
          onClick={onSubmit}
          variant='contained'
          sx={{ textTransform: 'none' }}
        >
          Change Status
        </Button>
      </DialogActions>
    </Dialog>
  );
}
