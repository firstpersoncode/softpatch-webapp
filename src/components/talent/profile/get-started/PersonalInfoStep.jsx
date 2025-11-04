import { useEffect, useState } from 'react';
import { TextField, Stack } from '@mui/material';
import { Person } from '@mui/icons-material';
import StepWrapper from './StepWrapper';

export default function PersonalInfoStep({ data, onComplete, onBack }) {
  const [form, setForm] = useState({
    name: data?.name || '',
    job_title: data?.job_title || '',
    about: data?.about || '',
  });

  const [errors, setErrors] = useState({});

  const validation = () => {
    const errs = {};
    if (!form.name) {
      errs.name = 'Name is required';
    } else if (form.name.length < 2) {
      errs.name = 'Name must be at least 2 characters';
    }

    if (!form.job_title) {
      errs.job_title = 'Job title is required';
    } else if (form.job_title.length < 2) {
      errs.job_title = 'Job title must be at least 2 characters';
    }

    if (form.about && form.about.split(' ').length > 150) {
      errs.about = 'Must be less than 150 words';
    }

    setErrors(errs);

    return Object.keys(errs).length === 0;
  };

  const onSubmit = () => {
    if (!validation()) return;

    onComplete({
      name: form.name,
      job_title: form.job_title,
      about: form.about,
    });
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm({
      name: data?.name || '',
      job_title: data?.job_title || '',
      about: data?.about || '',
    });
  }, [data]);

  return (
    <StepWrapper
      title='Profile Information'
      description='We will use this to personalize your experience and help employers find you.'
      icon={<Person fontSize='large' />}
      onBack={onBack}
      onSubmit={onSubmit}
      showBackButton={false}
    >
      <Stack spacing={3}>
        <TextField
          label='Name'
          placeholder='Enter your name'
          fullWidth
          error={!!errors.name}
          helperText={errors.name}
          value={form.name}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, name: e.target.value }));
            setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              '&:hover fieldset': {
                borderColor: 'primary.main',
              },
            },
          }}
        />

        <TextField
          label='Title'
          fullWidth
          error={!!errors.job_title}
          helperText={errors.job_title}
          value={form.job_title}
          placeholder='e.g., Frontend Developer, Fullstack Developer, Backend Developer'
          onChange={(e) => {
            setForm((prev) => ({ ...prev, job_title: e.target.value }));
            setErrors((prev) => ({ ...prev, job_title: undefined }));
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              '&:hover fieldset': {
                borderColor: 'primary.main',
              },
            },
          }}
        />

        <TextField
          label='About (Optional)'
          placeholder='Write a brief description about yourself'
          fullWidth
          multiline
          minRows={3}
          error={Boolean(errors.about)}
          helperText={errors.about ? errors.about : `(${150} words maximum)`}
          value={form.about}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, about: e.target.value }));
            setErrors((prev) => ({ ...prev, about: undefined }));
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              '&:hover fieldset': {
                borderColor: 'primary.main',
              },
            },
          }}
        />
      </Stack>
    </StepWrapper>
  );
}
