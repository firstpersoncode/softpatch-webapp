'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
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
  CircularProgress,
  Alert,
} from '@mui/material';
import { Add, Close as CloseIcon, History } from '@mui/icons-material';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import Dialog from '@/components/Dialog';
import { isBefore } from 'date-fns';
import { useSnackbar } from 'notistack';
import {
  useAddCandidateSchedule,
  useCancelCandidateSchedule,
  useFinishCandidateSchedule,
} from '@/services/recruiter/opening-pipeline';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';
import { useGlobalProvider } from '@/providers/GlobalProvider';
import { signInGoogle } from '@/services/session';

const SCHEDULE_TYPES = [
  { value: 'interview', label: 'Interview' },
  { value: 'assessment', label: 'Assessment' },
];

export default function ScheduleDialog({ open, onClose, candidate }) {
  const [isReady, setIsReady] = useState(false);
  const [openCancelDialog, setOpenCancelDialog] = useState(false);
  const [openFinishDialog, setOpenFinishDialog] = useState(false);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);

  // const addCandidateSchedule = useAddCandidateSchedule(openingPipeline?.id);
  // const cancelCandidateSchedule = useCancelCandidateSchedule(openingPipeline?.id);
  // const finishCandidateSchedule = useFinishCandidateSchedule(openingPipeline?.id);

  const {
    session: { user, userQuery },
  } = useGlobalProvider();

  const {
    openingPipeline: {
      candidates: { query: candidatesQuery },
    },
  } = useRecruiterProvider();

  const activeSchedule = useMemo(() => {
    if (!candidate) return null;
    return candidate.schedules.find(
      (s) => s.status === 'pending' || s.status === 'confirmed'
    );
  }, [candidate]);

  const pastSchedules = useMemo(() => {
    if (!candidate) return [];
    return candidate.schedules
      .filter((s) => s.status === 'finished' || s.status === 'canceled')
      .sort(
        (a, b) =>
          new Date(b.start_date).getTime() - new Date(a.start_date).getTime()
      );
  }, [candidate]);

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

  useEffect(() => {
    if (open && userQuery.status !== 'pending' && !!user) {
      if (user.provider !== 'google') signInGoogle('recruiter');
      // eslint-disable-next-line react-hooks/set-state-in-effect
      else setIsReady(true);
    }
  }, [open, userQuery.status, user]);

  return (
    <>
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
            <Typography variant='h6'>Schedule</Typography>
          </Stack>
        </DialogTitle>
        <DialogContent dividers>
          {user?.provider !== 'google' && (
            <Alert
              severity='warning'
              sx={{
                mb: 3,
                borderRadius: 1,
              }}
            >
              <Typography variant='body2' sx={{ textAlign: 'center' }}>
                Please sign in with Google to manage schedules.
              </Typography>
            </Alert>
          )}
          {/* Active Schedule or Form */}
          {!isReady || candidatesQuery.status === 'pending' ? (
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '150px',
              }}
            >
              <CircularProgress />
            </Box>
          ) : !activeSchedule ? (
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '150px',
              }}
            >
              <Typography variant='body1' sx={{ mb: 2 }}>
                No active schedules for this candidate.
              </Typography>
              <Button
                onClick={() => setOpenCreateDialog(true)}
                sx={{ textTransform: 'none' }}
                startIcon={<Add />}
                variant='outlined'
              >
                Create Schedule
              </Button>
            </Box>
          ) : (
            <Box>
              <Chip
                label={
                  SCHEDULE_TYPES.find((t) => t.value === activeSchedule.type)
                    ?.label
                }
                size='small'
                color='info'
                sx={{ mb: 2 }}
              />

              <Box sx={{ mb: 1 }}>
                <Typography variant='caption' color='text.secondary'>
                  Start Date & Time
                </Typography>
                <Typography variant='body1'>
                  {formatDate(activeSchedule.start_date)}
                </Typography>
              </Box>

              <Box sx={{ mb: 1 }}>
                <Typography variant='caption' color='text.secondary'>
                  End Date & Time
                </Typography>
                <Typography variant='body1'>
                  {formatDate(activeSchedule.end_date)}
                </Typography>
              </Box>

              {activeSchedule.type === 'assessment' &&
                activeSchedule.assessment?.assessment && (
                  <Box sx={{ mb: 1 }}>
                    <Typography variant='caption' color='text.secondary'>
                      Assessment
                    </Typography>
                    <Typography variant='body1'>
                      {activeSchedule.assessment.assessment.title}
                    </Typography>
                  </Box>
                )}

              <Stack
                direction='row'
                spacing={1}
                justifyContent='flex-end'
                sx={{ mt: 3 }}
              >
                <Button
                  variant='outlined'
                  color='error'
                  onClick={() => setOpenCancelDialog(true)}
                  sx={{ textTransform: 'none' }}
                >
                  Cancel
                </Button>
                <Button
                  variant='contained'
                  color='success'
                  onClick={() => setOpenFinishDialog(true)}
                  sx={{ textTransform: 'none' }}
                >
                  Finish
                </Button>
              </Stack>
            </Box>
          )}

          {/* Past Schedules */}
          {pastSchedules.length > 0 && (
            <>
              <Divider sx={{ my: 3 }} />
              <Stack
                direction='row'
                alignItems='center'
                spacing={1}
                sx={{ mb: 2 }}
              >
                <History />
                <Typography variant='subtitle2' gutterBottom>
                  History
                </Typography>
              </Stack>
              <List sx={{ py: 0 }}>
                {pastSchedules.map((schedule, index) => (
                  <Box key={index}>
                    <ListItem sx={{ px: 0, py: 1.5 }}>
                      <Stack spacing={0.5} sx={{ width: '100%' }}>
                        <Stack direction='row' alignItems='center' spacing={1}>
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
                            schedule.assessment?.assessment && (
                              <Typography
                                variant='caption'
                                color='text.secondary'
                              >
                                {schedule.assessment.assessment.title}
                              </Typography>
                            )}
                        </Stack>
                        <Stack direction='row' spacing={2} alignItems='center'>
                          <Typography variant='caption' color='text.secondary'>
                            {formatDate(schedule.start_date)} -{' '}
                            {formatDate(schedule.end_date)}
                          </Typography>
                          <Chip
                            label={schedule.status}
                            size='small'
                            color={
                              schedule.status === 'finished'
                                ? 'success'
                                : 'default'
                            }
                          />
                        </Stack>
                      </Stack>
                    </ListItem>
                    {index < pastSchedules.length - 1 && <Divider />}
                  </Box>
                ))}
              </List>
            </>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={onClose} sx={{ textTransform: 'none' }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
      <ScheduleCancelDialog
        open={openCancelDialog}
        onClose={() => setOpenCancelDialog(false)}
        candidate={candidate}
        schedule={activeSchedule}
        onSubmit={onClose}
      />
      <ScheduleFinishDialog
        open={openFinishDialog}
        onClose={() => setOpenFinishDialog(false)}
        candidate={candidate}
        schedule={activeSchedule}
        onSubmit={onClose}
      />
      <ScheduleCreateDialog
        open={openCreateDialog}
        candidate={candidate}
        onClose={() => setOpenCreateDialog(false)}
        onSubmit={onClose}
      />
    </>
  );
}

