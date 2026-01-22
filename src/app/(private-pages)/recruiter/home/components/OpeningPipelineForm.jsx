'use client';

import { useState } from 'react';
import {
  Box,
  Button,
  Grid,
} from '@mui/material';
import LabeledInput from '@/app/components/LabeledInput';
import { DatePicker } from '@mui/x-date-pickers';

export default function OpeningPipelineForm({ onSubmit }) {
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    start_date: null,
    end_date: null,
  });
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validation = () => {
    const newErrors = {};

    if (!form.start_date) {
      newErrors.start_date = 'Start date is required';
    }

    if (form.end_date && new Date(form.end_date) < new Date(form.start_date)) {
      newErrors.end_date = 'End date cannot be before start date';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (validation()) {
      setSubmitting(true);
      await onSubmit(form);
      setSubmitting(false);
    }
  };

  return (
    <>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <LabeledInput label='Started at' required>
            <DatePicker
              value={form.start_date}
              onChange={(v) => {
                if (form.end_date && new Date(v) > new Date(form.end_date)) {
                  handleChange('end_date', null);
                }

                handleChange('start_date', v);
              }}
              minDate={new Date()}
              slotProps={{
                textField: {
                  id: 'start_date',
                  name: 'start_date',
                  fullWidth: true,
                  error: Boolean(errors.start_date),
                  helperText: errors.start_date,
                  size: 'small',
                },
              }}
            />
          </LabeledInput>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <LabeledInput label='Finished at'>
            <DatePicker
              value={form.end_date}
              onChange={(v) => handleChange('end_date', v)}
              minDate={new Date(form.start_date)}
              slotProps={{
                textField: {
                  id: 'end_date',
                  name: 'end_date',
                  fullWidth: true,
                  error: Boolean(errors.end_date),
                  helperText: errors.end_date,
                  size: 'small',
                },
              }}
            />
          </LabeledInput>
        </Grid>
      </Grid>

      <Box
        sx={{
          textAlign: 'right',
          mt: 4,
        }}
      >
        <Button
          variant='contained'
          color='primary'
          onClick={handleSubmit}
          disabled={submitting}
        >
          {submitting ? 'Submitting...' : 'Submit'}
        </Button>
      </Box>
    </>
  );
}
