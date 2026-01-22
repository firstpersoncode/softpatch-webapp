import { useEffect, useState } from 'react';
import { Stack, Typography, Box } from '@mui/material';
import { LocationOn } from '@mui/icons-material';
import StepWrapper from './StepWrapper';
import CountrySelect from '@/app/components/CountrySelect';

export default function LocationStep({ data, onComplete, onBack }) {
  const [form, setForm] = useState({
    country: data?.country || '',
    nationality: data?.nationality || '',
  });

  const [errors, setErrors] = useState({});

  const validation = () => {
    const errs = {};
    if (!form.country) {
      errs.country = 'Country of residence is required';
    }
    if (!form.nationality) {
      errs.nationality = 'Nationality is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onSubmit = () => {
    if (!validation()) return;
    onComplete(form);
  };

  const handleBack = () => {
    onBack(form);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm({
      country: data?.country || '',
      nationality: data?.nationality || '',
    });
  }, [data]);

  return (
    <StepWrapper
      title='Where are you located?'
      description='This information helps us match you with relevant opportunities and understand your work eligibility.'
      icon={<LocationOn fontSize='large' />}
      onBack={handleBack}
      onSubmit={onSubmit}
    >
      <Stack spacing={4}>
        <Box>
          <Typography
            variant='subtitle1'
            sx={{ mb: 1, fontWeight: 600, color: 'text.primary' }}
          >
            Current Country of Residence
          </Typography>
          <Typography variant='body2' sx={{ mb: 2, color: 'text.secondary' }}>
            Where do you currently live and work?
          </Typography>
          <CountrySelect
            value={form.country}
            onChange={(event, newValue) => {
              setForm((prev) => ({ ...prev, country: newValue?.label || '' }));
              setErrors((prev) => ({ ...prev, country: undefined }));
            }}
            label='Country of Residence'
            placeholder='Select your current country'
            error={!!errors.country}
            helperText={errors.country}
            autoCompleteProps={{
              sx: {
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  '&:hover fieldset': {
                    borderColor: 'primary.main',
                  },
                },
              },
            }}
          />
        </Box>

        <Box>
          <Typography
            variant='subtitle1'
            sx={{ mb: 1, fontWeight: 600, color: 'text.primary' }}
          >
            Nationality
          </Typography>
          <Typography variant='body2' sx={{ mb: 2, color: 'text.secondary' }}>
            What is your country of citizenship?
          </Typography>
          <CountrySelect
            value={form.nationality}
            onChange={(event, newValue) => {
              setForm((prev) => ({
                ...prev,
                nationality: newValue?.label || '',
              }));
              setErrors((prev) => ({ ...prev, nationality: undefined }));
            }}
            label='Nationality'
            placeholder='Select your nationality'
            error={!!errors.nationality}
            helperText={errors.nationality}
            autoCompleteProps={{
              sx: {
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  '&:hover fieldset': {
                    borderColor: 'primary.main',
                  },
                },
              },
            }}
          />
        </Box>
      </Stack>
    </StepWrapper>
  );
}
