'use client';

import { useSnackbar } from 'notistack';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSaveGithub } from '@/app/api/recruiter/agency';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import { useRouter } from 'next/navigation';
import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import {
  Alert,
  Box,
  Button,
  Container,
  DialogContent,
  Divider,
  Grid,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import Header from '@/app/components/Header';
import FormSection from '@/app/components/FormSection';
import { GitHub } from '@mui/icons-material';
import LabeledInput from '@/app/components/LabeledInput';
import Image from 'next/image';
import Link from 'next/link';
import Dialog from '@/app/components/Dialog';
import { signInGithub } from '@/app/api/session';

export default function AgencyGitHubPage() {
  const { enqueueSnackbar } = useSnackbar();
  const [submitting, setSubmitting] = useState(false);
  const [openHelpOne, setOpenHelpOne] = useState(false);
  const [openHelpTwo, setOpenHelpTwo] = useState(false);

  const {
    session: { user, createCheckSession },
  } = useGlobalProvider();
  const {
    entity: { data: entity, query: entityQuery },
  } = useRecruiterProvider();

  const router = useRouter();

  const agency = useMemo(() => {
    return entity?.agency || null;
  }, [entity]);

  const saveGithub = useSaveGithub();

  const isOwner = useMemo(() => {
    return agency?.member?.role === 'owner';
  }, [agency]);

  const [form, setForm] = useState({
    github_org_slug: '',
    github_access_token: '',
  });

  const [errors, setErrors] = useState({});

  const handleBack = useCallback(() => {
    router.replace('/recruiter/profile/agency');
  }, [router]);

  const validation = useCallback(() => {
    const errs = {};

    if (!form.github_org_slug || form.github_org_slug.trim() === '') {
      errs.github_org_slug = 'Required';
    }

    if (!form.github_access_token || form.github_access_token.trim() === '') {
      errs.github_access_token = 'Required';
    }

    setErrors(errs);

    return Object.keys(errs).length === 0;
  }, [form]);

  const onSubmit = useCallback(async () => {
    if (!validation() || !isOwner) {
      return;
    }

    try {
      setSubmitting(true);
      await saveGithub.mutateAsync({
        github_org_slug: form.github_org_slug.trim(),
        github_access_token: form.github_access_token.trim(),
      });
      enqueueSnackbar('Github API integration updated successfully', {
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
  }, [
    validation,
    isOwner,
    saveGithub,
    form.github_org_slug,
    form.github_access_token,
    enqueueSnackbar,
    handleBack,
  ]);

  useEffect(() => {
    if (!agency) return;
    setForm((prev) => ({
      ...prev,
      github_org_slug: agency.github_org_slug || '',
      github_access_token: agency.github_access_token || '',
    }));
  }, [agency]);

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'recruiter',
      header: {
        title: 'Welcome Back!',
        content:
          'Please sign in to continue updating your agency GitHub integration.',
      },
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  useEffect(() => {
    if (saveGithub.error) {
      const serviceError = saveGithub.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      if (submitting) setSubmitting(false);
    }
  }, [saveGithub.error, submitting, enqueueSnackbar]);

  if (!!user && !user.github_username) {
    return (
      <Container maxWidth='md' sx={{ pb: 4 }}>
        <Header onBack={handleBack} logoHref='/recruiter/profile/agency' />
        <Box sx={{ textAlign: 'center', my: 10 }}>
          <Typography variant='h6' sx={{ mb: 2 }}>
            GitHub Authorization Required
          </Typography>
          <Typography sx={{ mb: 3 }}>
            Please authorize your GitHub account first before setting up the
            integration.
          </Typography>
          <Button
            variant='contained'
            sx={{
              px: 3,
              py: 1,
              textTransform: 'none',
              bgcolor: '#292d30',
              '&:hover': { bgcolor: '#1f2224' },
            }}
            onClick={() => signInGithub('recruiter')}
            startIcon={<GitHub />}
          >
            Authorize GitHub
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <>
      <Container maxWidth='md' sx={{ pb: 4 }}>
        <Header onBack={handleBack} logoHref='/recruiter/profile/agency' />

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
            Github API Integration
          </Typography>
        </Stack>

        {!isOwner && (
          <Alert severity='warning' sx={{ mb: 4 }}>
            Only agency owners can update the Github API information.
          </Alert>
        )}
        <FormSection
          title='Github API Integration'
          icon={<GitHub color='primary' fontSize='small' />}
        >
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 12 }}>
              <LabeledInput label='Github Organization Slug' required>
                {!entity || entityQuery.status === 'pending' ? (
                  <Skeleton variant='rectangular' sx={{ height: 40 }} />
                ) : (
                  <TextField
                    disabled={!isOwner}
                    id='github_org_slug'
                    name='github_org_slug'
                    fullWidth
                    size='small'
                    placeholder='Enter your Github organization slug'
                    value={form.github_org_slug}
                    onChange={(e) => {
                      setForm((prev) => ({
                        ...prev,
                        github_org_slug: e.target.value,
                      }));
                      setErrors((prev) => ({
                        ...prev,
                        github_org_slug: undefined,
                      }));
                    }}
                    error={Boolean(errors.github_org_slug)}
                    helperText={
                      <>
                        {errors.github_org_slug}
                        <Button
                          onClick={() => setOpenHelpOne(true)}
                          sx={{
                            textTransform: 'none',
                            display: 'block',
                          }}
                        >
                          How to find your organization slug?
                        </Button>
                      </>
                    }
                  />
                )}
              </LabeledInput>
            </Grid>

            <Grid size={{ xs: 12, md: 12 }}>
              <LabeledInput label='Github Access Token' required>
                {!entity || entityQuery.status === 'pending' ? (
                  <Skeleton variant='rectangular' sx={{ height: 40 }} />
                ) : (
                  <TextField
                    disabled={!isOwner}
                    id='github_access_token'
                    name='github_access_token'
                    fullWidth
                    size='small'
                    placeholder='Enter your Github access token'
                    value={form.github_access_token}
                    onChange={(e) => {
                      setForm((prev) => ({
                        ...prev,
                        github_access_token: e.target.value,
                      }));
                      setErrors((prev) => ({
                        ...prev,
                        github_access_token: undefined,
                      }));
                    }}
                    error={Boolean(errors.github_access_token)}
                    helperText={
                      <>
                        {errors.github_access_token}
                        <Button
                          onClick={() => setOpenHelpTwo(true)}
                          sx={{
                            textTransform: 'none',
                            display: 'block',
                          }}
                        >
                          How to find your access token?
                        </Button>
                      </>
                    }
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

      <Dialog
        id='help-one'
        open={openHelpOne}
        onClose={() => setOpenHelpOne(false)}
      >
        <DialogContent>
          <Typography variant='body2' sx={{ mt: 3 }}>
            Follow these steps to create a GitHub organization and find your
            organization slug:
          </Typography>
          <Alert severity='info' sx={{ mt: 2 }}>
            <Typography variant='body2'>
              The organization slug is typically the name you choose for your
              organization during setup and can be found in the URL of your
              organization&apos;s GitHub page (e.g., for
              https://github.com/your-organization, the slug is
              &quot;your-organization&quot;).
            </Typography>
          </Alert>
          <Stack component='ol' sx={{ pl: 4, mt: 2 }} gap={2}>
            <li>
              <Stack gap={2}>
                <Typography variant='body2'>
                  Log in to your GitHub account and navigate to{' '}
                  <Link
                    href='https://github.com/settings/organizations'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <Button sx={{ textTransform: 'none' }} variant='text'>
                      https://github.com/settings/organizations
                    </Button>
                  </Link>
                  .
                </Typography>
                <Image
                  src='/images/github/github_step_1.png'
                  alt='GitHub Organization Settings'
                  width={200}
                  height={200}
                />
              </Stack>
            </li>
            <li>
              <Stack gap={2}>
                <Typography variant='body2'>
                  Click on &quot;New Organization&quot; and follow the prompts
                  to create your organization.
                </Typography>
                <Image
                  src='/images/github/github_step_2.png'
                  alt='Create New Organization'
                  width={200}
                  height={60}
                />
                <Image
                  src='/images/github/github_step_0.png'
                  alt='GitHub Organization Settings'
                  width={400}
                  height={400}
                />
              </Stack>
            </li>
            <li>
              <Stack gap={2}>
                <Typography variant='body2'>
                  Once you have created your organization, copy the organization
                  slug from the URL of your organization&apos;s GitHub page.
                </Typography>
                <Image
                  src='/images/github/github_step_3.png'
                  alt='GitHub Organization Slug'
                  width={400}
                  height={60}
                />
              </Stack>
            </li>
          </Stack>
        </DialogContent>
      </Dialog>

      <Dialog
        id='help-two'
        open={openHelpTwo}
        onClose={() => setOpenHelpTwo(false)}
      >
        <DialogContent>
          <Typography variant='body2' sx={{ mt: 3 }}>
            Follow these steps to create a GitHub access token:
          </Typography>
          <Alert severity='info' sx={{ mt: 2 }}>
            <Typography variant='body2'>
              Make sure to grant the token the necessary permissions to access
              your organization&apos;s repositories. And be sure to copy the
              token immediately after creation, as you won&apos;t be able to
              view it again for security reasons.
            </Typography>
          </Alert>
          <Stack component='ol' sx={{ pl: 4, mt: 2 }} gap={2}>
            <li>
              <Stack gap={2}>
                <Typography variant='body2'>
                  Log in to your GitHub account and navigate to{' '}
                  <Link
                    href='https://github.com/settings/profile'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <Button sx={{ textTransform: 'none' }} variant='text'>
                      https://github.com/settings/profile
                    </Button>
                  </Link>
                  .
                </Typography>
                <Image
                  src='/images/github/github_step_4.png'
                  alt='GitHub Token Settings'
                  width={200}
                  height={200}
                />
              </Stack>
            </li>
            <li>
              <Stack gap={2}>
                <Typography variant='body2'>
                  In the left sidebar, click on &quot;Developer settings&quot;,
                  then select &quot;Personal access tokens&quot; and click on
                  &quot;Tokens (classic)&quot;.
                </Typography>
                <Image
                  src='/images/github/github_step_5.png'
                  alt='GitHub Developer Settings'
                  width={200}
                  height={180}
                />
                <Image
                  src='/images/github/github_step_6.png'
                  alt='GitHub Developer Settings'
                  width={200}
                  height={130}
                />
              </Stack>
            </li>
            <li>
              <Stack gap={2}>
                <Typography variant='body2'>
                  Click on &quot;Generate new token&quot; and follow the prompts
                  to create your access token.
                </Typography>
                <Image
                  src='/images/github/github_step_7.png'
                  alt='Generate New Token'
                  width={200}
                  height={100}
                />
                <Image
                  src='/images/github/github_step_8.png'
                  alt='GitHub Access Token'
                  width={400}
                  height={400}
                />
              </Stack>
            </li>
            <li>
              <Stack gap={2}>
                <Typography variant='body2'>
                  After generating the token, make sure to copy it immediately
                  as you won&apos;t be able to view it again.
                </Typography>
                <Image
                  src='/images/github/github_step_9.png'
                  alt='GitHub Access Token'
                  width={400}
                  height={40}
                />
              </Stack>
            </li>
          </Stack>
        </DialogContent>
      </Dialog>
    </>
  );
}
