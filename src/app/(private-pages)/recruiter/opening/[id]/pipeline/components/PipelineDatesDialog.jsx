'use client';

import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import { useUpdateOpeningPipelineDates } from '@/app/api/recruiter/opening-pipeline';
import { Close } from '@mui/icons-material';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import { isBefore } from 'date-fns';
import { useSnackbar } from 'notistack';
import { useEffect, useState } from 'react';

export default function PipelineDatesDialog({ open, onClose }) {
  const { enqueueSnackbar } = useSnackbar();

  const [form, setForm] = useState({
    start_date: null,
    end_date: null,
  });

  const [errors, setErrors] = useState({});

  const [submitting, setSubmitting] = useState(false);

  const {
    opening: {
      openingDetails: { data: openingDetails },
    },
    openingPipeline: { data: pipeline, query: pipelineQuery },
  } = useRecruiterProvider();

  const isLoading = pipelineQuery.isFetching || !openingDetails || !pipeline;

  const updateOpeningPipelineDates = useUpdateOpeningPipelineDates(
    pipeline?.id,
    openingDetails?.id
  );

  const validate = () => {
    const err = {};
    if (!form.start_date) {
      err.start_date = 'Start date is required';
    }
    if (
      form.end_date &&
      isBefore(new Date(form.end_date), new Date(form.start_date))
    ) {
      err.end_date = 'End date cannot be before start date';
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const onSubmit = async () => {
    if (!validate()) return;

    try {
      setSubmitting(true);
      await updateOpeningPipelineDates.mutateAsync({
        start_date: form.start_date,
        end_date: form.end_date,
      });
      enqueueSnackbar('Pipeline dates updated successfully', {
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
    if (pipeline) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm({
        start_date: pipeline.start_date ? new Date(pipeline.start_date) : null,
        end_date: pipeline.end_date ? new Date(pipeline.end_date) : null,
      });
    }
  }, [pipeline]);

  useEffect(() => {
    if (updateOpeningPipelineDates.error) {
      const serviceError = updateOpeningPipelineDates.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (submitting) setSubmitting(false);
    }
  }, [updateOpeningPipelineDates.error, submitting, enqueueSnackbar]);

  return (
    <Dialog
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
          <Typography variant='h6'>Edit Opening Dates</Typography>
          <IconButton onClick={onClose} size='small'>
            <Close />
          </IconButton>
        </Stack>
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <DatePicker
            label='Start Date'
            value={form.start_date}
            onChange={(newValue) => {
              setForm((prev) => ({ ...prev, start_date: newValue }));
              setErrors((prev) => ({ ...prev, start_date: undefined }));
            }}
            minDate={new Date()}
            slotProps={{
              textField: {
                fullWidth: true,
                error: !!errors.start_date,
                helperText: errors.start_date,
              },
            }}
          />
          <DatePicker
            label='End Date'
            value={form.end_date}
            onChange={(newValue) => {
              setForm({ ...form, end_date: newValue });
              setErrors((prev) => ({ ...prev, end_date: undefined }));
            }}
            slotProps={{
              textField: {
                fullWidth: true,
                error: !!errors.end_date,
                helperText: errors.end_date,
              },
            }}
            minDate={new Date(form.start_date)}
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          Cancel
        </Button>
        <Button
          onClick={onSubmit}
          variant='contained'
          disabled={submitting || isLoading}
          sx={{ textTransform: 'none' }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
