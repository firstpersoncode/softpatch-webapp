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
import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import { useRouter } from 'next/navigation';
import CountrySelect from '@/app/components/CountrySelect';
import FormSection from '@/app/components/FormSection';
import LabeledInput from '@/app/components/LabeledInput';
import Header from '@/app/components/Header';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import { validateEmail } from '@/app/utils/helpers';
import { useUpdateCompany } from '@/app/api/recruiter/company';

export default function Profile() {
  const { enqueueSnackbar } = useSnackbar();
  const [submitting, setSubmitting] = useState(false);

  const saveProfile = useUpdateCompany();
  const {
    session: { createCheckSession, user },
  } = useGlobalProvider();
  const {
    entity: { data: entity, query: entityQuery },
  } = useRecruiterProvider();
  const router = useRouter();

  const company = useMemo(() => entity?.company || null, [entity?.company]);
  const profile = useMemo(() => company?.profile || null, [company?.profile]);

  const [form, setForm] = useState({
    company_name: '',
    company_website: '',
    company_email: '',
    company_address: '',
    company_country: '',
  });

  const [errors, setErrors] = useState({});

  const handleBack = useCallback(() => {
    router.replace('/recruiter/home');
  }, [router]);

  const validation = useCallback(() => {
    const errs = {};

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
        ...(company?.id ? { id: company.id } : {}),
        name: form.company_name.trim(),
        website: form.company_website ? form.company_website.trim() : '',
        email: form.company_email.trim(),
        address: form.company_address ? form.company_address.trim() : '',
        country: form.company_country.trim(),
      });
      enqueueSnackbar('Company Profile updated successfully', {
        variant: 'success',
      });
      handleBack();
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.data?.message || err.message || err;
      // enqueueSnackbar(errorMessage, { variant: 'error' });
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [enqueueSnackbar, company?.id, form, handleBack, saveProfile, validation]);

  useEffect(() => {
    if (!user) return;
    setForm((prev) => ({
      ...prev,
      company_name: profile?.name || '',
      company_website: profile?.website || '',
      company_email: profile?.email || '',
      company_address: profile?.address || '',
      company_country: profile?.country || '',
    }));
  }, [profile, user]);

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'recruiter',
      header: {
        title: 'Welcome Back!',
        content: 'Please sign in to continue updating your company profile.',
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
        logoHref='/recruiter/home'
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
          {profile ? 'Update Your Company Profile' : 'Create Your Company Profile'}
        </Typography>
      </Stack>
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
