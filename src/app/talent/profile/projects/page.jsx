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
import { Add, Delete, EditNote, FolderCopy } from '@mui/icons-material';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSnackbar } from 'notistack';
import { useGlobalProvider } from '@/providers/GlobalProvider';
import { useRouter } from 'next/navigation';
import { useSaveProjects } from '@/services/talent/profile';
import FormSection from '@/components/talent/profile/FormSection';
import { useTalentProvider } from '@/providers/talent/TalentProvider';
import ProjectDialog from '@/components/talent/profile/ProjectDialog';
import Header from '@/components/talent/Header';
import { LOCAL_STORAGE_KEY_PREFIX } from '@/utils/constants';

export default function Projects() {
  const { enqueueSnackbar } = useSnackbar();
  const [submitting, setSubmitting] = useState(false);

  const saveProjects = useSaveProjects();
  const {
    session: { createCheckSession },
  } = useGlobalProvider();
  const {
    entity: { data: entity, query: entityQuery },
  } = useTalentProvider();
  const router = useRouter();

  const projects = useMemo(() => entity?.projects || [], [entity?.projects]);

  const [form, setForm] = useState({
    projects: [],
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

    if (!form.projects || form.projects.length === 0) {
      errs.projects = 'At least one project is required';
    }

    for (const project of form.projects) {
      if (!project.name || project.name.trim() === '') {
        errs.projects = 'All projects must have a name';
        break;
      }
      if (project.link && project.link.trim() !== '') {
        const urlPattern = new RegExp(
          '^(https?:\\/\\/)?' + // protocol
            '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
            '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
            '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
            '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
            '(\\#[-a-z\\d_]*)?$',
          'i'
        );
        if (!urlPattern.test(project.link.trim())) {
          errs.projects = 'All projects must have a valid link';
          break;
        }
      }
      if (!project.start_year || project.start_year.trim() === '') {
        errs.projects = 'All projects must have a start year';
        break;
      }
      if (
        project.is_current === false &&
        project.start_year &&
        !(
          project.end_year &&
          project.end_year.trim() !== '' &&
          Number(project.end_year) >= Number(project.start_year)
        )
      ) {
        errs.projects =
          'All projects must have a valid end year or be marked as current';
        break;
      }
      if (project.description && project.description.trim().length > 150) {
        errs.projects = 'Project descriptions must be 150 characters or less';
        break;
      }
      if (project.frameworks.length === 0) {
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
      await saveProjects.mutateAsync(
        form.projects.map((project) => ({
          id: project.id,
          name: project.name.trim(),
          link:
            project.link && project.link.trim() !== ''
              ? project.link.trim()
              : null,
          start_year: project.start_year.trim(),
          end_year: project.is_current
            ? null
            : project.end_year && project.end_year.trim() !== ''
            ? project.end_year.trim()
            : null,
          is_current: project.is_current,
          description:
            project.description && project.description.trim() !== ''
              ? project.description.trim()
              : null,
          frameworks: project.frameworks,
        }))
      );
      enqueueSnackbar('Portfolio updated successfully', {
        variant: 'success',
      });
      localStorage.removeItem(`${LOCAL_STORAGE_KEY_PREFIX}_form_proj`);
      // handleBack();
    } catch (err) {
      const errorMessage = err.response?.data || err.data || err.message || err;
      // enqueueSnackbar(errorMessage, { variant: 'error' });
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [enqueueSnackbar, form, saveProjects, validation]);

  useEffect(() => {
    if (!projects || projects.length === 0) return;
    setForm((prev) => ({
      ...prev,
      projects: projects
        .sort((a, b) => Number(b.start_year) - Number(a.start_year))
        .map((project) => ({
          id: project.id,
          name: project.name || '',
          link: project.link || '',
          start_year: project.start_year || '',
          end_year: project.end_year || '',
          is_current: project.is_current || false,
          description: project.description || '',
          frameworks:
            project.frameworks && project.frameworks.length > 0
              ? project.frameworks
              : [],
        })),
    }));
  }, [projects]);

  useEffect(() => {
    const savedForm = localStorage.getItem(
      `${LOCAL_STORAGE_KEY_PREFIX}_form_proj`
    );
    if (savedForm) {
      try {
        const parsedForm = JSON.parse(savedForm);
        if (parsedForm && parsedForm.projects) {
          setForm(parsedForm);
        }
      } catch (err) {
        console.error(
          'Error parsing saved projects form from localStorage',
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
        content: 'Please sign in to update your portfolio.',
      },
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  useEffect(() => {
    if (saveProjects.error) {
      const serviceError = saveProjects.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      if (submitting) setSubmitting(false);
    }
  }, [saveProjects.error, submitting, enqueueSnackbar]);

  return (
    <Box sx={{ maxHeight: '100vh', overflowY: 'auto', pb: 4 }}>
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
          {projects?.length > 0
            ? 'Update Your Portfolio'
            : 'Create Your Portfolio'}
        </Typography>
        {/* Personal Information Section */}
        <FormSection
          id='projects'
          title='Projects / Portfolio'
          icon={<FolderCopy color='primary' fontSize='small' />}
          action={
            <Button
              size='small'
              startIcon={<Add />}
              color='primary'
              onClick={() => {
                setIsEdit(false);
                setIndexToBeEdited(form.projects.length + 1);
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
          ) : form.projects.length === 0 ? (
            <Typography
              variant='body2'
              color='text.secondary'
              sx={{ textAlign: 'center', py: 2 }}
            >
              No portfolio yet. Click &quot;Add&quot; to add your portfolio
              item.
            </Typography>
          ) : (
            <List sx={{ px: 0 }}>
              {form.projects.map((project, index) => (
                <ListItem
                  key={index}
                  sx={{
                    px: 2,
                    py: 1,
                    border: '1px dashed',
                    borderColor: 'divider',
                    borderRadius: 1,
                    mb: 1,
                    // bgcolor: 'background.subtle',
                    // '&:hover': {
                    //   bgcolor: 'action.hover',
                    // },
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
                        {project.name}
                      </Typography>
                    }
                    secondary={
                      <Stack
                        direction='column'
                        alignItems='flex-start'
                        spacing={1}
                      >
                        {project.link && (
                          <Link href={project.link} target='_blank'>
                            <Typography
                              variant='caption'
                              color='primary'
                              sx={{
                                textDecoration: 'underline',
                                cursor: 'pointer',
                                display: 'inline',
                              }}
                            >
                              {project.link}
                            </Typography>
                          </Link>
                        )}
                        <Typography variant='caption' color='text.secondary'>
                          {project.start_year} -{' '}
                          {project.is_current ? 'Present' : project.end_year}
                        </Typography>
                        {project.description && (
                          <Typography
                            variant='caption'
                            color='text.secondary'
                            sx={{
                              whiteSpace: 'pre-line',
                            }}
                          >
                            {project.description.slice(0, 50)}
                            {project.description.slice(0, 50).length > 0
                              ? '...'
                              : ''}
                          </Typography>
                        )}
                        {project.frameworks?.length > 0 && (
                          <Box sx={{ mt: 0.5 }}>
                            <Stack
                              direction='row'
                              spacing={0.5}
                              flexWrap='wrap'
                              useFlexGap
                            >
                              {project.frameworks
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
                              {project.frameworks.length > 3 && (
                                <Chip
                                  label={`+${project.frameworks.length - 3}`}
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

          {errors.projects && (
            <Typography
              variant='body2'
              color='error'
              sx={{ mt: 1, textAlign: 'center' }}
            >
              {errors.projects}
            </Typography>
          )}
        </FormSection>

        <ProjectDialog
          open={indexToBeEdited !== null}
          onClose={() => setIndexToBeEdited(null)}
          onSubmit={(formDialog) => {
            setForm((prev) => {
              const updatedProjects = [...prev.projects];
              if (isEdit) {
                updatedProjects[indexToBeEdited] = {
                  ...updatedProjects[indexToBeEdited],
                  ...formDialog,
                };
              } else {
                updatedProjects.push(formDialog);
              }

              const currForm = {
                ...prev,
                projects: updatedProjects.sort(
                  (a, b) => Number(b.start_year) - Number(a.start_year)
                ),
              };

              setIndexToBeEdited(null);
              localStorage.setItem(
                `${LOCAL_STORAGE_KEY_PREFIX}_form_proj`,
                JSON.stringify(currForm)
              );

              return currForm;
            });
          }}
          project={form.projects[indexToBeEdited]}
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
              Are you sure you want to remove this project?
            </Typography>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button
              variant='contained'
              color='error'
              onClick={() => {
                setForm((prev) => {
                  const updatedProjects = [...prev.projects];
                  updatedProjects.splice(indexToBeDeleted, 1);

                  const currForm = {
                    ...prev,
                    projects: updatedProjects.sort(
                      (a, b) => Number(b.start_year) - Number(a.start_year)
                    ),
                  };

                  setIndexToBeDeleted(null);
                  localStorage.setItem(
                    `${LOCAL_STORAGE_KEY_PREFIX}_form_proj`,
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
