'use client';

import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import {
  Container,
  Grid,
  TextField,
  Typography,
  MenuItem,
  Button,
  Stack,
  CircularProgress,
  Box,
  Chip,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import CurrencySelect from '@/components/CurrencySelect';
import CountrySelect from '@/components/CountrySelect';
import TimeZoneSelect from '@/components/TImeZoneSelect';
import FrameworkSelect from '@/components/FrameworkSelect';
import {
  WORK_SETUP,
  JOB_ARRANGEMENTS,
  SALARY_FREQUENCY,
} from '@/utils/constants';
import FormSection from '@/components/FormSection';
import LabeledInput from '@/components/LabeledInput';
import Header from '@/components/Header';
import dynamic from 'next/dynamic';
import { useUpdateOpening } from '@/services/recruiter/opening';
import { useSnackbar } from 'notistack';
import { useRouter, useParams } from 'next/navigation';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';
import { isEqual } from 'date-fns';
import { useGlobalProvider } from '@/providers/GlobalProvider';
import LabelSelect from '@/components/recruiter/LabelSelect';

const RichTextField = dynamic(() => import('@/components/RichTextField'), {
  ssr: false,
});

export default function EditOpeningPage() {
  const { enqueueSnackbar } = useSnackbar();
  const [submitting, setSubmitting] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
    salary_min: '',
    salary_max: '',
    salary_currency: '',
    salary_frequency: '',
    location: '',
    timezone: '',
    work_setup: '',
    job_arrangement: '',
    labels: [],
    frameworks: [],
    optional_frameworks: [],
    years_of_experience: '',
    start_date: null,
    end_date: null,
  });

  const [errors, setErrors] = useState({});
  const descriptionRef = useRef();
  const router = useRouter();
  const params = useParams();
  const updateOpening = useUpdateOpening();
  const {
    opening: {
      openingDetails: { data: openingDetails, query: openingDetailsQuery },
      setSelectedOpening,
      setIsReady,
    },
  } = useRecruiterProvider();

  const {
    session: { createCheckSession },
  } = useGlobalProvider();

  const currentPipeline = useMemo(() => {
    if (openingDetails) {
      const currentPipeline = openingDetails.pipelines?.find(
        (pipeline) => !pipeline.finished_at
      );
      const isActive = !!currentPipeline;
      if (currentPipeline)
        return {
          ...currentPipeline,
          candidates: currentPipeline.candidates?.length ?? 0,
          isActive,
        };
      return { candidates: 0, isActive: false };
    }
    return null;
  }, [openingDetails]);

  function handleChange(name, value) {
    setForm((s) => ({ ...s, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  }

  const handleBack = useCallback(() => {
    router.replace('/recruiter/home');
  }, [router]);

  const validation = useCallback(() => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';

    if (!form.salary_min || Number.isNaN(Number(form.salary_min)))
      e.salary_min = 'Minimum salary is required';
    else if (
      form.salary_max &&
      Number(form.salary_max) < Number(form.salary_min)
    )
      e.salary_max = 'Maximum salary cannot be less than minimum salary';

    if (!form.salary_currency) e.salary_currency = 'Currency is required';
    if (!form.salary_frequency)
      e.salary_frequency = 'Salary frequency is required';
    if (!form.location) e.location = 'Location is required';
    if (!form.timezone) e.timezone = 'Timezone is required';
    if (!form.work_setup) e.work_setup = 'Work setup is required';
    if (!form.job_arrangement)
      e.job_arrangement = 'Job arrangement is required';
    if (!form.frameworks || form.frameworks.length === 0)
      e.frameworks = 'At least one framework is required';
    if (!form.years_of_experience) e.years_of_experience = 'Required';

    if (currentPipeline?.isActive) {
      if (!form.start_date) e.start_date = 'Start date is required';
      else if (
        form.end_date &&
        new Date(form.end_date) < new Date(form.start_date)
      )
        e.end_date = 'Finish date cannot be before start date';
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  }, [form, currentPipeline]);

  const onSubmit = useCallback(async () => {
    if (!validation()) {
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        id: params.id,
        title: form.title.trim(),
        description: form.description ? form.description.trim() : '',
        salary_min: Number(form.salary_min),
        salary_max: form.salary_max ? Number(form.salary_max) : null,
        salary_currency: form.salary_currency,
        salary_frequency: form.salary_frequency,
        location: form.location,
        timezone: form.timezone,
        work_setup: form.work_setup,
        job_arrangement: form.job_arrangement,
        frameworks: form.frameworks,
        optional_frameworks:
          form.optional_frameworks.length > 0 ? form.optional_frameworks : [],
        years_of_experience: Number(form.years_of_experience),
        labels: form.labels,
      };

      if (currentPipeline?.isActive) {
        if (
          form.start_date &&
          currentPipeline.start_date &&
          !isEqual(form.start_date, new Date(currentPipeline.start_date))
        ) {
          payload.start_date = new Date(form.start_date);
        }

        if (form.end_date) {
          if (
            !currentPipeline.end_date ||
            !isEqual(form.end_date, new Date(currentPipeline.end_date))
          ) {
            payload.end_date = new Date(form.end_date);
          }
        } else {
          if (currentPipeline.end_date) {
            payload.end_date = null;
          }
        }
      }

      await updateOpening.mutateAsync(payload);
      enqueueSnackbar('Opening updated successfully', { variant: 'success' });
      handleBack();
    } catch (err) {
      const errorMessage = err.response?.data || err.data || err.message || err;
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [
    validation,
    currentPipeline,
    updateOpening,
    form,
    params.id,
    enqueueSnackbar,
    handleBack,
  ]);

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'recruiter',
      header: {
        title: 'Welcome Back!',
        content: 'Please sign in to continue editing a job opening.',
      },
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  useEffect(() => {
    setIsReady(true);

    return () => {
      setIsReady(false);
    };
  }, [setIsReady]);

  // Set the selected opening ID when component mounts
  useEffect(() => {
    if (params.id) {
      setSelectedOpening(params.id);
    }

    return () => {
      setSelectedOpening(null);
      setIsInitialized(false);
    };
  }, [params.id, setSelectedOpening]);

  // Prefill form when opening data is loaded
  useEffect(() => {
    if (openingDetails && !isInitialized) {
      const opening = openingDetails;

      setForm({
        title: opening.title || '',
        description: opening.description || '',
        salary_min: opening.salary_min || '',
        salary_max: opening.salary_max || '',
        salary_currency: opening.salary_currency || '',
        salary_frequency: opening.salary_frequency || '',
        location: opening.location || '',
        timezone: opening.timezone || '',
        work_setup: opening.work_setup || '',
        job_arrangement: opening.job_arrangement || '',
        frameworks: opening.frameworks || [],
        optional_frameworks: opening.optional_frameworks || [],
        years_of_experience: opening.years_of_experience || '',
        start_date: currentPipeline?.isActive
          ? currentPipeline.start_date
            ? new Date(currentPipeline.start_date)
            : null
          : null,
        end_date: currentPipeline?.isActive
          ? currentPipeline.end_date
            ? new Date(currentPipeline.end_date)
            : null
          : null,
        labels: opening.labels || [],
      });
      setIsInitialized(true);
    }
  }, [openingDetails, currentPipeline, isInitialized]);

  useEffect(() => {
    if (updateOpening.error) {
      const serviceError = updateOpening.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      if (submitting) setSubmitting(false);
    }
  }, [updateOpening.error, submitting, enqueueSnackbar]);

  // Show loading state while fetching opening details
  if (!(openingDetailsQuery.status !== 'pending' && isInitialized)) {
    return (
      <Container maxWidth='md' sx={{ pb: 4 }}>
        <Header logoHref='/recruiter/home' onBack={handleBack} />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '400px',
          }}
        >
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  // Show error state if failed to load opening details
  if (openingDetailsQuery.error) {
    return (
      <Container maxWidth='md' sx={{ pb: 4 }}>
        <Header logoHref='/recruiter/home' onBack={handleBack} />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '400px',
          }}
        >
          <Typography color='error'>
            Failed to load opening details. Please try again.
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth='md' sx={{ pb: 4 }}>
      <Header logoHref='/recruiter/home' onBack={handleBack} />
      <Stack direction='row' alignItems='center' gap={2}>
        <Typography
          variant='h5'
          fontWeight='600'
          sx={{ fontSize: '1.25rem', textAlign: 'left', my: 3 }}
        >
          Edit Job Opening
        </Typography>
        <Chip
          label={
            currentPipeline?.isActive
              ? `Active Hiring: ${currentPipeline.candidates} Candidate${
                  currentPipeline.candidates !== 1 ? 's' : ''
                }`
              : 'Inactive'
          }
          color={currentPipeline?.isActive ? 'info' : 'default'}
        />
      </Stack>

      <FormSection title='Basic Info' icon={<></>}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Title' required>
              <TextField
                id='title'
                name='title'
                fullWidth
                size='small'
                placeholder='Enter job title'
                value={form.title}
                onChange={(e) => handleChange('title', e.target.value)}
                error={Boolean(errors.title)}
                helperText={errors.title}
              />
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <LabeledInput label='Description'>
              <RichTextField
                ref={descriptionRef}
                value={form.description}
                onChange={(v) => handleChange('description', v)}
                helperText='Brief description of the opening'
              />
            </LabeledInput>
          </Grid>
        </Grid>
      </FormSection>

      <FormSection title='Salary Info' icon={<></>}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 4 }}>
            <LabeledInput label='Currency' required>
              <CurrencySelect
                value={form.salary_currency}
                onChange={(_, v) => handleChange('salary_currency', v)}
                error={!!errors.salary_currency}
                helperText={errors.salary_currency}
              />
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 12 }}>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 6 }}>
                <LabeledInput label='Min salary' required>
                  <TextField
                    id='salary_min'
                    name='salary_min'
                    fullWidth
                    size='small'
                    type='number'
                    value={form.salary_min}
                    onChange={(e) => handleChange('salary_min', e.target.value)}
                    error={Boolean(errors.salary_min)}
                    helperText={errors.salary_min}
                  />
                </LabeledInput>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <LabeledInput label='Max salary'>
                  <TextField
                    id='salary_max'
                    name='salary_max'
                    fullWidth
                    size='small'
                    type='number'
                    value={form.salary_max}
                    onChange={(e) => handleChange('salary_max', e.target.value)}
                    error={!!errors.salary_max}
                    helperText={errors.salary_max}
                  />
                </LabeledInput>
              </Grid>
            </Grid>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <LabeledInput label='Payment Frequency' required>
              <TextField
                select
                fullWidth
                size='small'
                value={form.salary_frequency}
                onChange={(e) =>
                  handleChange('salary_frequency', e.target.value)
                }
                error={!!errors.salary_frequency}
                helperText={errors.salary_frequency}
              >
                {SALARY_FREQUENCY.map((f) => (
                  <MenuItem key={f} value={f}>
                    {f}
                  </MenuItem>
                ))}
              </TextField>
            </LabeledInput>
          </Grid>
        </Grid>
      </FormSection>

      <FormSection title='Job Info' icon={<></>}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Location' required>
              <CountrySelect
                id='location'
                name='location'
                textFieldProps={{
                  id: 'location',
                  name: 'location',
                  size: 'small',
                }}
                fullWidth
                value={form.location}
                onChange={(_, v) => handleChange('location', v?.label || v)}
                error={Boolean(errors.location)}
                helperText={errors.location}
              />
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Timezone' required>
              <TimeZoneSelect
                value={form.timezone}
                onChange={(_, v) => handleChange('timezone', v?.label || v)}
                size='small'
                error={!!errors.timezone}
                helperText={errors.timezone}
              />
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Work setup' required>
              <TextField
                select
                fullWidth
                size='small'
                value={form.work_setup}
                onChange={(e) => handleChange('work_setup', e.target.value)}
                error={!!errors.work_setup}
                helperText={errors.work_setup}
              >
                {WORK_SETUP.map((w) => (
                  <MenuItem key={w} value={w}>
                    {w}
                  </MenuItem>
                ))}
              </TextField>
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Job arrangement' required>
              <TextField
                select
                fullWidth
                size='small'
                value={form.job_arrangement}
                onChange={(e) =>
                  handleChange('job_arrangement', e.target.value)
                }
                error={!!errors.job_arrangement}
                helperText={errors.job_arrangement}
              >
                {JOB_ARRANGEMENTS.map((j) => (
                  <MenuItem key={j} value={j}>
                    {j}
                  </MenuItem>
                ))}
              </TextField>
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Required Frameworks' required>
              <FrameworkSelect
                value={form.frameworks}
                onChange={(_, v) => handleChange('frameworks', v)}
                error={!!errors.frameworks}
                helperText={errors.frameworks}
              />
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Optional frameworks'>
              <FrameworkSelect
                value={form.optional_frameworks}
                onChange={(_, v) => handleChange('optional_frameworks', v)}
              />
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Labels'>
              <LabelSelect
                value={form.labels}
                onChange={(_, v) => handleChange('labels', v)}
                error={!!errors.labels}
                helperText={errors.labels}
              />
            </LabeledInput>
          </Grid>
        </Grid>
      </FormSection>

      <FormSection title='Hiring Info' icon={<></>}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 12 }}>
            <LabeledInput label='Minimum Years of experience' required>
              <TextField
                size='small'
                type='number'
                value={form.years_of_experience}
                onChange={(e) =>
                  handleChange('years_of_experience', e.target.value)
                }
                error={!!errors.years_of_experience}
                helperText={errors.years_of_experience}
              />
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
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
                    helperText: errors.start_date
                      ? errors.start_date
                      : 'Both dates can be updated via hiring pipeline',
                    size: 'small',
                  },
                }}
              />
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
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
      </FormSection>

      <Stack
        direction='row'
        justifyContent='flex-end'
        spacing={2}
        sx={{ mt: 2 }}
      >
        <Button onClick={handleBack} variant='outlined' sx={{ px: 3, py: 1 }}>
          Back
        </Button>

        <Button
          disabled={submitting}
          onClick={onSubmit}
          variant='contained'
          sx={{ px: 3, py: 1 }}
        >
          Update Opening
        </Button>
      </Stack>
    </Container>
  );
}
