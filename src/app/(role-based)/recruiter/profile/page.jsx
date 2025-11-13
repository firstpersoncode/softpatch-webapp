'use client';

import {
  Button,
  Grid,
  Stack,
  TextField,
  Typography,
  Container,
  Skeleton,
} from '@mui/material';
import { Business, Info } from '@mui/icons-material';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSnackbar } from 'notistack';
import { useGlobalProvider } from '@/providers/GlobalProvider';
import { useRouter } from 'next/navigation';
import CountrySelect from '@/components/CountrySelect';
import { useSaveProfile } from '@/services/recruiter/profile';
import FormSection from '@/components/FormSection';
import LabeledInput from '@/components/LabeledInput';
import Header from '@/components/Header';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';
import { validateEmail } from '@/utils/helpers';

export default function Profile() {
  const { enqueueSnackbar } = useSnackbar();
  const [submitting, setSubmitting] = useState(false);

  const saveProfile = useSaveProfile();
  const {
    session: { createCheckSession, user },
  } = useGlobalProvider();
  const {
    entity: { data: entity, query: entityQuery },
  } = useRecruiterProvider();
  const router = useRouter();

  const profile = useMemo(() => entity?.profile || null, [entity?.profile]);
  const company = useMemo(() => entity?.company || null, [entity?.company]);

  const [form, setForm] = useState({
    name: '',
    title: '',
    contact_email: '',
    company_name: '',
    company_website: '',
    company_email: '',
    company_address: '',
    company_country: '',
  });

  const [errors, setErrors] = useState({});

  const handleBack = useCallback(() => {
    router.replace('/recruiter');
  }, [router]);

  const validation = useCallback(() => {
    const errs = {};

    if (!form.name || form.name.trim() === '') {
      errs.name = 'Required';
    }

    if (!form.contact_email || form.contact_email.trim() === '') {
      errs.contact_email = 'Required';
    } else if (!validateEmail(form.contact_email.trim())) {
      errs.contact_email = 'Invalid email address';
    }

    if (!form.company_name || form.company_name.trim() === '') {
      errs.company_name = 'Required';
    }

    if (!form.company_email || form.company_email.trim() === '') {
      errs.company_email = 'Required';
    } else if (!validateEmail(form.company_email.trim())) {
      errs.company_email = 'Invalid email address';
    }

    if (form.company_website && form.company_website.trim() !== '') {
      try {
        // eslint-disable-next-line no-new
        new URL(form.company_website.trim());
      } catch (e) {
        errs.company_website = 'Invalid URL';
      }
    }

    if (!form.company_country || form.company_country.trim() === '') {
      errs.company_country = 'Required';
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
        title: form.title ? form.title.trim() : '',
        contact_email: form.contact_email.trim(),
        company: {
          ...(company?.id ? { id: company.id } : {}),
          name: form.company_name.trim(),
          website: form.company_website ? form.company_website.trim() : '',
          email: form.company_email.trim(),
          address: form.company_address ? form.company_address.trim() : '',
          country: form.company_country.trim(),
        },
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
  }, [enqueueSnackbar, company?.id, form, handleBack, saveProfile, validation]);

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
    if (!user) return;
    setForm((prev) => ({
      ...prev,
      ...(profile
        ? {
            name: profile.name || '',
            title: profile.title || '',
          }
        : {}),
      contact_email: profile?.contact_email
        ? profile.contact_email
        : user.email || '',
      ...(company
        ? {
            company_name: company.name || '',
            company_website: company.website || '',
            company_email: company.email || '',
            company_address: company.address || '',
            company_country: company.country || '',
          }
        : {}),
    }));
  }, [company, profile, user]);

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'recruiter',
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
    <Container maxWidth='md' sx={{ pb: 4 }}>
      <Header
        onBack={handleBack}
        logoHref='/recruiter'
        // actions={<ProfileMenu disabled={submitting} />}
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
              {!entity || entityQuery.status === 'pending' ? (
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
            <LabeledInput label='Title'>
              {!entity || entityQuery.status === 'pending' ? (
                <Skeleton variant='rectangular' sx={{ height: 40 }} />
              ) : (
                <TextField
                  id='title'
                  name='title'
                  fullWidth
                  size='small'
                  placeholder='Enter your current title'
                  value={form.title}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      title: e.target.value,
                    }));
                    setErrors((prev) => ({ ...prev, title: undefined }));
                  }}
                  error={Boolean(errors.title)}
                  helperText={errors.title}
                />
              )}
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Contact Email' required>
              {!entity || entityQuery.status === 'pending' ? (
                <Skeleton variant='rectangular' sx={{ height: 40 }} />
              ) : (
                <TextField
                  id='contact_email'
                  name='contact_email'
                  type='email'
                  fullWidth
                  size='small'
                  placeholder='Enter your contact email'
                  value={form.contact_email}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      contact_email: e.target.value,
                    }));
                    setErrors((prev) => ({
                      ...prev,
                      contact_email: undefined,
                    }));
                  }}
                  error={Boolean(errors.contact_email)}
                  helperText={errors.contact_email}
                />
              )}
            </LabeledInput>
          </Grid>
        </Grid>
      </FormSection>

      <FormSection
        title='Company Information'
        icon={<Business color='primary' fontSize='small' />}
      >
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Company Name' required>
              {!entity || entityQuery.status === 'pending' ? (
                <Skeleton variant='rectangular' sx={{ height: 40 }} />
              ) : (
                <TextField
                  id='company_name'
                  name='company_name'
                  fullWidth
                  size='small'
                  placeholder='Enter your company name'
                  value={form.company_name}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      company_name: e.target.value,
                    }));
                    setErrors((prev) => ({
                      ...prev,
                      company_name: undefined,
                    }));
                  }}
                  error={Boolean(errors.company_name)}
                  helperText={errors.company_name}
                />
              )}
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Company Website'>
              {!entity || entityQuery.status === 'pending' ? (
                <Skeleton variant='rectangular' sx={{ height: 40 }} />
              ) : (
                <TextField
                  id='company_website'
                  name='company_website'
                  fullWidth
                  size='small'
                  placeholder='Enter your company website'
                  value={form.company_website}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      company_website: e.target.value,
                    }));
                    setErrors((prev) => ({
                      ...prev,
                      company_website: undefined,
                    }));
                  }}
                  error={Boolean(errors.company_website)}
                  helperText={errors.company_website}
                />
              )}
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Company Email' required>
              {!entity || entityQuery.status === 'pending' ? (
                <Skeleton variant='rectangular' sx={{ height: 40 }} />
              ) : (
                <TextField
                  id='company_email'
                  name='company_email'
                  type='email'
                  fullWidth
                  size='small'
                  placeholder='Enter your company email'
                  value={form.company_email}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      company_email: e.target.value,
                    }));
                    setErrors((prev) => ({
                      ...prev,
                      company_email: undefined,
                    }));
                  }}
                  error={Boolean(errors.company_email)}
                  helperText={errors.company_email}
                />
              )}
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Company Country' required>
              {!entity || entityQuery.status === 'pending' ? (
                <Skeleton variant='rectangular' sx={{ height: 40 }} />
              ) : (
                <CountrySelect
                  id='company_country'
                  name='company_country'
                  textFieldProps={{
                    id: 'company_country',
                    name: 'company_country',
                  }}
                  fullWidth
                  size='small'
                  placeholder='Select your company country'
                  value={form.company_country}
                  onChange={(_, v) => {
                    setForm((prev) => ({ ...prev, company_country: v.label }));
                    setErrors((prev) => ({
                      ...prev,
                      company_country: undefined,
                    }));
                  }}
                  error={Boolean(errors.company_country)}
                  helperText={errors.company_country}
                />
              )}
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <LabeledInput label='Company Address'>
              {!entity || entityQuery.status === 'pending' ? (
                <Skeleton variant='rectangular' sx={{ height: 40 }} />
              ) : (
                <TextField
                  id='company_address'
                  name='company_address'
                  fullWidth
                  multiline
                  minRows={3}
                  size='small'
                  placeholder='Enter your company address'
                  value={form.company_address}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      company_address: e.target.value,
                    }));
                    setErrors((prev) => ({
                      ...prev,
                      company_address: undefined,
                    }));
                  }}
                  error={Boolean(errors.company_address)}
                  helperText={errors.company_address}
                />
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
          disabled={submitting || !entity || entityQuery.status === 'pending'}
          onClick={onSubmit}
          sx={{ px: 3, py: 1 }}
          variant='contained'
        >
          Save
        </Button>
      </Stack>
    </Container>
  );
}