const ScheduleCancelDialog = ({
  open,
  onClose,
  onSubmit,
  schedule,
  candidate,
}) => {
  const { enqueueSnackbar } = useSnackbar();
  const [submitting, setSubmitting] = useState(false);

  const {
    openingPipeline: { data: openingPipeline },
  } = useRecruiterProvider();

  const cancelCandidateSchedule = useCancelCandidateSchedule(
    openingPipeline?.id
  );

  const handleCancel = useCallback(async () => {
    if (!schedule || !candidate) return;
    try {
      setSubmitting(true);
      await cancelCandidateSchedule.mutateAsync({
        candidateId: candidate.id,
        scheduleId: schedule.id,
      });
      enqueueSnackbar('Schedule canceled successfully', {
        variant: 'success',
      });
      onClose();
      onSubmit();
    } catch (err) {
      const errorMessage = err.response?.data || err.data || err.message || err;
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [
    cancelCandidateSchedule,
    candidate,
    schedule,
    enqueueSnackbar,
    onClose,
    onSubmit,
  ]);

  useEffect(() => {
    if (cancelCandidateSchedule.error) {
      const serviceError = cancelCandidateSchedule.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (submitting) setSubmitting(false);
    }
  }, [cancelCandidateSchedule.error, submitting, enqueueSnackbar]);
  return (
    <Dialog
      id='schedule-cancel-dialog'
      open={open}
      onClose={onClose}
      maxWidth='xs'
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle>
        <Typography variant='h6'>Cancel Schedule</Typography>
      </DialogTitle>
      <DialogContent dividers>
        <Typography>
          Are you sure you want to cancel this schedule? This action cannot be
          undone.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          No
        </Button>
        <Button
          disabled={submitting}
          onClick={handleCancel}
          variant='contained'
          color='error'
          sx={{ textTransform: 'none' }}
        >
          Yes, Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};

const ScheduleFinishDialog = ({
  open,
  onClose,
  onSubmit,
  schedule,
  candidate,
}) => {
  const { enqueueSnackbar } = useSnackbar();
  const [submitting, setSubmitting] = useState(false);

  const {
    openingPipeline: { data: openingPipeline },
  } = useRecruiterProvider();

  const finishCandidateSchedule = useFinishCandidateSchedule(
    openingPipeline?.id
  );

  const handleFinish = useCallback(async () => {
    if (!schedule || !candidate) return;
    try {
      setSubmitting(true);
      await finishCandidateSchedule.mutateAsync({
        candidateId: candidate.id,
        scheduleId: schedule.id,
      });
      enqueueSnackbar('Schedule finished successfully', {
        variant: 'success',
      });
      onClose();
      onSubmit();
    } catch (err) {
      const errorMessage = err.response?.data || err.data || err.message || err;
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [
    finishCandidateSchedule,
    candidate,
    schedule,
    enqueueSnackbar,
    onClose,
    onSubmit,
  ]);

  useEffect(() => {
    if (finishCandidateSchedule.error) {
      const serviceError = finishCandidateSchedule.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (submitting) setSubmitting(false);
    }
  }, [finishCandidateSchedule.error, submitting, enqueueSnackbar]);
  return (
    <Dialog
      id='schedule-finish-dialog'
      open={open}
      onClose={onClose}
      maxWidth='xs'
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle>
        <Typography variant='h6'>Finish Schedule</Typography>
      </DialogTitle>
      <DialogContent dividers>
        <Typography>
          Are you sure you want to mark this schedule as completed?
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          No
        </Button>
        <Button
          disabled={submitting}
          onClick={handleFinish}
          variant='contained'
          color='success'
          sx={{ textTransform: 'none' }}
        >
          Yes, Finish
        </Button>
      </DialogActions>
    </Dialog>
  );
};

const ScheduleCreateDialog = ({ open, onClose, onSubmit, candidate }) => {
  const { enqueueSnackbar } = useSnackbar();
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    type: 'interview',
    start_date: null,
    end_date: null,
  });

  const {
    openingPipeline: { data: openingPipeline },
  } = useRecruiterProvider();

  const addCandidateSchedule = useAddCandidateSchedule(openingPipeline?.id);

  const validate = useCallback(() => {
    const err = {};
    if (!form.type) {
      err.type = 'Type is required';
    }

    if (!form.start_date) {
      err.start_date = 'Start date is required';
    }
    if (
      form.end_date &&
      isBefore(new Date(form.end_date), new Date(form.start_date))
    ) {
      err.end_date = 'End date cannot be before start date';
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  }, [form]);

  const handleSave = useCallback(async () => {
    if (!candidate || !validate()) return;

    try {
      setSubmitting(true);
      await addCandidateSchedule.mutateAsync({
        candidateId: candidate.id,
        schedule: form,
      });
      enqueueSnackbar('Schedule created successfully', {
        variant: 'success',
      });
      onClose();
      onSubmit();
    } catch (err) {
      const errorMessage = err.response?.data || err.data || err.message || err;
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [
    validate,
    candidate,
    addCandidateSchedule,
    form,
    enqueueSnackbar,
    onClose,
    onSubmit,
  ]);

  useEffect(() => {
    if (addCandidateSchedule.error) {
      const serviceError = addCandidateSchedule.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (submitting) setSubmitting(false);
    }
  }, [addCandidateSchedule.error, submitting, enqueueSnackbar]);

  return (
    <Dialog
      id='schedule-create-dialog'
      open={open}
      onClose={onClose}
      maxWidth='sm'
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle>
        <Typography variant='h6'>Create Schedule</Typography>
      </DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            select
            label='Type'
            value={form.type}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, type: e.target.value }))
            }
            error={!!errors.type}
            helperText={errors.type}
            fullWidth
          >
            {SCHEDULE_TYPES.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <DateTimePicker
            label='Start Date & Time'
            value={form.start_date}
            onChange={(newValue) =>
              setForm((prev) => ({ ...prev, start_date: newValue }))
            }
            renderInput={(params) => (
              <TextField
                {...params}
                fullWidth
                error={!!errors.start_date}
                helperText={errors.start_date}
              />
            )}
          />

          <DateTimePicker
            label='End Date & Time'
            value={form.end_date}
            onChange={(newValue) =>
              setForm((prev) => ({ ...prev, end_date: newValue }))
            }
            renderInput={(params) => (
              <TextField
                {...params}
                fullWidth
                error={!!errors.end_date}
                helperText={errors.end_date}
              />
            )}
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          Cancel
        </Button>
        <Button
          disabled={submitting}
          onClick={handleSave}
          variant='contained'
          sx={{ textTransform: 'none' }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};
