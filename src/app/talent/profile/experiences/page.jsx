'use client';

import {
  Button,
  IconButton,
  Stack,
  Typography,
  Container,
  List,
  ListItem,
  ListItemText,
  Box,
  Chip,
  DialogContent,
  DialogActions,
  Dialog,
  Skeleton,
} from '@mui/material';
import {
  Add,
  BadgeOutlined,
  Delete,
  Edit,
  EditNote,
} from '@mui/icons-material';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSnackbar } from 'notistack';
import { useSession } from '@/providers/SessionProvider';
import { useRouter } from 'next/navigation';
import { useSaveExperiences } from '@/services/talent/profile';
import FormSection from '@/components/talent/profile/FormSection';
import { useTalentCommon } from '@/providers/talent/TalentCommonProvider';
import ExperienceDialog from '@/components/talent/profile/ExperienceDialog';
import Header from '@/components/talent/header';
import Link from 'next/link';
import ProfileMenu from '@/components/talent/profile/ProfileMenu';

export default function Experiences() {
  const { enqueueSnackbar } = useSnackbar();
  const [submitting, setSubmitting] = useState(false);

  const saveExperiences = useSaveExperiences();
  const { createCheckSession } = useSession();
  const { entity, entityQuery } = useTalentCommon();
  const router = useRouter();

  const experiences = useMemo(
    () => entity?.experiences || [],
    [entity?.experiences]
  );

  const [form, setForm] = useState({
    experiences: [],
  });

  const [errors, setErrors] = useState({});
  const [isEdit, setIsEdit] = useState(false);
  const [indexToBeEdited, setIndexToBeEdited] = useState(null);
  const [indexToBeDeleted, setIndexToBeDeleted] = useState(null);

  const handleBack = useCallback(() => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.replace('/talent');
    }
  }, [router]);

  const validation = useCallback(() => {
    const errs = {};

    if (!form.experiences || form.experiences.length === 0) {
      errs.experiences = 'At least one experience is required';
    }

    for (const experience of form.experiences) {
      if (!experience.title || experience.title.trim() === '') {
        errs.experiences = 'All experiences must have a title';
        break;
      }
      if (!experience.company || experience.company.trim() === '') {
        errs.experiences = 'All experiences must have a company name';
        break;
      }
      if (!experience.start_year || experience.start_year.trim() === '') {
        errs.experiences = 'All experiences must have a start year';
        break;
      }
      if (
        experience.is_current === false &&
        experience.start_year &&
        !(
          experience.end_year &&
          experience.end_year.trim() !== '' &&
          Number(experience.end_year) >= Number(experience.start_year)
        )
      ) {
        errs.experiences =
          'All experiences must have a valid end year or be marked as current';
        break;
      }
      if (
        experience.achievement &&
        experience.achievement.trim().length > 150
      ) {
        errs.experiences =
          'Experience achievements must be 150 characters or less';
        break;
      }
      if (experience.frameworks.length === 0) {
        errs.frameworks = 'Select at least one framework';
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
      await saveExperiences.mutateAsync(
        form.experiences.map((experience) => ({
          id: experience.id,
          title: experience.title.trim(),
          company: experience.company.trim(),
          start_year: experience.start_year.trim(),
          end_year: experience.is_current
            ? null
            : experience.end_year && experience.end_year.trim() !== ''
            ? experience.end_year.trim()
            : null,
          is_current: experience.is_current,
          achievement:
            experience.achievement && experience.achievement.trim() !== ''
              ? experience.achievement.trim()
              : null,
          frameworks: experience.frameworks,
        }))
      );
      enqueueSnackbar('Experiences updated successfully', {
        variant: 'success',
      });
      // handleBack();
    } catch (err) {
      const errorMessage = err.response?.data || err.data || err.message || err;
      // enqueueSnackbar(errorMessage, { variant: 'error' });
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [enqueueSnackbar, form, saveExperiences, validation]);

  useEffect(() => {
    if (!experiences || experiences.length === 0) return;
    setForm((prev) => ({
      ...prev,
      experiences: experiences
        .sort((a, b) => Number(b.start_year) - Number(a.start_year))
        .map((experience) => ({
          id: experience.id,
          title: experience.title || '',
          company: experience.company || '',
          start_year: experience.start_year || '',
          end_year: experience.end_year || '',
          is_current: experience.is_current || false,
          achievement: experience.achievement || '',
          frameworks:
            experience.frameworks && experience.frameworks.length > 0
              ? experience.frameworks
              : [],
        })),
    }));
  }, [experiences]);

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'talent',
      header: {
        title: 'Welcome Back!',
        content: 'Please sign in to update your experiences.',
      },
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  useEffect(() => {
    if (saveExperiences.error) {
      const serviceError = saveExperiences.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      if (submitting) setSubmitting(false);
    }
  }, [saveExperiences.error, submitting, enqueueSnackbar]);

  return (
    <Box sx={{ maxHeight: '100vh', overflowY: 'auto', pb: 4 }}>
      <Container maxWidth='md'>
        <Header
          actions={<ProfileMenu disabled={submitting} />}
        />
        <Typography variant='h5' fontWeight='600' sx={{ fontSize: '1.25rem', textAlign: 'center', my: 4, width: '100%' }}>
          {experiences?.length > 0
            ? 'Update Your Experience'
            : 'Create Your Experience'}
        </Typography>
        {/* Personal Information Section */}
        <FormSection
          id='experiences'
          title='Work Experience'
          icon={<BadgeOutlined color='primary' fontSize='small' />}
          action={
            <Button
              size='small'
              startIcon={<Add />}
              color='primary'
              onClick={() => {
                setIsEdit(false);
                setIndexToBeEdited(form.experiences.length + 1);
              }}
            >
              Add
            </Button>
          }
        >
          {!entity || entityQuery.isFetching ? (
            <>
              <Skeleton variant='rectangular' sx={{ height: 100, mb: 1 }} />
              <Skeleton variant='rectangular' sx={{ height: 100 }} />
            </>
          ) : form.experiences.length === 0 ? (
            <Typography
              variant='body2'
              color='text.secondary'
              sx={{ textAlign: 'center', py: 2 }}
            >
              No work experience yet. Click &quot;Add&quot; to add your work
              experience.
            </Typography>
          ) : (
            <List sx={{ px: 0 }}>
              {form.experiences.map((experience, index) => (
                <ListItem
                  key={index}
                  sx={{
                    px: 2,
                    py: 1,
                    borderRadius: 1,
                    mb: 1,
                    bgcolor: 'background.subtle',
                    '&:hover': {
                      bgcolor: 'action.hover',
                    },
                  }}
                  secondaryAction={
                    <Stack direction='row'>
                      <IconButton
                        edge='end'
                        size='small'
                        color='warning'
                        onClick={() => {
                          setIsEdit(true);
                          setIndexToBeEdited(index);
                        }}
                      >
                        <EditNote fontSize='small' />
                      </IconButton>
                      <IconButton
                        edge='end'
                        size='small'
                        color='error'
                        onClick={() => {
                          setIndexToBeDeleted(index);
                        }}
                      >
                        <Delete fontSize='small' />
                      </IconButton>
                    </Stack>
                  }
                >
                  <ListItemText
                    primary={
                      <Typography variant='subtitle2'>
                        {experience.title}
                      </Typography>
                    }
                    secondary={
                      <Stack direction='column' spacing={0.5}>
                        <Typography variant='body2'>
                          {experience.company}
                        </Typography>
                        <Typography variant='caption' color='text.secondary'>
                          {experience.start_year} -{' '}
                          {experience.is_current
                            ? 'Present'
                            : experience.end_year}
                        </Typography>
                        {experience.achievement && (
                          <Typography
                            variant='caption'
                            color='text.secondary'
                            sx={{
                              display: '-webkit-box',
                              overflow: 'hidden',
                              WebkitBoxOrient: 'vertical',
                              WebkitLineClamp: 2,
                            }}
                          >
                            {experience.achievement}
                          </Typography>
                        )}
                        {experience.frameworks?.length > 0 && (
                          <Box sx={{ mt: 0.5 }}>
                            <Stack
                              direction='row'
                              spacing={0.5}
                              flexWrap='wrap'
                              useFlexGap
                            >
                              {experience.frameworks
                                .slice(0, 3)
                                .map((framework, idx) => (
                                  <Chip
                                    key={idx}
                                    label={framework.name}
                                    size='small'
                                    variant='outlined'
                                    sx={{
                                      height: 20,
                                      '& .MuiChip-label': { px: 1 },
                                    }}
                                  />
                                ))}
                              {experience.frameworks.length > 3 && (
                                <Chip
                                  label={`+${experience.frameworks.length - 3}`}
                                  size='small'
                                  variant='outlined'
                                  sx={{
                                    height: 20,
                                    '& .MuiChip-label': { px: 1 },
                                  }}
                                />
                              )}
                            </Stack>
                          </Box>
                        )}
                      </Stack>
                    }
                  />
                </ListItem>
              ))}
            </List>
          )}

          {errors.experiences && (
            <Typography
              variant='body2'
              color='error'
              sx={{ mt: 1, textAlign: 'center' }}
            >
              {errors.experiences}
            </Typography>
          )}
        </FormSection>

        <ExperienceDialog
          open={indexToBeEdited !== null}
          onClose={() => setIndexToBeEdited(null)}
          onSubmit={(formDialog) => {
            setForm((prev) => {
              const updatedExperiences = [...prev.experiences];
              if (isEdit) {
                updatedExperiences[indexToBeEdited] = {
                  ...updatedExperiences[indexToBeEdited],
                  ...formDialog,
                };
              } else {
                updatedExperiences.push(formDialog);
              }
              setIndexToBeEdited(null);
              return {
                ...prev,
                experiences: updatedExperiences.sort(
                  (a, b) => Number(b.start_year) - Number(a.start_year)
                ),
              };
            });
          }}
          experience={form.experiences[indexToBeEdited]}
          isEdit={isEdit}
        />

        <Dialog
          open={indexToBeDeleted !== null}
          onClose={() => {
            setIndexToBeDeleted(null);
          }}
          maxWidth='xs'
          fullWidth
          PaperProps={{
            elevation: 2,
            sx: { borderRadius: 2 },
          }}
        >
          <DialogContent sx={{ pt: 3 }}>
            <Typography variant='h6' align='center' gutterBottom>
              Are you sure you want to remove this experience?
            </Typography>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button
              variant='contained'
              color='error'
              onClick={() => {
                setForm((prev) => {
                  const updatedExperiences = [...prev.experiences];
                  updatedExperiences.splice(indexToBeDeleted, 1);
                  return {
                    ...prev,
                    experiences: updatedExperiences.sort(
                      (a, b) => Number(b.start_year) - Number(a.start_year)
                    ),
                  };
                });
                setIndexToBeDeleted(null);
              }}
            >
              Remove
            </Button>
            <Button
              variant='outlined'
              onClick={() => {
                setIndexToBeDeleted(null);
              }}
            >
              Cancel
            </Button>
          </DialogActions>
        </Dialog>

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
