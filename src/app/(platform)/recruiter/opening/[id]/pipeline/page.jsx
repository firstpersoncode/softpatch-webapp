'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Container,
  Typography,
  Stack,
  Button,
  Badge,
  Box,
  Chip,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  CircularProgress,
  Skeleton,
} from '@mui/material';
import { People, Edit as EditIcon, DoneAllOutlined } from '@mui/icons-material';
import { useRouter, useParams } from 'next/navigation';
import { useGlobalProvider } from '@/providers/GlobalProvider';
import Header from '@/components/Header';
import CandidateListDialog from '@/components/recruiter/pipeline/CandidateListDialog';
import CandidateCard from '@/components/recruiter/pipeline/CandidateCard';
import NotesDialog from '@/components/recruiter/pipeline/NotesDialog';
import LogsDialog from '@/components/recruiter/pipeline/LogsDialog';
import ScheduleDialog from '@/components/recruiter/pipeline/ScheduleDialog';
import AddLabelDialog from '@/components/recruiter/pipeline/AddLabelDialog';
import ChangeStatusDialog from '@/components/recruiter/pipeline/ChangeStatusDialog';
import LabelSelect from '@/components/recruiter/LabelSelect';
import Dialog from '@/components/Dialog';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';
import { format } from 'date-fns';
import PipelineDatesDialog from '@/components/recruiter/pipeline/PipelineDatesDialog';
import TalentDetails from '@/components/recruiter/TalentDetails';
import RemoveCandidateDialog from '@/components/recruiter/pipeline/RemoveCandidateDialog';
import FinishPipelineDialog from '@/components/recruiter/pipeline/FinishPipelineDialog';
import AddGroupDialog from '@/components/recruiter/pipeline/AddGroupDialog';
import GroupSelect from '@/components/recruiter/pipeline/GroupSelect';

const MOCK_ASSESSMENTS = [
  { id: '1', title: 'JavaScript Fundamentals' },
  { id: '2', title: 'React Advanced Concepts' },
  { id: '3', title: 'Node.js Backend Development' },
  { id: '4', title: 'System Design' },
];

const MOCK_ACTIVE_SCHEDULE = {
  type: 'interview',
  startDate: '2024-02-10T14:00:00Z',
  endDate: '2024-02-10T15:00:00Z',
};

const MOCK_PAST_SCHEDULES = [
  {
    type: 'assessment',
    startDate: '2024-01-22T09:00:00Z',
    endDate: '2024-01-25T23:59:00Z',
    assessment: { title: 'JavaScript Fundamentals' },
  },
  {
    type: 'interview',
    startDate: '2024-01-28T10:00:00Z',
    endDate: '2024-01-28T11:00:00Z',
  },
  {
    type: 'interview',
    startDate: '2024-01-15T14:00:00Z',
    endDate: '2024-01-15T15:00:00Z',
  },
  {
    type: 'assessment',
    startDate: '2024-01-10T00:00:00Z',
    endDate: '2024-01-12T23:59:00Z',
    assessment: { title: 'React Advanced Concepts' },
  },
];

