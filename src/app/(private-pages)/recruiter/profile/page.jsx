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
import { Info } from '@mui/icons-material';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSnackbar } from 'notistack';
import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import { useRouter } from 'next/navigation';
import { useSaveProfile } from '@/app/api/recruiter/profile';
import FormSection from '@/app/components/FormSection';
import LabeledInput from '@/app/components/LabeledInput';
import Header from '@/app/components/Header';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import { validateEmail } from '@/app/utils/helpers';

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

  const [form, setForm] = useState({
    name: '',
    title: '',
    contact_email: '',
  });

  const [errors, setErrors] = useState({});

  const handleBack = useCallback(() => {
    router.replace('/recruiter/home');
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
      });
      enqueueSnackbar('Profile updated successfully', { variant: 'success' });
      handleBack();
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.data?.message || err.message || err;
      // enqueueSnackbar(errorMessage, { variant: 'error' });
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [enqueueSnackbar, form, handleBack, saveProfile, validation]);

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
    }));
  }, [profile, user]);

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
