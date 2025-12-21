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
import { useDeleteTalentGroup } from '@/services/recruiter/talent-group';
import { useSnackbar } from 'notistack';

export default function DeleteGroupDialog({ open, group, onClose }) {
  const { enqueueSnackbar } = useSnackbar();
  const [submitting, setSubmitting] = useState(false);

  const deleteTalentGroup = useDeleteTalentGroup();

  const onSubmit = useCallback(async () => {
    try {
      setSubmitting(true);
      await deleteTalentGroup.mutateAsync(group.id);
      enqueueSnackbar('Talent group deleted successfully', {
        variant: 'success',
      });
      onClose();
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.data?.message || err.message || err;
      // enqueueSnackbar(errorMessage, { variant: 'error' });
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [deleteTalentGroup, group, enqueueSnackbar, onClose]);

  useEffect(() => {
    if (deleteTalentGroup.error) {
      const serviceError = deleteTalentGroup.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      if (submitting) setSubmitting(false);
    }
  }, [deleteTalentGroup.error, submitting, enqueueSnackbar]);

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
          Are you sure you want to delete the group{' '}
          <strong>&quot;{group?.name}&quot;</strong>?
        </Typography>
        <Typography variant='body2' color='text.secondary'>
          This action cannot be undone. All {group?.talents?.length} talents in
          this group will be unassigned.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button
          onClick={onClose}
          variant='outlined'
          sx={{ textTransform: 'none' }}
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
          {submitting ? 'Deleting...' : 'Delete Group'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
