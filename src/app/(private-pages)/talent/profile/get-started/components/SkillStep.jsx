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
  DialogContent,
  Dialog,
  DialogActions,
} from '@mui/material';
import { Add, Delete, Edit, Star } from '@mui/icons-material';
import StepWrapper from './StepWrapper';
import SkillDialog from '../../components/SkillDialog';

export default function SkillStep({ data, onComplete, onBack }) {
  const [form, setForm] = useState({
    skills: data?.skills || [],
  });

  const [errors, setErrors] = useState({});
  const [isEdit, setIsEdit] = useState(false);
  const [indexToBeEdited, setIndexToBeEdited] = useState(null);
  const [indexToBeDeleted, setIndexToBeDeleted] = useState(null);

  const validation = useCallback(() => {
    const errs = {};

    if (!form.skills || form.skills.length === 0) {
      errs.skills = 'At least one skill is required';
    }

    for (const skill of form.skills) {
      if (!skill.frameworks.length === 0) {
        errs.skills = 'All skills must have a framework';
        break;
      }
      if (
        !skill.self_score ||
        Number(skill.self_score) < 1 ||
        Number(skill.self_score) > 10
      ) {
        errs.skills = 'All skills must have a self score between 1 and 10';
        break;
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
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm({
      skills: data?.skills || [],
    });
  }, [data]);

  return (
    <StepWrapper
      title='Your Skills'
      description='Showcase your skills and expertise.'
      icon={<Star fontSize='large' />}
      onBack={handleBack}
      onSubmit={onSubmit}
      submitLabel='Continue'
    >
      <Stack gap={3}>
        {/* Experience List */}
        {form.skills.length === 0 ? (
          <Box sx={{ textAlign: 'center' }}>
            <Typography
              variant='body2'
              color='text.secondary'
              sx={{ fontSize: 12, fontStyle: 'italic' }}
            >
              No skills yet. Click &quot;Add Skill&quot; to get started.
            </Typography>
          </Box>
        ) : (
          <List sx={{ px: 0 }}>
            {form.skills.map((skill, index) => (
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
                    <Typography variant='subtitle2'>
                      {skill.frameworks?.[0]?.name}
                    </Typography>
                  }
                  secondary={
                    <Stack direction='column' spacing={0.5}>
                      <Typography variant='caption' color='text.secondary'>
                        Level: {skill.self_score}
                      </Typography>
                    </Stack>
                  }
                />
              </ListItem>
            ))}
          </List>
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

        {/* Add Experience Button */}
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Button
            onClick={() => {
              setIsEdit(false);
              setIndexToBeEdited(form.skills.length + 1);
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
            Add{form.skills.length > 0 ? ' Another' : ''} Skill
          </Button>
        </Box>
      </Stack>

      <SkillDialog
        open={indexToBeEdited !== null}
        onClose={() => setIndexToBeEdited(null)}
        onSubmit={(formDialog) => {
          setForm((prev) => {
            const updatedExperiences = [...prev.skills];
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
              skills: updatedExperiences.sort(
                (a, b) => Number(b.start_year) - Number(a.start_year)
              ),
            };
          });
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
