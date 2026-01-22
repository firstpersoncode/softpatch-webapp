'use client';

import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Stack,
} from '@mui/material';
import LabelSelect from '@/app/components/LabelSelect';
import { useCallback, useEffect, useState } from 'react';
import Dialog from '@/app/components/Dialog';
import { useUpdateCandidateLabels } from '@/app/api/recruiter/opening-pipeline';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import { useSnackbar } from 'notistack';

export default function AddLabelDialog({ open, onClose, candidate }) {
  return (
    <Dialog
      id='add-label-dialog'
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
          <Typography variant='h6'>Labels</Typography>
        </Stack>
      </DialogTitle>
      {candidate && <CandidateForm candidate={candidate} onClose={onClose} />}
    </Dialog>
  );
}

const CandidateForm = ({ candidate, onClose }) => {
  const { enqueueSnackbar } = useSnackbar();
  const [selectedLabels, setSelectedLabels] = useState(candidate.labels || []);
  const [submitting, setSubmitting] = useState(false);
  const {
    openingPipeline: { data: openingPipeline },
  } = useRecruiterProvider();

  const updateCandidateLabels = useUpdateCandidateLabels(openingPipeline?.id);

  const onSubmit = useCallback(async () => {
    if (!candidate?.id) return;
    try {
      setSubmitting(true);
      await updateCandidateLabels.mutateAsync({
        candidateId: candidate.id,
        labels: selectedLabels,
      });
      onClose();
      enqueueSnackbar('Labels updated successfully', {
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
    updateCandidateLabels,
    selectedLabels,
    candidate?.id,
    onClose,
    enqueueSnackbar,
  ]);

  useEffect(() => {
    if (updateCandidateLabels.error) {
      const serviceError = updateCandidateLabels.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      if (submitting) setSubmitting(false);
    }
  }, [updateCandidateLabels.error, submitting, enqueueSnackbar]);

  return (
    <>
      <DialogContent dividers>
        <LabelSelect
          value={selectedLabels}
          onChange={(_, v) => setSelectedLabels(v)}
          placeholder='Select labels'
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
          sx={{ textTransform: 'none' }}
        >
          Save Labels
        </Button>
      </DialogActions>
    </>
  );
};
