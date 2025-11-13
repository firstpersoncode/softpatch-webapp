'use client';

import {
  Button,
  Grid,
  IconButton,
  Stack,
  TextField,
  Typography,
  DialogContent,
  DialogActions,
  Dialog,
  DialogTitle,
} from '@mui/material';
import { Close, Work } from '@mui/icons-material';
import { useCallback, useEffect, useState } from 'react';
import LabeledInput from '../../LabeledInput';
import FrameworkSelect from '@/components/FrameworkSelect';

const defaultFormState = {
  frameworks: [],
  self_score: '',
};

export default function SkillDialog({
  open,
  onClose,
  skill,
  isEdit,
  onSubmit,
}) {
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState(defaultFormState);

  const [errors, setErrors] = useState({});
  const [error, setError] = useState(null);

  const validation = useCallback(() => {
    const errs = {};

    if (form.frameworks.length === 0) {
      errs.frameworks = 'Select at least one framework';
    }

    if (!form.self_score) {
      errs.self_score = 'Required';
    } else if (isNaN(Number(form.self_score))) {
      errs.self_score = 'Must be a number';
    } else if (Number(form.self_score) < 1 || Number(form.self_score) > 10) {
      errs.self_score = 'Must be between 1 and 10';
    }

    setErrors(errs);

    return Object.keys(errs).length === 0;
  }, [form]);

  const submit = useCallback(async () => {
    if (!validation()) {
      return;
    }

    try {
      setSubmitting(true);
      setTimeout(() => {
        onSubmit(form);
        setForm(defaultFormState);
        setSubmitting(false);
      }, 1000);
    } catch (err) {
      const errorMessage = err.response?.data || err.data || err.message || err;
      setError(errorMessage);
      console.error(errorMessage);
      setSubmitting(false);
    }
  }, [form, onSubmit, validation]);

  useEffect(() => {
    if (!!open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm(skill || defaultFormState);
    }
    setErrors({});
  }, [open, skill]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth='sm'
      fullWidth
      PaperProps={{
        elevation: 2,
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle>
        <Stack
          direction='row'
          alignItems='center'
          justifyContent='space-between'
        >
          <Stack direction='row' spacing={1} alignItems='center'>
            <Work color='primary' fontSize='small' />
            <Typography variant='h6'>
              {isEdit ? 'Edit Skill' : 'Add Skill'}
            </Typography>
          </Stack>
          <IconButton size='small' onClick={onClose}>
            <Close fontSize='small' />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent dividers>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12 }}>
            <LabeledInput label='Skill' required>
              <FrameworkSelect
                multiple={false}
                placeholder="Select your skill"
                value={form.frameworks?.[0] ?? null}
                onChange={(_, v) => {
                  setForm((prev) => ({ ...prev, frameworks: v ? [v] : [] }));
                  setErrors((prev) => ({ ...prev, frameworks: undefined }));
                }}
                error={Boolean(errors.frameworks)}
                helperText={errors.frameworks}
              />
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <LabeledInput label='Level' required>
              <TextField
                fullWidth
                size='small'
                placeholder='Enter skill level between 1 and 10'
                value={form.self_score}
                type='number'
                onChange={(e) => {
                  const currVal = isNaN(e.target.value)
                    ? 0
                    : Number(e.target.value);
                  setForm((prev) => ({
                    ...prev,
                    self_score:
                      currVal >= 10
                        ? '10'
                        : currVal <= 0
                        ? '0'
                        : currVal.toString(),
                  }));
                  setErrors((prev) => ({ ...prev, self_score: undefined }));
                }}
                error={Boolean(errors.self_score)}
                helperText={
                  errors.self_score
                    ? errors.self_score
                    : 'Rate your skill level from 1 (Beginner) to 10 (Expert)'
                }
                slotProps={{
                  input: {
                    min: 0,
                  },
                }}
              />
            </LabeledInput>
          </Grid>
        </Grid>

        {error && (
          <Typography
            sx={{
              mt: 2,
              color: 'error.main',
              borderRadius: 1,
              opacity: 0.8,
              fontSize: '14px',
              textAlign: 'center',
            }}
          >
            {error}
          </Typography>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} variant='outlined'>
          Cancel
        </Button>
        <Button
          disabled={submitting}
          type='submit'
          variant='contained'
          onClick={submit}
        >
          {isEdit ? 'Update' : 'Add'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
