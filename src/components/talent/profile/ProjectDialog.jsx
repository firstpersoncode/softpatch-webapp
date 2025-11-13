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
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import { Close, Work } from '@mui/icons-material';
import { useCallback, useEffect, useState } from 'react';
import LabeledInput from '../../LabeledInput';
import { YEARS } from '@/utils/constants';
import FrameworkSelect from '@/components/FrameworkSelect';

const defaultFormState = {
  name: '',
  description: '',
  start_year: '',
  end_year: '',
  is_current: false,
  link: '',
  frameworks: [],
};

export default function ProjectDialog({
  open,
  onClose,
  project,
  isEdit,
  onSubmit,
}) {
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState(defaultFormState);

  const [errors, setErrors] = useState({});
  const [error, setError] = useState(null);

  const validation = useCallback(() => {
    const errs = {};

    if (!form.name || form.name.trim() === '') {
      errs.name = 'Required';
    }

    if (!form.start_year || form.start_year.trim() === '') {
      errs.start_year = 'Required';
    }

    if (
      form.is_current === false &&
      form.start_year &&
      !(
        form.end_year &&
        form.end_year.trim() !== '' &&
        form.end_year >= form.start_year
      )
    ) {
      errs.end_year = 'Invalid end year';
    }

    if (form.description && form.description.trim().length > 150) {
      errs.description = 'Must be 150 characters or less';
    }

    if (form.link && form.link.trim() !== '') {
      // Simple URL validation
      const urlPattern = new RegExp(
        '^(https?:\\/\\/)?' + // protocol
          '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
          '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
          '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
          '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
          '(\\#[-a-z\\d_]*)?$',
        'i'
      );
      if (!urlPattern.test(form.link.trim())) {
        errs.link = 'Invalid URL';
      }
    }

    if (form.frameworks.length === 0) {
      errs.frameworks = 'Select at least one framework';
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
        onSubmit({
          ...form,
          end_year: form.is_current ? undefined : form.end_year,
        });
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
      setForm(project || defaultFormState);
    }
    setErrors({});
  }, [open, project]);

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
              {isEdit ? 'Edit Portfolio' : 'Add Portfolio'}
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
            <LabeledInput label='Project Name' required>
              <TextField
                fullWidth
                size='small'
                placeholder='Enter project name'
                value={form.name}
                onChange={(e) => {
                  setForm((prev) => ({
                    ...prev,
                    name: e.target.value,
                  }));
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                error={Boolean(errors.name)}
                helperText={errors.name}
              />
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <LabeledInput label='Project Link'>
              <TextField
                fullWidth
                size='small'
                placeholder='eg: "https://github.com/my-id/my-project"'
                value={form.link}
                onChange={(e) => {
                  setForm((prev) => ({
                    ...prev,
                    link: e.target.value,
                  }));
                  setErrors((prev) => ({ ...prev, link: undefined }));
                }}
                error={Boolean(errors.link)}
                helperText={
                  errors.link
                    ? errors.link
                    : 'Any link that points to this project. (Optional)'
                }
              />
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <LabeledInput label='Start Year' required>
              <TextField
                select
                fullWidth
                SelectProps={{ native: true }}
                size='small'
                value={form.start_year}
                onChange={(e) => {
                  setForm((prev) => ({
                    ...prev,
                    start_year: e.target.value,
                  }));
                  setErrors((prev) => ({ ...prev, start_year: undefined }));
                }}
                error={Boolean(errors.start_year)}
                helperText={errors.start_year}
              >
                <option value='' disabled>
                  Select year
                </option>
                {YEARS.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </TextField>
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={form.is_current || false}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      is_current: e.target.checked,
                    }));
                    setErrors((prev) => ({ ...prev, end_year: undefined }));
                  }}
                />
              }
              label='This project is ongoing'
            />
          </Grid>

          {!form.is_current && (
            <Grid size={{ xs: 12, sm: 6 }}>
              <LabeledInput label='End Year' required>
                <TextField
                  select
                  fullWidth
                  SelectProps={{ native: true }}
                  size='small'
                  value={form.end_year}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      end_year: e.target.value,
                    }));
                    setErrors((prev) => ({ ...prev, end_year: undefined }));
                  }}
                  error={Boolean(errors.end_year)}
                  helperText={errors.end_year}
                >
                  <option value='' disabled>
                    Select year
                  </option>
                  {YEARS.slice(
                    Math.max(
                      0,
                      YEARS.findIndex((y) => y === form.start_year) || 0
                    ),
                    YEARS.length
                  ).map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </TextField>
              </LabeledInput>
            </Grid>
          )}

          <Grid size={{ xs: 12 }}>
            <LabeledInput label='Project Description'>
              <TextField
                fullWidth
                size='small'
                multiline
                minRows={3}
                maxRows={8}
                placeholder='Describe your project in brief'
                value={form.description}
                onChange={(e) => {
                  setForm((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }));
                  setErrors((prev) => ({ ...prev, description: undefined }));
                }}
                error={Boolean(errors.description)}
                helperText={
                  errors.description
                    ? errors.description
                    : 'Max 150 characters (optional)'
                }
              />
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <LabeledInput label='Frameworks Used' required>
              <FrameworkSelect
                placeholder='Select frameworks used in this project'
                value={form.frameworks}
                onChange={(_, v) => {
                  setForm((prev) => ({ ...prev, frameworks: v }));
                  setErrors((prev) => ({ ...prev, frameworks: undefined }));
                }}
                error={Boolean(errors.frameworks)}
                helperText={errors.frameworks}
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
