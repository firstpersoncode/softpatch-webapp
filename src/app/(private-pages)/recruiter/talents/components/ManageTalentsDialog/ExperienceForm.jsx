'use client';

import { useState } from 'react';
import {
  Button,
  Box,
  Typography,
  Dialog,
  DialogContent,
  DialogActions,
  Paper,
  Stack,
} from '@mui/material';
import { Add, BadgeOutlined } from '@mui/icons-material';
import FormSection from '@/app/components/FormSection';
import ExperienceDialog from '@/app/(private-pages)/talent/profile/components/ExperienceDialog';
import ExperienceCard, {
  ExperienceYearBadge,
} from '@/app/(private-pages)/talent/profile/components/ExperienceCard';

export default function ExperienceForm({ form, errors, setForm, setErrors }) {
  const [isEdit, setIsEdit] = useState(false);
  const [indexToBeEdited, setIndexToBeEdited] = useState(null);
  const [indexToBeDeleted, setIndexToBeDeleted] = useState(null);

  return (
    <>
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
        {form.experiences.length === 0 ? (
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
              Click &quot;Add&quot; to start building your professional timeline
            </Typography>
          </Paper>
        ) : (
          <Stack gap={2}>
            {form.experiences
              .sort((a, b) => Number(b.start_year) - Number(a.start_year))
              .map((experience, index) => {
                return (
                  <Stack
                    key={index}
                    direction='row'
                    spacing={2}
                    alignItems='flex-start'
                  >
                    <Box sx={{ minWidth: 150 }}>
                      <ExperienceYearBadge isEven experience={experience} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <ExperienceCard
                        key={index}
                        isEven
                        experience={experience}
                        onEdit={() => {
                          setIsEdit(true);
                          setIndexToBeEdited(index);
                        }}
                        onDelete={() => {
                          setIndexToBeDeleted(index);
                        }}
                      />
                    </Box>
                  </Stack>
                );
              })}
          </Stack>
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

            return currForm;
          });

          setIndexToBeEdited(null);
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

                return currForm;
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
    </>
  );
}