export default function OpeningPipelinePage() {
  const router = useRouter();
  const params = useParams();
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [dialogType, setDialogType] = useState(null);

  const {
    session: { createCheckSession },
  } = useGlobalProvider();

  const {
    opening: {
      openingDetails: { data: openingDetails, query: openingDetailsQuery },
      setSelectedOpening,
      setIsReady,
    },
    openingPipeline: {
      data: pipeline,
      query: pipelineQuery,
      setIsInPipeline,
      candidates: {
        data: candidates = [],
        query: candidatesQuery,
        filters: filterCandidates,
        setFilters: setFilterCandidates,
      },
    },
  } = useRecruiterProvider();

  const handleBack = useCallback(() => {
    router.replace('/recruiter/home');
  }, [router]);

  const openDialog = useCallback((type) => {
    setDialogType(type);
  }, []);

  const closeDialog = useCallback(() => {
    setDialogType(null);
    setTimeout(() => setSelectedCandidate(null), 200);
  }, []);

  const unacceptedCandidates = useMemo(
    () => candidates.filter((c) => c.status === 'candidate'),
    [candidates]
  );
  const acceptedCandidates = useMemo(
    () => candidates.filter((c) => c.status === 'accepted'),
    [candidates]
  );
  const screeningCandidates = useMemo(
    () => candidates.filter((c) => c.status === 'screening'),
    [candidates]
  );
  const shortlistedCandidates = useMemo(
    () => candidates.filter((c) => c.status === 'shortlisted'),
    [candidates]
  );

  useEffect(() => {
    setIsReady(true);
    setIsInPipeline(true);
    return () => {
      setIsReady(false);
      setIsInPipeline(false);
    };
  }, [setIsReady, setIsInPipeline]);

  useEffect(() => {
    if (params.id) {
      setSelectedOpening(params.id);
    }

    return () => {
      setSelectedOpening(null);
    };
  }, [params.id, setSelectedOpening]);

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'recruiter',
      header: {
        title: 'Welcome Back!',
        content: 'Please sign in to continue managing the pipeline.',
      },
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  useEffect(() => {
    const qs = new URLSearchParams(window.location.search);
    const candidateId = qs.get('candidateId');
    const scheduleId = qs.get('scheduleId');
    if (candidateId && scheduleId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedCandidate(
        candidates.find((c) => c.id === Number(candidateId)) || null
      );
      setTimeout(() => {
        openDialog('schedule');
      }, 500);
    }
  }, [openDialog, candidates]);

  if (openingDetailsQuery.error || pipelineQuery.error) {
    return (
      <Container maxWidth='md' sx={{ pb: 4 }}>
        <Header logoHref='/recruiter/home' onBack={handleBack} />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '400px',
          }}
        >
          <Typography color='error'>
            Failed to load opening pipeline. Please try again.
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <>
      <Container maxWidth='xl' sx={{ pb: 4 }}>
        <Header logoHref='/recruiter/home' onBack={handleBack} />

        <Stack
          direction='row'
          alignItems='flex-end'
          spacing={2}
          sx={{ mt: 2, mb: 1, flexWrap: 'wrap' }}
        >
          <Box>
            {/* Page Title */}
            {openingDetailsQuery.status === 'pending' ? (
              <Skeleton variant='text' width={300} height={40} sx={{ mb: 1 }} />
            ) : (
              <Typography
                variant='h5'
                fontWeight='600'
                sx={{ fontSize: '1.5rem', mb: 1 }}
              >
                {openingDetails?.title ?? 'Untitled'}
              </Typography>
            )}

            {/* Pipeline Info */}
            <Stack direction='row' spacing={2} alignItems='center'>
              <Stack direction='row' spacing={1} alignItems='center'>
                {pipelineQuery.status === 'pending' ? (
                  <Skeleton variant='text' width={150} height={30} />
                ) : (
                  <>
                    <Typography variant='body2' color='text.secondary'>
                      Start:{' '}
                      {format(new Date(pipeline.start_date), 'MMMM dd, yyyy')}
                      {pipeline.end_date
                        ? ` - End: ${format(
                            new Date(pipeline.end_date),
                            'MMMM dd, yyyy'
                          )}`
                        : ''}
                    </Typography>
                    <IconButton
                      size='small'
                      onClick={() => setDialogType('pipeline-dates')}
                      sx={{ color: 'text.secondary' }}
                    >
                      <EditIcon fontSize='small' />
                    </IconButton>
                  </>
                )}
              </Stack>
              {pipelineQuery.status === 'pending' ? (
                <Skeleton variant='text' width={100} height={30} />
              ) : (
                <Chip
                  label={!pipeline.finished_at ? 'Active' : 'Completed'}
                  color={!pipeline.finished_at ? 'success' : 'default'}
                  size='small'
                />
              )}
            </Stack>
          </Box>

          {/* Filter */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Box sx={{ minWidth: 250, maxWidth: 300 }}>
              <LabelSelect
                value={filterCandidates.labels}
                onChange={(_, v) => setFilterCandidates({ labels: v })}
                placeholder='Filter by labels'
                textFieldProps={{
                  size: 'small',
                }}
              />
            </Box>
            <Box sx={{ minWidth: 250, maxWidth: 300 }}>
              <GroupSelect
                value={filterCandidates.groups}
                color='secondary'
                onChange={(_, v) => setFilterCandidates({ groups: v })}
                placeholder='Filter by groups'
                textFieldProps={{
                  size: 'small',
                }}
              />
            </Box>
          </Stack>

          <Stack
            direction='column'
            spacing={1}
            alignItems='flex-end'
            sx={{ flex: 1 }}
          >
            <Badge
              badgeContent={
                candidatesQuery.status === 'pending' ? (
                  <CircularProgress size={10} color='white' />
                ) : (
                  unacceptedCandidates.length
                )
              }
              color='error'
            >
              <Button
                variant='outlined'
                onClick={() => setDialogType('candidate-list')}
                sx={{ textTransform: 'none' }}
                startIcon={<People />}
                color='secondary'
              >
                Candidates
              </Button>
            </Badge>
            <Button
              variant='contained'
              disabled={
                pipelineQuery.status === 'pending' || pipeline.finished_at
              }
              startIcon={
                pipelineQuery.status === 'pending' ? (
                  <CircularProgress size={20} />
                ) : (
                  <DoneAllOutlined />
                )
              }
              sx={{ textTransform: 'none' }}
              onClick={() => setDialogType('finish-pipeline')}
            >
              Finish Pipeline
            </Button>
          </Stack>
        </Stack>

        {/* Pipeline Bars */}
        <Box
          sx={{
            //   display: 'grid',
            //   gridTemplateColumns: 'repeat(3, 1fr)',
            gap: { xs: 2, sm: 0 },
            display: 'flex',
            justifyContent: 'space-between',
            height: 'calc(100vh - 250px)',
            overflowX: 'auto',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              bgcolor: 'divider',
              borderRadius: 2,
              overflow: 'hidden',
              border: '1px solid',
              borderColor: 'divider',
              minWidth: { xs: '420px', sm: '33%' },
              maxWidth: { xs: '420px', sm: '33%' },
            }}
          >
            <Box
              sx={{
                bgcolor: 'warning.light',
                color: 'white',
                px: 2,
                py: 1.5,
                textAlign: 'center',
              }}
            >
              <Typography variant='subtitle1' fontWeight={600}>
                Accepted{' '}
                {candidatesQuery.status === 'pending' ? (
                  <CircularProgress size={12} color='white' sx={{ ml: 1 }} />
                ) : (
                  `(${acceptedCandidates.length})`
                )}
              </Typography>
            </Box>
            <Box
              sx={{
                flex: 1,
                overflowY: 'auto',
                p: 2,
              }}
            >
              {acceptedCandidates.map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  onMenuOpen={() => {
                    setSelectedCandidate(candidate);
                  }}
                  onDetails={() => {
                    setSelectedCandidate(candidate);
                    openDialog('details');
                  }}
                  onNotes={() => {
                    setSelectedCandidate(candidate);
                    openDialog('notes');
                  }}
                  onLogs={() => {
                    setSelectedCandidate(candidate);
                    openDialog('logs');
                  }}
                  onSchedule={() => {
                    setSelectedCandidate(candidate);
                    openDialog('schedule');
                  }}
                  onChangeStatus={() => {
                    setSelectedCandidate(candidate);
                    openDialog('changeStatus');
                  }}
                  onAddGroup={() => {
                    setSelectedCandidate(candidate);
                    openDialog('addGroup');
                  }}
                  onRemove={() => {
                    setSelectedCandidate(candidate);
                    openDialog('remove');
                  }}
                  onAddLabel={() => {
                    setSelectedCandidate(candidate);
                    openDialog('addLabel');
                  }}
                />
              ))}
            </Box>
          </Box>

          {/* Screening Bar */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              bgcolor: 'divider',
              borderRadius: 2,
              overflow: 'hidden',
              border: '1px solid',
              borderColor: 'divider',
              minWidth: { xs: '420px', sm: '33%' },
              maxWidth: { xs: '420px', sm: '33%' },
            }}
          >
            <Box
              sx={{
                bgcolor: 'info.light',
                color: 'white',
                px: 2,
                py: 1.5,
                textAlign: 'center',
              }}
            >
              <Typography variant='subtitle1' fontWeight={600}>
                Review{' '}
                {candidatesQuery.status === 'pending' ? (
                  <CircularProgress size={12} color='white' sx={{ ml: 1 }} />
                ) : (
                  `(${screeningCandidates.length})`
                )}
              </Typography>
            </Box>
            <Box
              sx={{
                flex: 1,
                overflowY: 'auto',
                p: 2,
              }}
            >
              {screeningCandidates.map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  onMenuOpen={() => {
                    setSelectedCandidate(candidate);
                  }}
                  onDetails={() => {
                    setSelectedCandidate(candidate);
                    openDialog('details');
                  }}
                  onNotes={() => {
                    setSelectedCandidate(candidate);
                    openDialog('notes');
                  }}
                  onLogs={() => {
                    setSelectedCandidate(candidate);
                    openDialog('logs');
                  }}
                  onSchedule={() => {
                    setSelectedCandidate(candidate);
                    openDialog('schedule');
                  }}
                  onChangeStatus={() => {
                    setSelectedCandidate(candidate);
                    openDialog('changeStatus');
                  }}
                  onAddGroup={() => {
                    setSelectedCandidate(candidate);
                    openDialog('addGroup');
                  }}
                  onRemove={() => {
                    setSelectedCandidate(candidate);
                    openDialog('remove');
                  }}
                  onAddLabel={() => {
                    setSelectedCandidate(candidate);
                    openDialog('addLabel');
                  }}
                />
              ))}
            </Box>
          </Box>

          {/* Shortlisted Bar */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              bgcolor: 'divider',
              borderRadius: 2,
              overflow: 'hidden',
              border: '1px solid',
              borderColor: 'divider',
              minWidth: { xs: '420px', sm: '33%' },
              maxWidth: { xs: '420px', sm: '33%' },
            }}
          >
            <Box
              sx={{
                bgcolor: 'success.light',
                color: 'white',
                px: 2,
                py: 1.5,
                textAlign: 'center',
              }}
            >
              <Typography variant='subtitle1' fontWeight={600}>
                Shortlisted{' '}
                {candidatesQuery.status === 'pending' ? (
                  <CircularProgress size={12} color='white' sx={{ ml: 1 }} />
                ) : (
                  `(${shortlistedCandidates.length})`
                )}
              </Typography>
            </Box>
            <Box
              sx={{
                flex: 1,
                overflowY: 'auto',
                p: 2,
              }}
            >
              {shortlistedCandidates.map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  onMenuOpen={() => {
                    setSelectedCandidate(candidate);
                  }}
                  onDetails={() => {
                    setSelectedCandidate(candidate);
                    openDialog('details');
                  }}
                  onNotes={() => {
                    setSelectedCandidate(candidate);
                    openDialog('notes');
                  }}
                  onLogs={() => {
                    setSelectedCandidate(candidate);
                    openDialog('logs');
                  }}
                  onSchedule={() => {
                    setSelectedCandidate(candidate);
                    openDialog('schedule');
                  }}
                  onChangeStatus={() => {
                    setSelectedCandidate(candidate);
                    openDialog('changeStatus');
                  }}
                  onAddGroup={() => {
                    setSelectedCandidate(candidate);
                    openDialog('addGroup');
                  }}
                  onRemove={() => {
                    setSelectedCandidate(candidate);
                    openDialog('remove');
                  }}
                  onAddLabel={() => {
                    setSelectedCandidate(candidate);
                    openDialog('addLabel');
                  }}
                />
              ))}
            </Box>
          </Box>
        </Box>
      </Container>

      {/* Candidate List Dialog */}
      <CandidateListDialog
        open={dialogType === 'candidate-list'}
        onClose={closeDialog}
      />

      {/* Candidate Details Dialog */}
      <Dialog
        id='candidate-details-dialog'
        open={dialogType === 'details'}
        onClose={closeDialog}
        maxWidth='md'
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
            <Typography variant='h6'>Candidate Details</Typography>
          </Stack>
        </DialogTitle>
        <DialogContent dividers>
          {selectedCandidate?.talent && (
            <TalentDetails talent={selectedCandidate.talent} />
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={closeDialog} sx={{ textTransform: 'none' }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Notes Dialog */}
      <NotesDialog
        open={dialogType === 'notes'}
        onClose={closeDialog}
        candidate={selectedCandidate}
      />

      {/* Logs Dialog */}
      <LogsDialog
        open={dialogType === 'logs'}
        onClose={closeDialog}
        candidate={selectedCandidate}
      />

      {/* Schedule Dialog */}
      <ScheduleDialog
        open={dialogType === 'schedule'}
        onClose={closeDialog}
        candidate={selectedCandidate}
        activeSchedule={MOCK_ACTIVE_SCHEDULE}
        pastSchedules={MOCK_PAST_SCHEDULES}
        assessments={MOCK_ASSESSMENTS}
        onSave={(data) => console.log('Save schedule:', data)}
        onFinish={(schedule) => console.log('Finish schedule:', schedule)}
      />

      {/* Add Label Dialog */}
      <AddLabelDialog
        open={dialogType === 'addLabel'}
        onClose={closeDialog}
        candidate={selectedCandidate}
      />

      {/* Add Group Dialog */}
      <AddGroupDialog
        open={dialogType === 'addGroup'}
        onClose={closeDialog}
        candidate={selectedCandidate}
      />

      {/* Change Status Dialog */}
      <ChangeStatusDialog
        open={dialogType === 'changeStatus'}
        onClose={closeDialog}
        candidate={selectedCandidate}
        onSubmit={(status) => console.log('Change status to:', status)}
      />

      <RemoveCandidateDialog
        open={dialogType === 'remove'}
        onClose={closeDialog}
        candidate={selectedCandidate}
      />

      {/* Edit Pipeline Dates Dialog */}
      <PipelineDatesDialog
        open={dialogType === 'pipeline-dates'}
        onClose={() => setDialogType(null)}
      />

      {/* Finish Confirmation Dialog */}
      <FinishPipelineDialog
        open={dialogType === 'finish-pipeline'}
        onClose={closeDialog}
      />
    </>
  );
}
