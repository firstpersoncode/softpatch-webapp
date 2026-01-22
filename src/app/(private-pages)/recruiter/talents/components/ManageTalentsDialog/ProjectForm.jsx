'use client';

import { useState } from 'react';
import {
  Button,
  Box,
  Typography,
  Dialog,
  DialogContent,
  DialogActions,
  Stack,
  List,
  ListItem,
  IconButton,
  ListItemText,
  Chip,
} from '@mui/material';
import { Add, Delete, EditNote, FolderCopy } from '@mui/icons-material';
import FormSection from '@/app/components/FormSection';
import ProjectDialog from '@/app/(private-pages)/talent/profile/components/ProjectDialog';
import Link from 'next/link';

export default function ProjectForm({ form, errors, setForm, setErrors }) {
  const [isEdit, setIsEdit] = useState(false);
  const [indexToBeEdited, setIndexToBeEdited] = useState(null);
  const [indexToBeDeleted, setIndexToBeDeleted] = useState(null);

  return (
    <>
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
        {form.projects.length === 0 ? (
          <Typography
            variant='body2'
            color='text.secondary'
            sx={{ textAlign: 'center', py: 2 }}
          >
            No portfolio yet. Click &quot;Add&quot; to add your portfolio item.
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
                    <Typography variant='subtitle2'>{project.name}</Typography>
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

            return currForm;
          });
          setIndexToBeEdited(null);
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
