'use client';

import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Stack,
} from '@mui/material';
import LabelSelect from '../LabelSelect';
import { useCallback, useEffect, useState } from 'react';
import Dialog from '@/components/Dialog';
import { useUpdateCandidateGroups } from '@/services/recruiter/opening-pipeline';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';
import { useSnackbar } from 'notistack';
import GroupSelect from './GroupSelect';

export default function AddGroupDialog({ open, onClose, candidate }) {
  return (
    <Dialog
      id='add-group-dialog'
      open={open}
      onClose={onClose}
      maxWidth='sm'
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
          <Typography variant='h6'>Groups</Typography>
        </Stack>
      </DialogTitle>
      {candidate && <CandidateForm candidate={candidate} onClose={onClose} />}
    </Dialog>
  );
}

const CandidateForm = ({ candidate, onClose }) => {
  const { enqueueSnackbar } = useSnackbar();
  const [selectedGroups, setSelectedGroups] = useState(candidate.groups || []);
  const [submitting, setSubmitting] = useState(false);
  const {
    openingPipeline: { data: openingPipeline },
  } = useRecruiterProvider();

  const updateCandidateGroups = useUpdateCandidateGroups(openingPipeline?.id);

  const onSubmit = useCallback(async () => {
    if (!candidate?.id) return;
    try {
      setSubmitting(true);
      await updateCandidateGroups.mutateAsync({
        candidateId: candidate.id,
        groups: selectedGroups,
      });
      onClose();
      enqueueSnackbar('Groups updated successfully', {
        variant: 'success',
      });
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || error.data?.message || error.message || error;
      // enqueueSnackbar(errorMessage, { variant: 'error' });
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [
    updateCandidateGroups,
    selectedGroups,
    candidate?.id,
    onClose,
    enqueueSnackbar,
  ]);

  useEffect(() => {
    if (updateCandidateGroups.error) {
      const serviceError = updateCandidateGroups.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      if (submitting) setSubmitting(false);
    }
  }, [updateCandidateGroups.error, submitting, enqueueSnackbar]);

  return (
    <>
      <DialogContent dividers>
        <GroupSelect
          color='secondary'
          value={selectedGroups}
          onChange={(_, v) => setSelectedGroups(v)}
          placeholder='Select groups'
          textFieldProps={{
            fullWidth: true,
          }}
        />
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          Cancel
        </Button>
        <Button
          onClick={onSubmit}
          disabled={submitting}
          variant='contained'
          color='secondary'
          sx={{ textTransform: 'none' }}
        >
          Save Groups
        </Button>
      </DialogActions>
    </>
  );
};
