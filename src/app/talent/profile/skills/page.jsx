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
  DialogContent,
  DialogActions,
  Dialog,
  Skeleton,
  Box,
} from '@mui/material';
import { Add, Delete, EditNote, HotelClass } from '@mui/icons-material';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSnackbar } from 'notistack';
import { useSession } from '@/providers/SessionProvider';
import { useRouter } from 'next/navigation';
import { useSaveSkills } from '@/services/talent/profile';
import FormSection from '@/components/talent/profile/FormSection';
import { useTalentCommon } from '@/providers/talent/TalentCommonProvider';
import SkillDialog from '@/components/talent/profile/SkillDialog';
import Header from '@/components/talent/Header';
import ProfileMenu from '@/components/talent/profile/ProfileMenu';

export default function Skills() {
  const { enqueueSnackbar } = useSnackbar();
  const [submitting, setSubmitting] = useState(false);

  const saveSkills = useSaveSkills();
  const { createCheckSession } = useSession();
  const { entity, entityQuery } = useTalentCommon();
  const router = useRouter();

  const skills = useMemo(() => entity?.skills || [], [entity?.skills]);

  const [form, setForm] = useState({
    skills: [],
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

    if (!form.skills || form.skills.length === 0) {
      errs.skills = 'At least one skill is required';
    }

    for (const skill of form.skills) {
      if (skill.frameworks.length === 0) {
        errs.frameworks = 'Select at least one framework';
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

  const onSubmit = useCallback(async () => {
    if (!validation()) {
      return;
    }

    try {
      setSubmitting(true);
      await saveSkills.mutateAsync(
        form.skills.map((skill) => ({
          id: skill.id,
          frameworks: skill.frameworks,
          self_score: Number(skill.self_score),
        }))
      );
      enqueueSnackbar('Skill updated successfully', {
        variant: 'success',
      });
      // handleBack();
    } catch (err) {
      const errorMessage = err.response?.data || err.data || err.message || err;
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [enqueueSnackbar, form, saveSkills, validation]);

  useEffect(() => {
    if (!skills || skills.length === 0) return;
    setForm((prev) => ({
      ...prev,
      skills: skills
        .sort((a, b) => Number(b.self_score) - Number(a.self_score))
        .map((skill) => ({
          id: skill.id,
          frameworks:
            skill.frameworks && skill.frameworks.length > 0
              ? skill.frameworks
              : [],
          self_score: String(skill.self_score || ''),
        })),
    }));
  }, [skills]);

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'talent',
      header: {
        title: 'Welcome Back!',
        content: 'Please sign in to update your skills.',
      },
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  useEffect(() => {
    if (saveSkills.error) {
      const serviceError = saveSkills.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      if (submitting) setSubmitting(false);
    }
  }, [saveSkills.error, submitting, enqueueSnackbar]);

  return (
    <Box sx={{ maxHeight: '100vh', overflowY: 'auto', pb: 4 }}>
      <Container maxWidth='md'>
        <Header
          onBack={handleBack}
          actions={<ProfileMenu disabled={submitting} />}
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
          {skills?.length > 0 ? 'Update Your Skill' : 'Create Your Skill'}
        </Typography>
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
          {!entity || entityQuery.isFetching ? (
            <>
              <Skeleton variant='rectangular' sx={{ height: 100, mb: 1 }} />
              <Skeleton variant='rectangular' sx={{ height: 100 }} />
            </>
          ) : form.skills.length === 0 ? (
            <Typography
              variant='body2'
              color='text.secondary'
              sx={{ textAlign: 'center', py: 2 }}
            >
              No skills yet. Click &quot;Add&quot; to add your skill.
            </Typography>
          ) : (
            <List sx={{ px: 0 }}>
              {form.skills.map((skill, index) => (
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
              setIndexToBeEdited(null);
              return {
                ...prev,
                skills: updatedSkills.sort(
                  (a, b) => Number(b.self_score) - Number(a.self_score)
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
