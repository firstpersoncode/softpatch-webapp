import { useCallback, useEffect, useState } from 'react';
import {
  Stack,
  Typography,
  Box,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Chip,
  DialogContent,
  Dialog,
  DialogActions,
} from '@mui/material';
import { Work, Add, Delete, Edit } from '@mui/icons-material';
import StepWrapper from './StepWrapper';
import ExperienceDialog from '../../components/ExperienceDialog';

export default function ExperienceStep({ data, onComplete, onBack }) {
  const [form, setForm] = useState({
    experiences: data?.experiences || [],
  });

  const [errors, setErrors] = useState({});
  const [isEdit, setIsEdit] = useState(false);
  const [indexToBeEdited, setIndexToBeEdited] = useState(null);
  const [indexToBeDeleted, setIndexToBeDeleted] = useState(null);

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
        errs.experiences = 'Select at least one framework';
      }
    }

    setErrors(errs);

    return Object.keys(errs).length === 0;
  }, [form]);

  const onSubmit = () => {
    if (!validation()) return;
    onComplete(form);
  };

  const handleBack = () => {
    onBack(form);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm({
      experiences: data?.experiences || [],
    });
  }, [data]);

  return (
    <StepWrapper
      title='Your work experience'
      description='Tell us about your professional journey. This helps us understand your background and match you with the right opportunities.'
      icon={<Work fontSize='large' />}
      onBack={handleBack}
      onSubmit={onSubmit}
      submitLabel='Continue'
    >
      <Stack gap={3}>
        {/* Experience List */}
        {form.experiences.length === 0 ? (
          <Box sx={{ textAlign: 'center' }}>
            <Typography
              variant='body2'
              color='text.secondary'
              sx={{ fontSize: 12, fontStyle: 'italic' }}
            >
              No work experience yet. Click &quot;Add Experience&quot; to get
              started.
            </Typography>
          </Box>
        ) : (
          <List sx={{ px: 0 }}>
            {form.experiences.map((experience, index) => (
              <ListItem
                key={index}
                sx={{
                  px: 2,
                  py: 2,
                  borderRadius: 2,
                  mb: 1,
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:hover': {
                    bgcolor: 'action.hover',
                  },
                }}
                secondaryAction={
                  <Stack direction='row' spacing={1}>
                    <IconButton
                      size='small'
                      color='primary'
                      onClick={() => {
                        setIsEdit(true);
                        setIndexToBeEdited(index);
                        setErrors({});
                      }}
                    >
                      <Edit fontSize='small' />
                    </IconButton>
                    <IconButton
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
                    <Typography variant='subtitle2' fontWeight={600}>
                      {experience.title}
                    </Typography>
                  }
                  secondary={
                    <Stack spacing={0.5}>
                      <Typography variant='body2' color='text.primary'>
                        {experience.company}
                      </Typography>
                      <Typography variant='caption' color='text.secondary'>
                        {experience.start_year} -{' '}
                        {experience.is_current
                          ? 'Present'
                          : experience.end_year}
                      </Typography>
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

        {/* Add Experience Button */}
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Button
            onClick={() => {
              setIsEdit(false);
              setIndexToBeEdited(form.experiences.length + 1);
              setErrors({});
            }}
            startIcon={<Add />}
            variant='outlined'
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 500,
              borderColor: 'primary.main',
              color: 'primary.main',
              '&:hover': {
                borderColor: 'primary.dark',
                bgcolor: 'primary.50',
              },
            }}
          >
            Add{form.experiences.length > 0 ? ' Another' : ''} Experience
          </Button>
        </Box>

        {/* Skip Option */}
        <Box sx={{ textAlign: 'center', mt: 5 }}>
          <Typography variant='body2' color='text.secondary'>
            We use this information to tailor job recommendations for you. You
            can always update your experience later in your profile.
          </Typography>
        </Box>
      </Stack>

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
    </StepWrapper>
  );
}
