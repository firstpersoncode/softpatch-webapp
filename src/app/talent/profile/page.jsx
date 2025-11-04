'use client';

import {
  Button,
  Grid,
  Stack,
  TextField,
  Typography,
  Container,
  Box,
  IconButton,
  Skeleton,
} from '@mui/material';
import {
  AttachFile,
  Close,
  Info,
  InsertDriveFileOutlined,
} from '@mui/icons-material';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { DatePicker } from '@mui/x-date-pickers';
import { useSnackbar } from 'notistack';
import { useSession } from '@/providers/SessionProvider';
import { useRouter } from 'next/navigation';
import CountrySelect from '@/components/CountrySelect';
import { useSaveProfile } from '@/services/talent/profile';
import FormSection from '@/components/talent/profile/FormSection';
import LabeledInput from '@/components/talent/profile/LabeledInput';
import { useTalentCommon } from '@/providers/talent/TalentCommonProvider';
import { differenceInYears } from 'date-fns';
import Header from '@/components/talent/Header';
import ProfileMenu from '@/components/talent/profile/ProfileMenu';

export default function Profile() {
  const { enqueueSnackbar } = useSnackbar();
  const [submitting, setSubmitting] = useState(false);

  const saveProfile = useSaveProfile();
  const { createCheckSession } = useSession();
  const { entity, entityQuery } = useTalentCommon();
  const router = useRouter();

  const profile = useMemo(() => entity?.profile || null, [entity?.profile]);
  const resumes = useMemo(() => entity?.resumes || [], [entity?.resumes]);

  const [form, setForm] = useState({
    name: '',
    dob: null,
    country: '',
    nationality: '',
    job_title: '',
    about: '',
    resume: null,
  });

  const [errors, setErrors] = useState({});

  const resumeLink = useMemo(() => {
    if (!form.resume) return '#';
    if (form.resume.location) return form.resume.location;
    return URL.createObjectURL(form.resume);
  }, [form.resume]);

  const handleBack = useCallback(() => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.replace('/talent');
    }
  }, [router]);

  const validation = useCallback(() => {
    const errs = {};

    if (!form.name || form.name.trim() === '') {
      errs.name = 'Required';
    }

    if (!form.dob) {
      errs.dob = 'Required';
    } else if (differenceInYears(new Date(), new Date(form.dob)) < 18) {
      errs.dob = 'You must be at least 18 years old';
    }

    if (!form.country || form.country.trim() === '') {
      errs.country = 'Required';
    }

    if (!form.nationality || form.nationality.trim() === '') {
      errs.nationality = 'Required';
    }

    if (form.about && form.about.trim().length > 150) {
      errs.about = 'Must be 150 characters or less';
    }

    if (!form.resume) {
      errs.resume = 'Resume is required';
    } else {
      if (form.resume.size && form.resume.size > 5 * 1024 * 1024) {
        errs.resume = 'Resume must be less than 5MB';
      } else if (form.resume.type && form.resume.type !== 'application/pdf') {
        errs.resume = 'Resume must be a PDF file';
      }
    }

    setErrors(errs);

    return Object.keys(errs).length === 0;
  }, [form]);

  const onSubmit = useCallback(async () => {
    if (!validation()) {
      return;
    }

    try {
      setSubmitting(true);
      await saveProfile.mutateAsync({
        name: form.name.trim(),
        dob: form.dob ? new Date(form.dob) : null,
        country: form.country.trim(),
        job_title:
          form.job_title && form.job_title.trim() !== ''
            ? form.job_title.trim()
            : null,
        nationality: form.nationality.trim(),
        about:
          form.about && form.about.trim() !== '' ? form.about.trim() : null,
        resume: form.resume,
      });
      enqueueSnackbar('Profile updated successfully', { variant: 'success' });
      handleBack();
    } catch (err) {
      const errorMessage = err.response?.data || err.data || err.message || err;
      // enqueueSnackbar(errorMessage, { variant: 'error' });
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [enqueueSnackbar, form, handleBack, saveProfile, validation]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const qs = new URLSearchParams(window.location.search);
      const fieldId = qs.get('field');
      if (fieldId) {
        const field = document.getElementById(fieldId);
        if (field) {
          field.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }, 100);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    if (!profile) return;
    setForm((prev) => ({
      ...prev,
      name: profile.name || '',
      dob: profile.dob ? new Date(profile.dob) : null,
      country: profile.country || '',
      nationality: profile.nationality || '',
      job_title: profile.job_title || '',
      about: profile.about || '',
      resume: resumes?.length > 0 ? resumes[0] : null,
    }));
  }, [profile, resumes]);

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'talent',
      header: {
        title: 'Welcome Back!',
        content: 'Please sign in to continue updating your profile.',
      },
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  useEffect(() => {
    if (saveProfile.error) {
      const serviceError = saveProfile.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      if (submitting) setSubmitting(false);
    }
  }, [saveProfile.error, submitting, enqueueSnackbar]);

  return (
    <Box sx={{ maxHeight: '100vh', overflowY: 'auto', pb: 4 }}>
      <Container maxWidth='md'>
        <Header
          onBack={handleBack}
          actions={<ProfileMenu disabled={submitting} />}
        />
        <Stack
          direction='row'
          alignItems='center'
          justifyContent='space-between'
          sx={{ mb: 4 }}
        >
          <Typography
            variant='h5'
            fontWeight='600'
            sx={{
              fontSize: '1.25rem',
              textAlign: 'center',
              my: 4,
              width: '100%',
            }}
          >
            {profile ? 'Update Your Profile' : 'Create Your Profile'}
          </Typography>
        </Stack>
        {/* Personal Information Section */}
        <FormSection
          title='Basic Information'
          icon={<Info color='primary' fontSize='small' />}
        >
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <LabeledInput label='Name' required>
                {!entity || entityQuery.isFetching ? (
                  <Skeleton variant='rectangular' sx={{ height: 40 }} />
                ) : (
                  <TextField
                    id='name'
                    name='name'
                    fullWidth
                    size='small'
                    placeholder='Enter your full name'
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    error={Boolean(errors.name)}
                    helperText={errors.name}
                  />
                )}
              </LabeledInput>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <LabeledInput label='Date of Birth' required>
                {!entity || entityQuery.isFetching ? (
                  <Skeleton variant='rectangular' sx={{ height: 40 }} />
                ) : (
                  <DatePicker
                    id='dob'
                    name='dob'
                    value={form.dob}
                    onChange={(v) => {
                      setForm({ ...form, dob: v });
                      setErrors((prev) => ({ ...prev, dob: undefined }));
                    }}
                    maxDate={new Date('2006-12-31')}
                    referenceDate={new Date('1990-01-01')}
                    placeholder='Select your date of birth'
                    slotProps={{
                      textField: {
                        id: 'dob',
                        name: 'dob',
                        fullWidth: true,
                        error: Boolean(errors.dob),
                        helperText: errors.dob,
                        size: 'small',
                      },
                    }}
                  />
                )}
              </LabeledInput>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <LabeledInput
                label='Country of Residence'
                tooltip='Where you currently live, despite your nationality'
                required
              >
                {!entity || entityQuery.isFetching ? (
                  <Skeleton variant='rectangular' sx={{ height: 40 }} />
                ) : (
                  <CountrySelect
                    id='country'
                    name='country'
                    textFieldProps={{
                      id: 'country',
                      name: 'country',
                    }}
                    fullWidth
                    size='small'
                    placeholder='Select your country of residence'
                    value={form.country}
                    onChange={(_, v) => {
                      setForm((prev) => ({ ...prev, country: v.label }));
                      setErrors((prev) => ({ ...prev, country: undefined }));
                    }}
                    error={Boolean(errors.country)}
                    helperText={errors.country}
                  />
                )}
              </LabeledInput>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <LabeledInput label='Nationality' required>
                {!entity || entityQuery.isFetching ? (
                  <Skeleton variant='rectangular' sx={{ height: 40 }} />
                ) : (
                  <CountrySelect
                    id='nationality'
                    name='nationality'
                    textFieldProps={{
                      id: 'nationality',
                      name: 'nationality',
                    }}
                    fullWidth
                    size='small'
                    placeholder='Select your nationality'
                    value={form.nationality}
                    onChange={(_, v) => {
                      setForm((prev) => ({ ...prev, nationality: v.label }));
                      setErrors((prev) => ({
                        ...prev,
                        nationality: undefined,
                      }));
                    }}
                    error={Boolean(errors.nationality)}
                    helperText={errors.nationality}
                  />
                )}
              </LabeledInput>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <LabeledInput label='Job Title'>
                {!entity || entityQuery.isFetching ? (
                  <Skeleton variant='rectangular' sx={{ height: 40 }} />
                ) : (
                  <TextField
                    id='job_title'
                    name='job_title'
                    fullWidth
                    size='small'
                    placeholder='Enter your current job title'
                    value={form.job_title}
                    onChange={(e) => {
                      setForm((prev) => ({
                        ...prev,
                        job_title: e.target.value,
                      }));
                      setErrors((prev) => ({ ...prev, job_title: undefined }));
                    }}
                    error={Boolean(errors.job_title)}
                    helperText={errors.job_title}
                  />
                )}
              </LabeledInput>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <LabeledInput
                label='About Me'
                tooltip='Tell us about yourself, your background, and your professional interests (150 words max)'
              >
                {!entity || entityQuery.isFetching ? (
                  <Skeleton variant='rectangular' sx={{ height: 120 }} />
                ) : (
                  <TextField
                    id='about'
                    name='about'
                    fullWidth
                    multiline
                    minRows={3}
                    maxRows={12}
                    size='small'
                    placeholder='Write a brief description about yourself'
                    value={form.about}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, about: e.target.value }));
                      setErrors((prev) => ({ ...prev, about: undefined }));
                    }}
                    error={Boolean(errors.about)}
                    helperText={
                      errors.about ? errors.about : `(150 words maximum)`
                    }
                  />
                )}
              </LabeledInput>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <LabeledInput
                label='Resume'
                tooltip='Upload your resume (PDF format only, max size 5MB)'
                required
              >
                {!entity || entityQuery.isFetching ? (
                  <Skeleton variant='rectangular' sx={{ height: 120 }} />
                ) : (
                  <Box
                    sx={{
                      border: form.resume ? '1px solid' : '2px dashed',
                      borderColor: errors.resume ? 'error.main' : 'grey.300',
                      borderRadius: 1,
                      py: 4,
                      px: 2,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                      bgcolor: form.resume ? 'grey.100' : 'transparent',
                    }}
                  >
                    <input
                      accept='.pdf'
                      style={{ display: 'none' }}
                      type='file'
                      id='resume-input'
                      name='resume'
                      onChange={(e) => {
                        setForm((prev) => ({
                          ...prev,
                          resume: e.target.files?.[0] || null,
                        }));
                        setErrors((prev) => ({ ...prev, resume: undefined }));
                      }}
                    />
                    <label htmlFor='resume-input' id='resume'>
                      <Button
                        variant={form.resume ? 'outlined' : 'contained'}
                        component='span'
                        startIcon={<AttachFile />}
                        sx={{ textTransform: 'none' }}
                      >
                        {form.resume ? 'Change Resume' : 'Upload Resume'}
                      </Button>
                    </label>

                    {form.resume ? (
                      <Stack
                        direction='row'
                        alignItems='center'
                        spacing={1}
                        sx={{ mt: 2 }}
                      >
                        <InsertDriveFileOutlined
                          color='action'
                          fontSize='small'
                        />
                        <Link
                          href={resumeLink}
                          target='_blank'
                          rel='noopener noreferrer'
                        >
                          <Typography
                            variant='caption'
                            sx={{
                              textDecoration: 'underline',
                              cursor: 'pointer',
                            }}
                          >
                            {form.resume.name}
                            {form.resume.size
                              ? ` ${(form.resume.size / 1024 / 1024).toFixed(
                                  2
                                )} MB`
                              : null}
                          </Typography>
                        </Link>
                        <IconButton
                          size='small'
                          onClick={() => {
                            setForm((prev) => ({ ...prev, resume: null }));
                            setErrors((prev) => ({
                              ...prev,
                              resume: undefined,
                            }));
                          }}
                        >
                          <Close fontSize='small' />
                        </IconButton>
                      </Stack>
                    ) : (
                      <Typography
                        variant='caption'
                        color='text.secondary'
                        sx={{ mt: 2 }}
                      >
                        PDF Format Only / Max Size 5MB
                      </Typography>
                    )}

                    {errors.resume && (
                      <Typography
                        variant='caption'
                        color='error'
                        sx={{ mt: 1, display: 'block' }}
                      >
                        {errors.resume}
                      </Typography>
                    )}
                  </Box>
                )}
              </LabeledInput>
            </Grid>
          </Grid>
        </FormSection>

        {/* Action Buttons */}
        <Stack
          direction='row'
          justifyContent='flex-end'
          spacing={2}
          sx={{ mt: 4 }}
        >
          <Button
            disabled={submitting}
            onClick={handleBack}
            sx={{ px: 3, py: 1 }}
            variant='outlined'
          >
            Back
          </Button>
          <Button
            disabled={submitting || !entity || entityQuery.isFetching}
            onClick={onSubmit}
            sx={{ px: 3, py: 1 }}
            variant='contained'
          >
            Save
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
