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
import ProjectDialog from '../../components/ProjectDialog';
import Link from 'next/link';

export default function ProjectStep({ data, onComplete, onBack }) {
  const [form, setForm] = useState({
    projects: data?.projects || [],
  });

  const [errors, setErrors] = useState({});
  const [isEdit, setIsEdit] = useState(false);
  const [indexToBeEdited, setIndexToBeEdited] = useState(null);
  const [indexToBeDeleted, setIndexToBeDeleted] = useState(null);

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

      if (project.link && project.link.trim() !== '') {
        // Simple URL validation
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
          errs.projects = 'All Projects should have a valid URL';
        }
      }

      if (project.frameworks.length === 0) {
        errs.projects = 'Select at least one framework';
      }

      if (project.description && project.description.trim().length > 150) {
        errs.projects = 'Project descriptions must be 150 characters or less';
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
      projects: data?.projects || [],
    });
  }, [data]);

  return (
    <StepWrapper
      title='Your Project / Portfolio'
      description='Showcase your experience by adding work projects you have contributed to.'
      icon={<Work fontSize='large' />}
      onBack={handleBack}
      onSubmit={onSubmit}
      submitLabel='Continue'
    >
      <Stack gap={3}>
        {/* Project List */}
        {form.projects.length === 0 ? (
          <Box sx={{ textAlign: 'center' }}>
            <Typography
              variant='body2'
              color='text.secondary'
              sx={{ fontSize: 12, fontStyle: 'italic' }}
            >
              No work project yet. Click &quot;Add Project&quot; to get started.
            </Typography>
          </Box>
        ) : (
          <List sx={{ px: 0 }}>
            {form.projects.map((project, index) => (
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
                      {project.name}
                    </Typography>
                  }
                  secondary={
                    <Stack spacing={0.5}>
                      <Link
                        href={project.link || '#'}
                        target='_blank'
                        rel='noopener'
                      >
                        <Typography
                          variant='body2'
                          color={
                            project.link ? 'primary.main' : 'text.secondary'
                          }
                          sx={{
                            textDecoration: project.link ? 'underline' : 'none',
                            fontSize: 13,
                          }}
                        >
                          {project.link || 'No link provided'}
                        </Typography>
                      </Link>
                      <Typography variant='caption' color='text.secondary'>
                        {project.start_year} -{' '}
                        {project.is_current ? 'Present' : project.end_year}
                      </Typography>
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

        {/* Add Project Button */}
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Button
            onClick={() => {
              setIsEdit(false);
              setIndexToBeEdited(form.projects.length + 1);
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
            Add{form.projects.length > 0 ? ' Another' : ''} Project
          </Button>
        </Box>

        {/* Skip Option */}
        <Box sx={{ textAlign: 'center', mt: 5 }}>
          <Typography variant='body2' color='text.secondary'>
            Don&apos;t have work project yet? That&apos;s okay! You can add internships, or volunteer work.
          </Typography>
        </Box>
      </Stack>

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
            setIndexToBeEdited(null);
            return {
              ...prev,
              projects: updatedProjects.sort(
                (a, b) => Number(b.start_year) - Number(a.start_year)
              ),
            };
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
                return {
                  ...prev,
                  projects: updatedProjects.sort(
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
