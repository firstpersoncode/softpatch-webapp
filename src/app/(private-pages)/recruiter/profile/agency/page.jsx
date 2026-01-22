'use client';

import {
  Button,
  Grid,
  Stack,
  TextField,
  Typography,
  Container,
  Skeleton,
  Alert,
} from '@mui/material';
import { Business, GitHub, Info } from '@mui/icons-material';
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
import { useUpdateAgency } from '@/app/api/recruiter/agency';
import Link from 'next/link';

export default function Profile() {
  const { enqueueSnackbar } = useSnackbar();
  const [submitting, setSubmitting] = useState(false);

  const saveProfile = useUpdateAgency();
  const {
    session: { createCheckSession, user },
  } = useGlobalProvider();
  const {
    entity: { data: entity, query: entityQuery },
  } = useRecruiterProvider();
  const router = useRouter();

  const agency = useMemo(() => entity?.agency || null, [entity?.agency]);
  const profile = useMemo(() => agency?.profile || null, [agency?.profile]);

  const isOwner = useMemo(() => {
    return agency?.member?.role === 'owner';
  }, [agency]);

  const [form, setForm] = useState({
    agency_name: '',
    agency_website: '',
    agency_email: '',
    agency_address: '',
    agency_country: '',
  });

  const [errors, setErrors] = useState({});

  const handleBack = useCallback(() => {
    router.replace('/recruiter/home');
  }, [router]);

  const validation = useCallback(() => {
    const errs = {};

    if (!form.agency_name || form.agency_name.trim() === '') {
      errs.agency_name = 'Required';
    }

    if (!form.agency_email || form.agency_email.trim() === '') {
      errs.agency_email = 'Required';
    } else if (!validateEmail(form.agency_email.trim())) {
      errs.agency_email = 'Invalid email address';
    }

    if (form.agency_website && form.agency_website.trim() !== '') {
      try {
        new URL(form.agency_website.trim());
      } catch (e) {
        errs.agency_website = 'Invalid URL';
      }
    }

    if (!form.agency_country || form.agency_country.trim() === '') {
      errs.agency_country = 'Required';
    }

    setErrors(errs);

    return Object.keys(errs).length === 0;
  }, [form]);

  const onSubmit = useCallback(async () => {
    if (!validation() || !agency?.id || !isOwner) {
      return;
    }

    try {
      setSubmitting(true);
      await saveProfile.mutateAsync({
        id: agency.id,
        name: form.agency_name.trim(),
        website: form.agency_website ? form.agency_website.trim() : '',
        email: form.agency_email.trim(),
        address: form.agency_address ? form.agency_address.trim() : '',
        country: form.agency_country.trim(),
      });
      enqueueSnackbar('Agency Profile updated successfully', {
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
  }, [enqueueSnackbar, agency?.id, isOwner, form, handleBack, saveProfile, validation]);

  useEffect(() => {
    if (!user) return;
    setForm((prev) => ({
      ...prev,
      agency_name: profile?.name || '',
      agency_website: profile?.website || '',
      agency_email: profile?.email || '',
      agency_address: profile?.address || '',
      agency_country: profile?.country || '',
    }));
  }, [profile, user]);

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'recruiter',
      header: {
        title: 'Welcome Back!',
        content: 'Please sign in to continue updating your agency profile.',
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
        actions={
          <Stack direction='row' alignItems='center' gap={1}>
            {isOwner && (
              <Button
                variant='outlined'
                LinkComponent={Link}
                href='/recruiter/profile/agency/github'
                sx={{ textTransform: 'none' }}
                startIcon={<GitHub />}
              >
                Github API Integration
              </Button>
            )}
          </Stack>
        }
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
          {profile
            ? 'Update Your Agency Profile'
            : 'Create Your Agency Profile'}
        </Typography>
      </Stack>

      {!isOwner && (
        <Alert severity='warning' sx={{ mb: 4 }}>
          Only agency owners can update the agency profile information.
        </Alert>
      )}
      <FormSection
        title='Agency Information'
        icon={<Business color='primary' fontSize='small' />}
      >
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Agency Name' required>
              {!entity || entityQuery.status === 'pending' ? (
                <Skeleton variant='rectangular' sx={{ height: 40 }} />
              ) : (
                <TextField
                  disabled={!isOwner}
                  id='agency_name'
                  name='agency_name'
                  fullWidth
                  size='small'
                  placeholder='Enter your agency name'
                  value={form.agency_name}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      agency_name: e.target.value,
                    }));
                    setErrors((prev) => ({
                      ...prev,
                      agency_name: undefined,
                    }));
                  }}
                  error={Boolean(errors.agency_name)}
                  helperText={errors.agency_name}
                />
              )}
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Agency Website'>
              {!entity || entityQuery.status === 'pending' ? (
                <Skeleton variant='rectangular' sx={{ height: 40 }} />
              ) : (
                <TextField
                  disabled={!isOwner}
                  id='agency_website'
                  name='agency_website'
                  fullWidth
                  size='small'
                  placeholder='Enter your agency website'
                  value={form.agency_website}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      agency_website: e.target.value,
                    }));
                    setErrors((prev) => ({
                      ...prev,
                      agency_website: undefined,
                    }));
                  }}
                  error={Boolean(errors.agency_website)}
                  helperText={errors.agency_website}
                />
              )}
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Agency Email' required>
              {!entity || entityQuery.status === 'pending' ? (
                <Skeleton variant='rectangular' sx={{ height: 40 }} />
              ) : (
                <TextField
                  disabled={!isOwner}
                  id='agency_email'
                  name='agency_email'
                  type='email'
                  fullWidth
                  size='small'
                  placeholder='Enter your agency email'
                  value={form.agency_email}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      agency_email: e.target.value,
                    }));
                    setErrors((prev) => ({
                      ...prev,
                      agency_email: undefined,
                    }));
                  }}
                  error={Boolean(errors.agency_email)}
                  helperText={errors.agency_email}
                />
              )}
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Agency Country' required>
              {!entity || entityQuery.status === 'pending' ? (
                <Skeleton variant='rectangular' sx={{ height: 40 }} />
              ) : (
                <CountrySelect
                  disabled={!isOwner}
                  id='agency_country'
                  name='agency_country'
                  textFieldProps={{
                    id: 'agency_country',
                    name: 'agency_country',
                  }}
                  fullWidth
                  size='small'
                  placeholder='Select your agency country'
                  value={form.agency_country}
                  onChange={(_, v) => {
                    setForm((prev) => ({ ...prev, agency_country: v.label }));
                    setErrors((prev) => ({
                      ...prev,
                      agency_country: undefined,
                    }));
                  }}
                  error={Boolean(errors.agency_country)}
                  helperText={errors.agency_country}
                />
              )}
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <LabeledInput label='Agency Address'>
              {!entity || entityQuery.status === 'pending' ? (
                <Skeleton variant='rectangular' sx={{ height: 40 }} />
              ) : (
                <TextField
                  disabled={!isOwner}
                  id='agency_address'
                  name='agency_address'
                  fullWidth
                  multiline
                  minRows={3}
                  size='small'
                  placeholder='Enter your agency address'
                  value={form.agency_address}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      agency_address: e.target.value,
                    }));
                    setErrors((prev) => ({
                      ...prev,
                      agency_address: undefined,
                    }));
                  }}
                  error={Boolean(errors.agency_address)}
                  helperText={errors.agency_address}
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
          disabled={
            submitting ||
            !entity ||
            entityQuery.status === 'pending' ||
            !isOwner
          }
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
