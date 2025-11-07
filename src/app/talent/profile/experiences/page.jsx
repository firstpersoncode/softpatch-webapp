'use client';

import {
  Button,
  Stack,
  Typography,
  Container,
  Box,
  DialogContent,
  DialogActions,
  Dialog,
  Skeleton,
  Paper,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
  timelineItemClasses,
} from '@mui/lab';
import { Add, BadgeOutlined } from '@mui/icons-material';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSnackbar } from 'notistack';
import { useGlobalProvider } from '@/providers/GlobalProvider';
import { useRouter } from 'next/navigation';
import { useSaveExperiences } from '@/services/talent/profile';
import FormSection from '@/components/talent/profile/FormSection';
import { useTalentProvider } from '@/providers/talent/TalentProvider';
import ExperienceDialog from '@/components/talent/profile/ExperienceDialog';
import Header from '@/components/talent/Header';
import ExperienceCard, {
  ExperienceYearBadge,
} from '@/components/talent/profile/ExperienceCard';
import { LOCAL_STORAGE_KEY_PREFIX } from '@/utils/constants';

export default function Experiences() {
  const { enqueueSnackbar } = useSnackbar();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [submitting, setSubmitting] = useState(false);

  const saveExperiences = useSaveExperiences();
  const {
    session: { createCheckSession },
  } = useGlobalProvider();
  const {
    entity: { data: entity, query: entityQuery },
  } = useTalentProvider();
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
    router.replace('/talent');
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
      localStorage.removeItem(`${LOCAL_STORAGE_KEY_PREFIX}_form_exp`);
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
    setForm((prev) => {
      const currForm = {
        ...prev,
        experiences: experiences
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
          }))
          .sort((a, b) => Number(b.start_year) - Number(a.start_year)),
      };

      return currForm;
    });
  }, [experiences]);

  useEffect(() => {
    const savedForm = localStorage.getItem(
      `${LOCAL_STORAGE_KEY_PREFIX}_form_exp`
    );
    if (savedForm) {
      try {
        const parsedForm = JSON.parse(savedForm);
        if (parsedForm && parsedForm.experiences) {
          setForm(parsedForm);
        }
      } catch (err) {
        console.error(
          'Error parsing saved experiences form from localStorage',
          err
        );
      }
    }
  }, []);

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
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        pb: 4,
      }}
    >
      <Container maxWidth='md'>
        <Header
          onBack={handleBack}
          // actions={<ProfileMenu disabled={submitting} />}
        />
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
          {experiences?.length > 0
            ? 'Update Your Experiences'
            : 'Create Your Experiences'}
        </Typography>

        <FormSection
          id='experiences'
          title='Experiences'
          icon={<BadgeOutlined color='primary' fontSize='medium' />}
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
          {!entity || entityQuery.status === 'pending' ? (
            <>
              <Skeleton variant='rectangular' sx={{ height: 100, mb: 1 }} />
              <Skeleton variant='rectangular' sx={{ height: 100 }} />
            </>
          ) : form.experiences.length === 0 ? (
            <Paper
              elevation={0}
              sx={{
                p: 4,
                textAlign: 'center',
                bgcolor: 'background.paper',
                border: '2px dashed',
                borderColor: 'divider',
                borderRadius: 2,
              }}
            >
              <Typography variant='body1' color='text.secondary' sx={{ mb: 1 }}>
                No work experience yet
              </Typography>
              <Typography variant='body2' color='text.secondary'>
                Click &quot;Add&quot; to start building your professional
                timeline
              </Typography>
            </Paper>
          ) : (
            <Box sx={{ mt: 2 }}>
              <Timeline
                position={isMobile ? undefined : 'alternate'}
                sx={{
                  padding: 0,
                  [`& .${timelineItemClasses.root}:before`]: {
                    flex: 0,
                    padding: 0,
                  },
                }}
              >
                {form.experiences
                  .sort((a, b) => Number(b.start_year) - Number(a.start_year))
                  .map((experience, index) => {
                    const isEven = (index + 1) % 2 === 0;
                    return (
                      <TimelineItem key={index}>
                        {!isMobile && (
                          <TimelineOppositeContent>
                            <ExperienceCard
                              isEven={isEven}
                              experience={experience}
                              onEdit={() => {
                                setIsEdit(true);
                                setIndexToBeEdited(index);
                              }}
                              onDelete={() => {
                                setIndexToBeDeleted(index);
                              }}
                            />
                          </TimelineOppositeContent>
                        )}
                        <TimelineSeparator>
                          <TimelineDot
                            color={
                              experience.is_current ? 'primary' : 'secondary'
                            }
                            variant={
                              experience.is_current ? 'filled' : 'outlined'
                            }
                            sx={{
                              width: 16,
                              height: 16,
                              border: experience.is_current
                                ? 'none'
                                : '2px solid',
                              borderColor: 'primary.main',
                            }}
                          />
                          {index < form.experiences.length - 1 && (
                            <TimelineConnector
                              sx={{
                                bgcolor: 'divider',
                                width: 2,
                                minHeight: 60,
                              }}
                            />
                          )}
                        </TimelineSeparator>
                        <TimelineContent>
                          {isMobile ? (
                            <ExperienceCard
                              isEven={isEven}
                              experience={experience}
                              onEdit={() => {
                                setIsEdit(true);
                                setIndexToBeEdited(index);
                              }}
                              onDelete={() => {
                                setIndexToBeDeleted(index);
                              }}
                            />
                          ) : (
                            <ExperienceYearBadge
                              isEven={isEven}
                              experience={experience}
                            />
                          )}
                        </TimelineContent>
                      </TimelineItem>
                    );
                  })}
              </Timeline>
            </Box>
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

              const currForm = {
                ...prev,
                experiences: updatedExperiences.sort(
                  (a, b) => Number(b.start_year) - Number(a.start_year)
                ),
              };

              setIndexToBeEdited(null);
              localStorage.setItem(
                `${LOCAL_STORAGE_KEY_PREFIX}_form_exp`,
                JSON.stringify(currForm)
              );
              return currForm;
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
                  const currForm = {
                    ...prev,
                    experiences: updatedExperiences.sort(
                      (a, b) => Number(b.start_year) - Number(a.start_year)
                    ),
                  };
                  setIndexToBeDeleted(null);
                  localStorage.setItem(
                    `${LOCAL_STORAGE_KEY_PREFIX}_form_exp`,
                    JSON.stringify(currForm)
                  );
                  return currForm;
                });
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
            disabled={submitting || !entity || entityQuery.status === 'pending'}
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
