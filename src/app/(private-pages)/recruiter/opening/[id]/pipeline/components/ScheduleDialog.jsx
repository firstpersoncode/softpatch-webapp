'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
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
  Card,
} from '@mui/material';
import { Add, GitHub, Google, History, Launch } from '@mui/icons-material';
import Dialog from '@/app/components/Dialog';
import {
  endOfDay,
  endOfMonth,
  format,
  isBefore,
  setHours,
  startOfDay,
  startOfMonth,
} from 'date-fns';
import { useSnackbar } from 'notistack';
import {
  useAddCandidateSchedule,
  useCancelCandidateSchedule,
  useFinishCandidateSchedule,
} from '@/app/api/recruiter/opening-pipeline';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import { signInGithub, signInGoogle } from '@/app/api/session';
import ScheduleCalendar from '@/app/components/ScheduleCalendar';
import AssessmentList from './AssessmentList';
import Link from 'next/link';

const SCHEDULE_TYPES = [
  { value: 'interview', label: 'Interview' },
  { value: 'assessment', label: 'Assessment' },
];

export default function ScheduleDialog({ open, onClose, candidate }) {
  const [openCancelDialog, setOpenCancelDialog] = useState(false);
  const [openFinishDialog, setOpenFinishDialog] = useState(false);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openDayDialog, setOpenDayDialog] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);

  const {
    session: { user },
  } = useGlobalProvider();

  const {
    openingPipeline: {
      data: openingPipeline,
      candidates: { data: candidates, query: candidatesQuery },
      candidateSchedules: { data: candidateSchedules = [] }
    },
  } = useRecruiterProvider();

  const selectedCandidate = useMemo(() => {
    if (!candidates || !candidates.length || !candidate) return null;
    return candidates.find((c) => c.id === candidate.id);
  }, [candidates, candidate]);

  const activeSchedule = useMemo(() => {
    if (!selectedCandidate) return null;
    if (!candidateSchedules?.length) return null;
    return candidateSchedules.find(
      (s) => s.status === 'pending' || s.status === 'confirmed'
    );
  }, [selectedCandidate, candidateSchedules]);

  const pastSchedules = useMemo(() => {
    if (!selectedCandidate) return [];
    if (!candidateSchedules?.length) return [];
    return candidateSchedules
      .filter((s) => s.status === 'finished' || s.status === 'canceled')
      .sort(
        (a, b) =>
          new Date(b.start_date).getTime() - new Date(a.start_date).getTime()
      );
  }, [selectedCandidate, candidateSchedules]);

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
          {!openingPipeline?.finished_at && user?.provider !== 'google' && (
            <Alert
              severity='warning'
              sx={{
                mb: 3,
                borderRadius: 1,
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Typography variant='body2' sx={{ textAlign: 'center', mb: 1 }}>
                Please sign in with Google to sync your schedules with Google
                Calendar.
              </Typography>
              <Typography variant='body2' sx={{ textAlign: 'center' }}>
                Make sure to use the same email associated with your recruiter
                account.
              </Typography>
              <Box sx={{ mt: 2, textAlign: 'center' }}>
                <Button
                  startIcon={<Google />}
                  variant='contained'
                  onClick={() => signInGoogle('recruiter')}
                  sx={{
                    textTransform: 'none',
                    py: 1.25,
                    fontWeight: 600,
                    borderRadius: 1.5,
                    backgroundColor: '#4787f5',
                    color: 'white',
                    boxShadow: (theme) =>
                      `0 4px 12px ${theme.palette.primary.main}40`,
                    transition: 'all 0.2s',
                    '&:hover': {
                      backgroundColor: '#639cff',
                      color: 'white',
                      boxShadow: (theme) =>
                        `0 6px 16px ${theme.palette.primary.main}60`,
                      transform: 'translateY(-2px)',
                    },
                    '&:active': {
                      transform: 'translateY(0)',
                    },
                  }}
                >
                  Sign in with Google
                </Button>
              </Box>
            </Alert>
          )}
          {/* Active Schedule or Form */}
          {candidatesQuery.status === 'pending' ? (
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
            !openingPipeline?.finished_at && (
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
            )
          ) : (
            !openingPipeline?.finished_at && (
              <Box>
                <Chip
                  label={
                    SCHEDULE_TYPES.find((t) => t.value === activeSchedule.type)
                      ?.label
                  }
                  size='small'
                  color={
                    activeSchedule.type === 'interview' ? 'info' : 'secondary'
                  }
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
                      <Typography
                        variant='caption'
                        color='text.secondary'
                        sx={{ display: 'block' }}
                      >
                        Assessment
                      </Typography>
                      <Link
                        target='_blank'
                        rel='noopener noreferrer'
                        href={`/assessments/scheduled/${activeSchedule.assessment.assessment.title
                          .replace(/[^a-zA-Z]/g, '-')
                          .toLowerCase()}?schedule=${
                          activeSchedule.id
                        }&candidate=${candidate.id}`}
                      >
                        <Button
                          endIcon={<Launch />}
                          sx={{ textTransform: 'none', p: 0, fontWeight: 600 }}
                        >
                          {activeSchedule.assessment.assessment.title}
                        </Button>
                      </Link>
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
            )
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
      />
      <ScheduleFinishDialog
        open={openFinishDialog}
        onClose={() => setOpenFinishDialog(false)}
        candidate={candidate}
        schedule={activeSchedule}
      />
      <ScheduleCreateDialog
        open={openCreateDialog}
        candidate={selectedCandidate}
        onClose={() => setOpenCreateDialog(false)}
        onClickDate={(date) => {
          setSelectedDate(date);
          setOpenDayDialog(true);
        }}
        selected={selectedSlot}
      />
      <DayDialog
        open={openDayDialog}
        onClose={() => setOpenDayDialog(false)}
        selectedDate={selectedDate}
        onSelectSlot={(slot) => {
          // setOpenDayDialog(false);
          // setOpenCreateDialog(false);
          // setTimeout(() => {
          //   setOpenCreateDialog(true);
          // }, 300);
          setSelectedSlot(slot);
        }}
      />
    </>
  );
}

const ScheduleCancelDialog = ({ open, onClose, schedule, candidate }) => {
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
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.data?.message || err.message || err;
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [cancelCandidateSchedule, candidate, schedule, enqueueSnackbar, onClose]);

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

const ScheduleFinishDialog = ({ open, onClose, schedule, candidate }) => {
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
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.data?.message || err.message || err;
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [finishCandidateSchedule, candidate, schedule, enqueueSnackbar, onClose]);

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

const ScheduleCreateDialog = ({
  open,
  onClose,
  onClickDate,
  candidate,
  selected,
}) => {
  const { enqueueSnackbar } = useSnackbar();
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    type: 'interview',
    start_date: null,
    end_date: null,
    assessment: null,
  });

  const {
    session: { user },
  } = useGlobalProvider();

  const {
    entity: { data: entity },
    openingPipeline: {
      data: openingPipeline,
      schedules: { setFilters },
    },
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
    if (form.type === 'assessment' && !form.assessment) {
      err.assessment = 'Assessment is required';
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
        schedule: {
          type: form.type,
          start_date: form.start_date,
          end_date: form.end_date,
          assessment_id: form.assessment ? form.assessment.id : null,
        },
      });
      enqueueSnackbar('Schedule created successfully', {
        variant: 'success',
      });
      onClose();
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.data?.message || err.message || err;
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
  ]);

  useEffect(() => {
    if (open) {
      setForm({
        type: 'interview',
        start_date: null,
        end_date: null,
        assessment: null,
      });
      setFilters({
        start_date: startOfMonth(startOfDay(new Date())),
        end_date: endOfMonth(endOfDay(new Date())),
      });
    }
  }, [open, setFilters]);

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

  useEffect(() => {
    if (selected) {
      setForm((prev) => ({
        ...prev,
        start_date: selected.start_date,
        end_date: selected.end_date,
      }));
    }
  }, [selected]);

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

          {form.type === 'interview' && (
            <Alert severity='info'>
              Please select the Interview&apos;s start and end date & time slot
              by clicking on the calendar below.
            </Alert>
          )}

          {form.type === 'assessment' && (
            <>
              {!entity?.agency?.github_org_slug ? (
                <Alert severity='warning'>
                  <Typography>
                    To schedule an assessment, your agency must configure a
                    GitHub organization.
                  </Typography>
                  <Typography variant='caption' color='grey.600'>
                    If you are not an administrator, please contact your
                    agency&apos;s administrator for assistance.
                  </Typography>
                </Alert>
              ) : user.github_username ? (
                <Alert severity='info'>
                  Please select the Assessment&apos;s deadline date & time slot
                  by clicking on the calendar below.
                </Alert>
              ) : (
                <>
                  <Alert severity='warning'>
                    To schedule an assessment, the recruiter must have their
                    GitHub username linked in their profile.
                  </Alert>
                  <Button
                    variant='contained'
                    onClick={() => signInGithub('recruiter')}
                    sx={{
                      px: 3,
                      py: 1,
                      textTransform: 'none',
                      bgcolor: '#292d30',
                      '&:hover': { bgcolor: '#1f2224' },
                    }}
                    startIcon={<GitHub />}
                  >
                    Authorize GitHub
                  </Button>
                </>
              )}
            </>
          )}

          {(form.type !== 'assessment' ||
            (user.github_username && entity?.agency?.github_org_slug)) && (
            <>
              <ScheduleCalendar
                selected={form.start_date}
                onClickDate={onClickDate}
              />
              {form.start_date && (
                <Typography variant='body2'>
                  Start: {format(new Date(form.start_date), 'MMMM dd, yyyy. p')}
                </Typography>
              )}

              {form.end_date && (
                <Typography variant='body2'>
                  End: {format(new Date(form.end_date), 'MMMM dd, yyyy. p')}
                </Typography>
              )}

              {(errors.start_date || errors.end_date) && (
                <>
                  {errors.start_date && (
                    <Typography
                      variant='caption'
                      color='error'
                      sx={{ mt: 1, display: 'block' }}
                    >
                      {errors.start_date}
                    </Typography>
                  )}
                  {errors.end_date && (
                    <Typography
                      variant='caption'
                      color='error'
                      sx={{ mt: 1, display: 'block' }}
                    >
                      {errors.end_date}
                    </Typography>
                  )}
                </>
              )}
            </>
          )}

          {form.type === 'assessment' &&
            user.github_username &&
            entity?.agency?.github_org_slug && (
              <Box
                sx={{
                  bgcolor: 'grey.50',
                  p: 2,
                  borderRadius: 1,
                  border: '1px solid',
                  borderColor: 'grey.200',
                }}
              >
                <AssessmentList
                  selected={form.assessment}
                  onClickAssessment={(assessment) => {
                    setForm((prev) => ({ ...prev, assessment }));
                  }}
                />

                {errors.assessment && (
                  <Typography
                    variant='caption'
                    color='error'
                    sx={{ mt: 1, display: 'block' }}
                  >
                    {errors.assessment}
                  </Typography>
                )}
              </Box>
            )}
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          Cancel
        </Button>
        <Button
          disabled={
            submitting ||
            (form.type === 'assessment' &&
              !(user.github_username && entity?.agency?.github_org_slug))
          }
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

