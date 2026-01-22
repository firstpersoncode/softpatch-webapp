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
  IconButton,
} from '@mui/material';
import {
  AttachFile,
  Close,
  GitHub,
  InsertDriveFileOutlined,
} from '@mui/icons-material';
import Link from 'next/link';

import FrameworkSelect from '@/app/components/FrameworkSelect';
import FormSection from '@/app/components/FormSection';
import LabeledInput from '@/app/components/LabeledInput';
import Header from '@/app/components/Header';
import dynamic from 'next/dynamic';
import { useUpdateAssessment } from '@/app/api/recruiter/assessment';
import { useSnackbar } from 'notistack';
import { useRouter, useParams } from 'next/navigation';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import LabelSelect from '@/app/components/LabelSelect';
import {
  ASSESSMENT_DEFAULT_PREREQUISITES,
  ASSESSMENT_LEVELS,
} from '@/app/utils/constants';
import { signInGithub } from '@/app/api/session';

const RichTextField = dynamic(() => import('@/app/components/RichTextField'), {
  ssr: false,
});

export default function EditAssessmentPage() {
  const { enqueueSnackbar } = useSnackbar();
  const [submitting, setSubmitting] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [form, setForm] = useState({
    title: '',
    prerequisites: ASSESSMENT_DEFAULT_PREREQUISITES,
    description: '',
    level: '',
    min_score: '',
    frameworks: [],
    labels: [],
    file: null,
  });

  const [errors, setErrors] = useState({});
  const prerequisitesRef = useRef();
  const descriptionRef = useRef();
  const router = useRouter();
  const params = useParams();
  const updateAssessment = useUpdateAssessment();

  const {
    entity: { data: entity },
    assessment: {
      assessmentDetails: {
        data: assessmentDetails,
        query: assessmentDetailsQuery,
      },
      setSelectedAssessment,
      setIsReady,
    },
  } = useRecruiterProvider();

  const {
    session: { user, createCheckSession },
  } = useGlobalProvider();

  const repoLink = useMemo(() => {
    if (!assessmentDetails?.repository) return '';
    return assessmentDetails.repository.html_url;
  }, [assessmentDetails]);

  const fileLink = useMemo(() => {
    if (!form.file) return '#';
    if (form.file.location) return form.file.location;
    return URL.createObjectURL(form.file);
  }, [form.file]);

  const existingFile = useMemo(() => {
    return assessmentDetails?.files?.[0] || null;
  }, [assessmentDetails]);

  function handleChange(name, value) {
    setForm((s) => ({ ...s, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  }

  const handleBack = useCallback(() => {
    router.replace('/recruiter/assessment');
  }, [router]);

  const validation = useCallback(() => {
    const e = {};

    if (!form.title.trim()) {
      e.title = 'Title is required';
    }

    if (!form.prerequisites.trim()) {
      e.prerequisites = 'Prerequisites is required';
    }

    if (!form.description.trim()) {
      e.description = 'Description is required';
    }

    if (!form.level) {
      e.level = 'Level is required';
    }

    if (form.min_score !== '' && form.min_score !== null) {
      const score = Number(form.min_score);
      if (Number.isNaN(score)) {
        e.min_score = 'Must be a valid number';
      } else if (score < 1 || score > 100) {
        e.min_score = 'Must be between 1 and 100';
      }
    }

    if (!form.frameworks || form.frameworks.length === 0) {
      e.frameworks = 'At least one framework is required';
    }

    if (form.file && form.file.size) {
      if (form.file.size > 5 * 1024 * 1024) {
        e.file = 'File must be less than 5MB';
      } else if (form.file.type && form.file.type !== 'application/pdf') {
        e.file = 'File must be a PDF';
      }
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  }, [form]);

  const onSubmit = useCallback(async () => {
    if (!validation()) {
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        id: params.id,
        title: form.title.trim(),
        prerequisites: form.prerequisites.trim(),
        description: form.description.trim(),
        level: form.level,
        min_score: form.min_score ? Number(form.min_score) : null,
        frameworks: form.frameworks,
        labels: form.labels,
        file: form.file,
      };

      await updateAssessment.mutateAsync(payload);
      enqueueSnackbar('Assessment updated successfully', {
        variant: 'success',
      });
      handleBack();
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.data?.message || err.message || err;
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [
    validation,
    updateAssessment,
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
        content: 'Please sign in to continue editing the assessment.',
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

  // Set the selected assessment ID when component mounts
  useEffect(() => {
    if (params.id) {
      setSelectedAssessment(params.id);
    }

    return () => {
      setSelectedAssessment(null);
      setIsInitialized(false);
    };
  }, [params.id, setSelectedAssessment]);

  // Prefill form when assessment data is loaded
  useEffect(() => {
    if (assessmentDetails && !isInitialized) {
      setForm({
        title: assessmentDetails.title || '',
        prerequisites: assessmentDetails.prerequisites || '',
        description: assessmentDetails.description || '',
        level: assessmentDetails.level || '',
        min_score: assessmentDetails.min_score || '',
        frameworks: assessmentDetails.frameworks || [],
        labels: assessmentDetails.labels || [],
        file: existingFile || null,
      });
      setIsInitialized(true);
    }
  }, [assessmentDetails, existingFile, isInitialized]);

  useEffect(() => {
    if (updateAssessment.error) {
      const serviceError = updateAssessment.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      if (submitting) setSubmitting(false);
    }
  }, [updateAssessment.error, submitting, enqueueSnackbar]);

  if (!user?.github_username) {
    return (
      <Container maxWidth='md' sx={{ pb: 4 }}>
        <Header logoHref='/recruiter/home' onBack={handleBack} />
        <Box sx={{ textAlign: 'center', my: 10 }}>
          <Typography variant='h6' sx={{ mb: 2 }}>
            GitHub Authorization Required
          </Typography>
          <Typography sx={{ mb: 3 }}>
            Please authorize your GitHub account first before creating
            assessments.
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

  if (!entity?.agency?.github_org_slug) {
    return (
      <Container maxWidth='md' sx={{ pb: 4 }}>
        <Header logoHref='/recruiter/home' onBack={handleBack} />
        <Box sx={{ textAlign: 'center', my: 10 }}>
          <Typography variant='h6' sx={{ mb: 2 }}>
            GitHub Organization Required
          </Typography>
          <Typography sx={{ mb: 3 }}>
            Please configure your agency&apos;s GitHub organization before
            creating assessments.
          </Typography>
          <Typography variant='caption' color='grey.600'>
            If you are not an administrator, please contact your agency&apos;s
            administrator to configure the GitHub organization.
          </Typography>
        </Box>
      </Container>
    );
  }

  // Show loading state while fetching assessment details
  if (!(assessmentDetailsQuery.status !== 'pending' && isInitialized)) {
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

  // Show error state if failed to load assessment details
  if (assessmentDetailsQuery.error) {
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
            Failed to load assessment details. Please try again.
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth='md' sx={{ pb: 4 }}>
      <Header logoHref='/recruiter/home' onBack={handleBack} />
      <Stack
        spacing={4}
        sx={{ my: 3 }}
        direction='row'
        alignItems='flex-end'
        justifyContent='space-between'
      >
        <Typography
          variant='h5'
          fontWeight='600'
          sx={{ fontSize: '1.25rem', textAlign: 'left' }}
        >
          Edit Assessment
        </Typography>
        {repoLink && (
          <Box>
            <Typography variant='body2'>Repository Link:</Typography>
            <Link href={repoLink} target='_blank' rel='noopener noreferrer'>
              <Typography
                variant='caption'
                sx={{
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  color: 'primary.main',
                }}
              >
                {repoLink}
              </Typography>
            </Link>
          </Box>
        )}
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
                placeholder='Enter assessment title'
                value={form.title}
                onChange={(e) => handleChange('title', e.target.value)}
                error={Boolean(errors.title)}
                helperText={errors.title}
              />
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Level' required>
              <TextField
                select
                fullWidth
                size='small'
                value={form.level}
                onChange={(e) => handleChange('level', e.target.value)}
                error={Boolean(errors.level)}
                helperText={errors.level}
                placeholder='Select difficulty level'
              >
                {ASSESSMENT_LEVELS.map((level) => (
                  <MenuItem key={level} value={level}>
                    {level}
                  </MenuItem>
                ))}
              </TextField>
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Grid container>
              <Grid size={{ xs: 9.5 }}>
                <LabeledInput label='Prerequisites' required>
                  <RichTextField
                    ref={prerequisitesRef}
                    value={form.prerequisites}
                    onChange={(v) => handleChange('prerequisites', v)}
                    error={Boolean(errors.prerequisites)}
                    helperText={
                      errors.prerequisites ||
                      'Detailed prerequisites of the assessment'
                    }
                  />
                </LabeledInput>
              </Grid>
              <Grid size={{ xs: 2.5 }}>
                <Box sx={{ bgcolor: 'grey.100', p: 2, mt: 3, borderRadius: 1 }}>
                  <Typography variant='body2' sx={{ mb: 2 }}>
                    Variables
                  </Typography>
                  <Stack gap={1}>
                    <Stack>
                      <Typography sx={{ fontWeight: 600 }} variant='body2'>
                        {'{{candidate_email}}'}
                      </Typography>
                      <Typography variant='caption'>
                        Candidate&apos;s registered email address
                      </Typography>
                    </Stack>
                    <Stack>
                      <Typography sx={{ fontWeight: 600 }} variant='body2'>
                        {'{{repository_https}}'}
                      </Typography>
                      <Typography variant='caption'>
                        HTTPS Git repository link
                      </Typography>
                    </Stack>
                    <Stack>
                      <Typography sx={{ fontWeight: 600 }} variant='body2'>
                        {'{{repository_ssh}}'}
                      </Typography>
                      <Typography variant='caption'>
                        SSH Git repository link
                      </Typography>
                    </Stack>
                  </Stack>
                </Box>
              </Grid>
            </Grid>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <LabeledInput label='Description' required>
              <RichTextField
                ref={descriptionRef}
                value={form.description}
                onChange={(v) => handleChange('description', v)}
                error={Boolean(errors.description)}
                helperText={
                  errors.description || 'Detailed description of the assessment'
                }
              />
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput
              label='Minimum Score'
              tooltip='Optional minimum passing score (1-100)'
            >
              <TextField
                id='min_score'
                name='min_score'
                fullWidth
                size='small'
                type='number'
                placeholder='e.g., 70'
                value={form.min_score}
                onChange={(e) => handleChange('min_score', e.target.value)}
                error={Boolean(errors.min_score)}
                helperText={errors.min_score}
                InputProps={{
                  inputProps: { min: 1, max: 100 },
                }}
              />
            </LabeledInput>
          </Grid>
        </Grid>
      </FormSection>

      <FormSection title='Assessment Details' icon={<></>}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Frameworks' required>
              <FrameworkSelect
                value={form.frameworks}
                onChange={(_, v) => handleChange('frameworks', v)}
                error={Boolean(errors.frameworks)}
                helperText={errors.frameworks}
              />
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <LabeledInput label='Labels'>
              <LabelSelect
                value={form.labels}
                onChange={(_, v) => handleChange('labels', v)}
                error={Boolean(errors.labels)}
                helperText={errors.labels}
              />
            </LabeledInput>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <LabeledInput
              label='Assessment File'
              tooltip='Upload assessment file (PDF format only, max size 5MB)'
            >
              <Box
                sx={{
                  border: form.file ? '1px solid' : '2px dashed',
                  borderColor: errors.file ? 'error.main' : 'grey.300',
                  borderRadius: 1,
                  py: 4,
                  px: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  bgcolor: form.file ? 'grey.100' : 'transparent',
                }}
              >
                <input
                  accept='.pdf'
                  style={{ display: 'none' }}
                  type='file'
                  id='file-input'
                  name='file'
                  onChange={(e) => {
                    handleChange('file', e.target.files?.[0] || null);
                  }}
                />
                <label htmlFor='file-input' id='file'>
                  <Button
                    variant={form.file ? 'outlined' : 'contained'}
                    component='span'
                    startIcon={<AttachFile />}
                    sx={{ textTransform: 'none' }}
                  >
                    {form.file ? 'Change File' : 'Upload File'}
                  </Button>
                </label>

                {form.file ? (
                  <Stack
                    direction='row'
                    alignItems='center'
                    spacing={1}
                    sx={{ mt: 2 }}
                  >
                    <InsertDriveFileOutlined color='action' fontSize='small' />
                    <Link
                      href={fileLink}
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
                        {form.file.name}
                        {form.file.size
                          ? ` ${(form.file.size / 1024 / 1024).toFixed(2)} MB`
                          : null}
                      </Typography>
                    </Link>
                    <IconButton
                      size='small'
                      onClick={() => {
                        handleChange('file', null);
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

                {errors.file && (
                  <Typography
                    variant='caption'
                    color='error'
                    sx={{ mt: 1, display: 'block' }}
                  >
                    {errors.file}
                  </Typography>
                )}
              </Box>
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
        <Button
          onClick={handleBack}
          variant='outlined'
          sx={{ px: 3, py: 1 }}
          disabled={submitting}
        >
          Back
        </Button>

        <Button
          disabled={submitting}
          onClick={onSubmit}
          variant='contained'
          sx={{ px: 3, py: 1 }}
        >
          Update Assessment
        </Button>
      </Stack>
    </Container>
  );
}
