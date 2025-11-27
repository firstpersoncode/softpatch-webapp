'use client';

import { useState, useEffect } from 'react';
import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  IconButton,
  Stack,
  Box,
  TextField,
  MenuItem,
  List,
  ListItem,
  Divider,
  Chip,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import Dialog from '@/components/Dialog';

const SCHEDULE_TYPES = [
  { value: 'interview', label: 'Interview' },
  { value: 'assessment', label: 'Assessment' },
];

export default function ScheduleDialog({
  open,
  onClose,
  candidate,
  activeSchedule = null,
  pastSchedules = [],
  assessments = [],
  onSave,
  onFinish,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    type: 'interview',
    startDate: null,
    endDate: null,
    assessmentId: '',
  });

  useEffect(() => {
    if (open && !activeSchedule) {
      // Show form immediately if no active schedule
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsEditing(true);
      setFormData({
        type: 'interview',
        startDate: null,
        endDate: null,
        assessmentId: '',
      });
    } else if (open && activeSchedule) {
      // Show schedule details if there's an active schedule
      setIsEditing(false);
    }
  }, [open, activeSchedule]);

  const handleEdit = () => {
    setIsEditing(true);
    setFormData({
      type: activeSchedule.type,
      startDate: new Date(activeSchedule.startDate),
      endDate: new Date(activeSchedule.endDate),
      assessmentId: activeSchedule.assessmentId || '',
    });
  };

  const handleSave = () => {
    onSave?.(formData);
    setIsEditing(false);
    onClose();
  };

  const handleFinish = () => {
    onFinish?.(activeSchedule);
    setIsEditing(true);
    setFormData({
      type: 'interview',
      startDate: null,
      endDate: null,
      assessmentId: '',
    });
  };

  const handleCancel = () => {
    if (activeSchedule) {
      setIsEditing(false);
    } else {
      onClose();
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const isFormValid = () => {
    if (!formData.startDate || !formData.endDate) return false;
    if (formData.type === 'assessment' && !formData.assessmentId) return false;
    return true;
  };

  return (
    <Dialog
      id='schedule-dialog'
      open={open}
      onClose={onClose}
        maxWidth='sm'
        fullWidth
        PaperProps={{
          sx: { borderRadius: 2 },
        }}
      >
        <DialogTitle>
          <Stack
            direction='row'
            alignItems='center'
            justifyContent='space-between'
          >
            <Typography variant='h6'>
              Schedule - {candidate?.name || ''}
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent dividers>
          {/* Active Schedule or Form */}
          {isEditing ? (
            <Stack spacing={2}>
              <TextField
                select
                label='Type'
                value={formData.type}
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value })
                }
                fullWidth
                disabled={activeSchedule && !isEditing}
              >
                {SCHEDULE_TYPES.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>

              <DateTimePicker
                label='Start Date & Time'
                value={formData.startDate}
                onChange={(newValue) =>
                  setFormData({ ...formData, startDate: newValue })
                }
                slotProps={{
                  textField: {
                    fullWidth: true,
                  },
                }}
              />

              <DateTimePicker
                label='End Date & Time'
                value={formData.endDate}
                onChange={(newValue) =>
                  setFormData({ ...formData, endDate: newValue })
                }
                slotProps={{
                  textField: {
                    fullWidth: true,
                  },
                }}
                minDateTime={formData.startDate || undefined}
              />

              {formData.type === 'assessment' && (
                <TextField
                  select
                  label='Assessment'
                  value={formData.assessmentId}
                  onChange={(e) =>
                    setFormData({ ...formData, assessmentId: e.target.value })
                  }
                  fullWidth
                >
                  {assessments.length === 0 ? (
                    <MenuItem disabled>No assessments available</MenuItem>
                  ) : (
                    assessments.map((assessment) => (
                      <MenuItem key={assessment.id} value={assessment.id}>
                        {assessment.title}
                      </MenuItem>
                    ))
                  )}
                </TextField>
              )}
            </Stack>
          ) : (
            activeSchedule && (
              <Box>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant='caption' color='text.secondary'>
                      Type
                    </Typography>
                    <Typography variant='body1'>
                      <Chip
                        label={
                          SCHEDULE_TYPES.find(
                            (t) => t.value === activeSchedule.type
                          )?.label
                        }
                        size='small'
                        color='info'
                      />
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant='caption' color='text.secondary'>
                      Start Date & Time
                    </Typography>
                    <Typography variant='body1'>
                      {formatDate(activeSchedule.startDate)}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant='caption' color='text.secondary'>
                      End Date & Time
                    </Typography>
                    <Typography variant='body1'>
                      {formatDate(activeSchedule.endDate)}
                    </Typography>
                  </Box>

                  {activeSchedule.type === 'assessment' &&
                    activeSchedule.assessment && (
                      <Box>
                        <Typography variant='caption' color='text.secondary'>
                          Assessment
                        </Typography>
                        <Typography variant='body1'>
                          {activeSchedule.assessment.title}
                        </Typography>
                      </Box>
                    )}
                </Stack>

                <Stack direction='row' spacing={1} justifyContent='flex-end' sx={{ mt: 3 }}>
                  <Button
                    variant='outlined'
                    onClick={handleEdit}
                    sx={{ textTransform: 'none' }}
                  >
                    Edit
                  </Button>
                  <Button
                    variant='contained'
                    color='success'
                    onClick={handleFinish}
                    sx={{ textTransform: 'none' }}
                  >
                    Finish
                  </Button>
                </Stack>
              </Box>
            )
          )}

          {/* Past Schedules */}
          {pastSchedules.length > 0 && (
            <>
              <Divider sx={{ my: 3 }} />
              <Typography variant='subtitle2' gutterBottom>
                History
              </Typography>
              <List sx={{ py: 0 }}>
                {pastSchedules.slice(0, 3).map((schedule, index) => (
                  <Box key={index}>
                    <ListItem sx={{ px: 0, py: 1.5 }}>
                      <Stack spacing={0.5} sx={{ width: '100%' }}>
                        <Stack
                          direction='row'
                          alignItems='center'
                          spacing={1}
                        >
                          <Chip
                            label={
                              SCHEDULE_TYPES.find(
                                (t) => t.value === schedule.type
                              )?.label
                            }
                            size='small'
                            variant='outlined'
                          />
                          {schedule.type === 'assessment' &&
                            schedule.assessment && (
                              <Typography variant='caption' color='text.secondary'>
                                {schedule.assessment.title}
                              </Typography>
                            )}
                        </Stack>
                        <Typography variant='caption' color='text.secondary'>
                          {formatDate(schedule.startDate)} -{' '}
                          {formatDate(schedule.endDate)}
                        </Typography>
                      </Stack>
                    </ListItem>
                    {index < Math.min(pastSchedules.length, 3) - 1 && (
                      <Divider />
                    )}
                  </Box>
                ))}
              </List>
            </>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          {isEditing ? (
            <>
              <Button onClick={handleCancel} sx={{ textTransform: 'none' }}>
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                variant='contained'
                disabled={!isFormValid()}
                sx={{ textTransform: 'none' }}
              >
                Save
              </Button>
            </>
          ) : (
            <Button onClick={onClose} sx={{ textTransform: 'none' }}>
              Close
            </Button>
          )}
        </DialogActions>
      </Dialog>
  );
}