const DayDialog = ({ open, onClose, onSelectSlot, selectedDate }) => {
  const hourSlots = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => {
      const hour = i.toString().padStart(2, '0');
      return `${hour}:00`;
    });
  }, []);

  return (
    <Dialog
      id='day-schedule-dialog'
      open={open}
      onClose={onClose}
      maxWidth='xs'
      fullWidth
    >
      <DialogTitle>
        <Typography variant='h6' sx={{ fontSize: '1rem' }}>
          {selectedDate?.date &&
            format(new Date(selectedDate.date), 'MMMM dd, yyyy')}
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ pt: 6 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {hourSlots.map((slot, index) => (
            <Slot
              slot={slot}
              schedules={selectedDate?.schedules}
              onSelectSlot={(selected) => {
                const startDate = setHours(
                  new Date(selectedDate.date),
                  parseInt(selected.startHour.split(':')[0], 10)
                );
                const endDate = setHours(
                  new Date(selectedDate.date),
                  parseInt(selected.endHour.split(':')[0], 10)
                );
                onSelectSlot({ start_date: startDate, end_date: endDate });
                onClose();
              }}
              key={index}
            />
          ))}
        </Box>
      </DialogContent>
    </Dialog>
  );
};

const Slot = ({ slot, schedules, onSelectSlot }) => {
  const selectedSlot = useMemo(() => {
    if (!schedules || schedules.length === 0) return false;

    const selectedSlots = schedules.map((s) => {
      const startHour = new Date(s.start_date).getHours();
      const endHour = new Date(s.end_date).getHours();
      return { ...s, startHour, endHour };
    });

    const slotHour = parseInt(slot.split(':')[0], 10);
    return selectedSlots.find(
      (s) => slotHour >= s.startHour && slotHour < s.endHour
    );
  }, [slot, schedules]);

  return (
    <>
      <Button
        fullWidth
        size='large'
        variant='contained'
        sx={{
          height: 64,
          fontWeight: 600,
          textTransform: 'none',
          fontSize: '1.2rem',
        }}
        disabled={!!selectedSlot}
        onClick={() =>
          onSelectSlot({
            startHour: slot,
            endHour: `${(parseInt(slot.split(':')[0], 10) + 1)
              .toString()
              .padStart(2, '0')}:00`,
          })
        }
      >
        {slot} -{' '}
        {`${(parseInt(slot.split(':')[0], 10) + 1)
          .toString()
          .padStart(2, '0')}:00`}
      </Button>

      {selectedSlot && (
        <Card
          sx={{
            mt: -2,
            backgroundColor:
              selectedSlot.type === 'interview' ? 'primary.50' : 'error.50',
            border: '1px solid',
            borderColor:
              selectedSlot.type === 'interview' ? 'primary.main' : 'error.main',
          }}
        >
          <Stack
            flexDirection='row'
            alignItems='flex-start'
            sx={{ p: 2, gap: 1 }}
          >
            <Typography variant='body2' fontWeight='600' sx={{ mb: 0.5 }}>
              {selectedSlot.type[0].toUpperCase() + selectedSlot.type.slice(1)}
            </Typography>

            <Typography variant='body2' sx={{ mb: 0.5 }}>
              with{' '}
              {selectedSlot.candidate?.talent?.profile?.name ??
                'Unknown Candidate'}
            </Typography>
          </Stack>
        </Card>
      )}
    </>
  );
};
