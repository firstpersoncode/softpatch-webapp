'use client';

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from '@mui/material';
import { Warning as WarningIcon } from '@mui/icons-material';
import { useCallback, useEffect, useState } from 'react';
import { useDeleteAssessment } from '@/services/recruiter/assessment';
import { useSnackbar } from 'notistack';

export default function DeleteAssessmentDialog({ open, assessment, onClose }) {
  const { enqueueSnackbar } = useSnackbar();
  const [submitting, setSubmitting] = useState(false);

  const deleteAssessment = useDeleteAssessment();

  const onSubmit = useCallback(async () => {
    try {
      setSubmitting(true);
      await deleteAssessment.mutateAsync(assessment.id);
      enqueueSnackbar('Assessment deleted successfully', {
        variant: 'success',
      });
      onClose();
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.data?.message || err.message || err;
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [deleteAssessment, assessment, enqueueSnackbar, onClose]);

  useEffect(() => {
    if (deleteAssessment.error) {
      const serviceError = deleteAssessment.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      if (submitting) setSubmitting(false);
    }
  }, [deleteAssessment.error, submitting, enqueueSnackbar]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth='xs'
      fullWidth
      PaperProps={{
        elevation: 2,
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <WarningIcon color='error' />
          Confirm Delete
        </Box>
      </DialogTitle>
      <DialogContent sx={{ pt: 3, pb: 4 }}>
        <Typography sx={{ mb: 2 }}>
          Are you sure you want to delete the assessment{' '}
          <strong>&quot;{assessment?.title}&quot;</strong>?
        </Typography>
        <Typography variant='body2' color='text.secondary'>
          This action cannot be undone. The assessment will be permanently removed.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button
          onClick={onClose}
          variant='outlined'
          sx={{ textTransform: 'none' }}
          disabled={submitting}
        >
          Cancel
        </Button>
        <Button
          disabled={submitting}
          onClick={onSubmit}
          variant='contained'
          color='error'
          sx={{ textTransform: 'none' }}
        >
          {submitting ? 'Deleting...' : 'Delete Assessment'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
