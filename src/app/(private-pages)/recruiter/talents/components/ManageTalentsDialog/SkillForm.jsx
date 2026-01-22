'use client';

import { useState } from 'react';
import {
  Button,
  Typography,
  Dialog,
  DialogContent,
  DialogActions,
  Grid,
} from '@mui/material';
import { Add, HotelClass } from '@mui/icons-material';
import FormSection from '@/app/components/FormSection';
import SkillDialog from '@/app/(private-pages)/talent/profile/components/SkillDialog';
import SkillCard from '@/app/components/SkillCard';

export default function SkillForm({ form, errors, setForm, setErrors }) {
  const [isEdit, setIsEdit] = useState(false);
  const [indexToBeEdited, setIndexToBeEdited] = useState(null);
  const [indexToBeDeleted, setIndexToBeDeleted] = useState(null);

  return (
    <>
      {/* Personal Information Section */}
      <FormSection
        id='skills'
        title='Skills'
        icon={<HotelClass color='primary' fontSize='small' />}
        action={
          <Button
            size='small'
            startIcon={<Add />}
            color='primary'
            onClick={() => {
              setIsEdit(false);
              setIndexToBeEdited(form.skills.length + 1);
            }}
          >
            Add
          </Button>
        }
      >
        {form.skills.length === 0 ? (
          <Typography
            variant='body2'
            color='text.secondary'
            sx={{ textAlign: 'center', py: 2 }}
          >
            No skills yet. Click &quot;Add&quot; to add your skill.
          </Typography>
        ) : (
          <Grid container spacing={2}>
            {form.skills.map((skill, index) => (
              <Grid size={{ xs: 12, sm: 4 }} key={index}>
                <SkillCard
                  editable
                  key={index}
                  skill={skill}
                  onClick={() => {
                    setIsEdit(true);
                    setIndexToBeEdited(index);
                  }}
                  actions={{
                    onDelete: () => {
                      setIndexToBeDeleted(index);
                    },
                    onEdit: () => {
                      setIsEdit(true);
                      setIndexToBeEdited(index);
                    },
                  }}
                />
              </Grid>
            ))}
          </Grid>
        )}

        {errors.skills && (
          <Typography
            variant='body2'
            color='error'
            sx={{ mt: 1, textAlign: 'center' }}
          >
            {errors.skills}
          </Typography>
        )}
      </FormSection>

      <SkillDialog
        open={indexToBeEdited !== null}
        onClose={() => setIndexToBeEdited(null)}
        onSubmit={(formDialog) => {
          setForm((prev) => {
            const updatedSkills = [...prev.skills];
            if (isEdit) {
              updatedSkills[indexToBeEdited] = {
                ...updatedSkills[indexToBeEdited],
                ...formDialog,
              };
            } else {
              updatedSkills.push(formDialog);
            }
            return {
              ...prev,
              skills: updatedSkills.sort(
                (a, b) => Number(b.self_score) - Number(a.self_score)
              ),
            };
          });
          setIndexToBeEdited(null);
        }}
        skill={form.skills[indexToBeEdited]}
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
            Are you sure you want to remove this skill?
          </Typography>
          <Typography variant='body2' color='text.secondary' align='center'>
            This action cannot be undone. And you will lose the verified badge
            if you have it associated with this skill.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            variant='contained'
            color='error'
            onClick={() => {
              setForm((prev) => {
                const updatedSkills = [...prev.skills];
                updatedSkills.splice(indexToBeDeleted, 1);
                return {
                  ...prev,
                  skills: updatedSkills.sort(
                    (a, b) => Number(b.self_score) - Number(a.self_score)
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
    </>
  );
}
