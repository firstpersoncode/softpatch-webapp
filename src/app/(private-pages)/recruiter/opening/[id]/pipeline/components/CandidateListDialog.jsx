'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Dialog as MuiDialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Checkbox,
  Box,
  Typography,
  Stack,
  Chip,
  CircularProgress,
  LinearProgress,
} from '@mui/material';
import {
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Add,
  AccessTime,
} from '@mui/icons-material';
import Dialog from '@/app/components/Dialog';
import AddCandidateDialog from './AddCandidateDialog';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import TalentDetails from '@/app/components/TalentDetails';
import {
  useAcceptCandidatesPipeline,
  useRejectCandidatesPipeline,
} from '@/app/api/recruiter/opening-pipeline';
import { useSnackbar } from 'notistack';

export default function CandidateListDialog({ open, onClose }) {
  const { enqueueSnackbar } = useSnackbar();
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [viewingCandidate, setViewingCandidate] = useState(null);
  const [addCandidatesOpen, setAddCandidatesOpen] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState({
    open: false,
    type: null,
  });
  const [submitting, setSubmitting] = useState(false);

  const {
    openingPipeline: {
      data: pipeline,
      candidates: { data: _candidates = [], query: candidatesQuery },
    },
  } = useRecruiterProvider();

  const acceptCandidatesPipeline = useAcceptCandidatesPipeline(pipeline?.id);
  const rejectCandidatesPipeline = useRejectCandidatesPipeline(pipeline?.id);

  const candidates = useMemo(() => {
    return _candidates.filter((c) => c.status === 'candidate');
  }, [_candidates]);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleClose = () => {
    setSelectedCandidates([]);
    onClose?.();
  };

  const handleToggleCandidate = (candidateId) => {
    setSelectedCandidates((prev) =>
      prev.includes(candidateId)
        ? prev.filter((id) => id !== candidateId)
        : [...prev, candidateId]
    );
  };

  const handleSelectAll = () => {
    if (selectedCandidates.length === candidates.length) {
      setSelectedCandidates([]);
    } else {
      setSelectedCandidates(candidates.map((c) => c.id));
    }
  };

  const handleAccept = () => {
    setConfirmDialog({ open: true, type: 'accept' });
  };

  const handleReject = () => {
    setConfirmDialog({ open: true, type: 'reject' });
  };

  const onAccept = async () => {
    try {
      setSubmitting(true);
      await acceptCandidatesPipeline.mutateAsync(selectedCandidates);
    } catch (error) {
      const errorMessage = err.response?.data?.message || err.data?.message || err.message || err;
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  const onReject = async () => {
    try {
      setSubmitting(true);
      await rejectCandidatesPipeline.mutateAsync(selectedCandidates);
    } catch (error) {
      const errorMessage = err.response?.data?.message || err.data?.message || err.message || err;
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirm = async () => {
    if (confirmDialog.type === 'accept') {
      // onAccept?.(selectedCandidates);
      await onAccept();
    } else if (confirmDialog.type === 'reject') {
      // onReject?.(selectedCandidates);
      await onReject();
    }
    setConfirmDialog({ open: false, type: null });
    handleClose();
  };

  useEffect(() => {
    if (acceptCandidatesPipeline.error || rejectCandidatesPipeline.error) {
      const serviceError =
        acceptCandidatesPipeline.error || rejectCandidatesPipeline.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (submitting) setSubmitting(false);
    }
  }, [
    acceptCandidatesPipeline.error,
    rejectCandidatesPipeline.error,
    submitting,
    enqueueSnackbar,
  ]);

  return (
    <>
      <Dialog
        id='candidate-list-dialog'
        open={open}
        onClose={handleClose}
        maxWidth='md'
        fullWidth
        PaperProps={{
          sx: { borderRadius: 2 },
        }}
      >
        <DialogTitle>
          <Stack direction='row' alignItems='center' spacing={6} sx={{ pt: 2 }}>
            <Stack direction='row' alignItems='center' spacing={2}>
              {candidatesQuery.isFetching ? (
                <CircularProgress size={20} color='secondary' />
              ) : (
                <Chip
                  size='small'
                  label={candidates.length}
                  color='secondary'
                />
              )}
              <Typography variant='h6'>
                Candidate{candidates.length !== 1 ? 's' : ''}
              </Typography>
            </Stack>
            {!pipeline?.finished_at && (
              <Button
                variant='contained'
                onClick={() => setAddCandidatesOpen(true)}
                startIcon={<Add />}
                sx={{ textTransform: 'none' }}
                color='secondary'
              >
                Add Candidates
              </Button>
            )}
          </Stack>
        </DialogTitle>
        {candidatesQuery.isFetching && <LinearProgress />}
        <DialogContent dividers>
          {candidates.length === 0 ? (
            <Box sx={{ py: 4, textAlign: 'center' }}>
              <Typography color='text.secondary'>
                No candidates have applied yet
              </Typography>
            </Box>
          ) : (
            <List sx={{ pt: 0 }}>
              {!pipeline?.finished_at && (
                <ListItem
                  disablePadding
                  sx={{
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'grey.50',
                  }}
                >
                  <Checkbox
                    checked={selectedCandidates.length === candidates.length}
                    indeterminate={
                      selectedCandidates.length > 0 &&
                      selectedCandidates.length < candidates.length
                    }
                    onChange={handleSelectAll}
                    sx={{ ml: 1 }}
                  />
                  <ListItemButton onClick={handleSelectAll} sx={{ flex: 1 }}>
                    <ListItemText
                      primary={
                        <Typography variant='caption' fontWeight={600}>
                          Select All
                        </Typography>
                      }
                    />
                  </ListItemButton>
                </ListItem>
              )}
              {candidates.map((candidate) => (
                <ListItem
                  key={candidate.id}
                  disablePadding
                  sx={{
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  {!pipeline?.finished_at && (
                    <Checkbox
                      checked={selectedCandidates.includes(candidate.id)}
                      onChange={() => handleToggleCandidate(candidate.id)}
                      sx={{ ml: 1 }}
                    />
                  )}
                  <ListItemButton
                    onClick={() => setViewingCandidate(candidate.talent)}
                    sx={{ flex: 1 }}
                  >
                    <ListItemText
                      primary={
                        candidate.talent.profile?.name ??
                        candidate.talent.user?.email ??
                        'Unnamed Talent'
                      }
                      secondary={
                        <Stack spacing={0.5}>
                          <Typography variant='body2' color='text.secondary'>
                            {candidate.talent.user?.email}
                          </Typography>
                          <Stack
                            sx={{ mt: 1 }}
                            direction='row'
                            spacing={0.5}
                            alignItems='center'
                          >
                            <Chip
                              icon={<AccessTime />}
                              label={
                                candidate.self_apply ? 'Self-applied' : 'Added'
                              }
                              size='small'
                              color={candidate.self_apply ? 'info' : 'default'}
                              sx={{ height: 20, fontSize: '0.75rem' }}
                            />

                            <Typography
                              variant='caption'
                              color='text.secondary'
                            >
                              {formatDate(candidate.created_at)}
                            </Typography>
                          </Stack>
                        </Stack>
                      }
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          {!pipeline?.finished_at && (
            <>
              <Button
                disabled={
                  submitting ||
                  candidatesQuery.isFetching ||
                  selectedCandidates.length === 0
                }
                variant='outlined'
                onClick={handleReject}
                startIcon={<CancelIcon />}
                color='error'
                sx={{ textTransform: 'none' }}
              >
                Reject
              </Button>
              <Button
                disabled={
                  submitting ||
                  candidatesQuery.isFetching ||
                  selectedCandidates.length === 0
                }
                variant='outlined'
                startIcon={<CheckCircleIcon />}
                color='success'
                onClick={handleAccept}
                sx={{ textTransform: 'none' }}
              >
                Accept
              </Button>
            </>
          )}
          <Button onClick={handleClose} sx={{ textTransform: 'none' }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Candidate Details Dialog */}
      <Dialog
        id='candidate-details-dialog-from-list'
        open={!!viewingCandidate}
        onClose={() => setViewingCandidate(null)}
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
          {viewingCandidate && <TalentDetails talent={viewingCandidate} />}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            onClick={() => setViewingCandidate(null)}
            sx={{ textTransform: 'none' }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Confirmation Dialog */}
      <MuiDialog
        open={confirmDialog.open}
        onClose={() => setConfirmDialog({ open: false, type: null })}
        maxWidth='xs'
        fullWidth
        PaperProps={{
          sx: { borderRadius: 2 },
        }}
      >
        <DialogTitle sx={{ textTransform: 'capitalize' }}>
          Confirm {confirmDialog.type}
        </DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to {confirmDialog.type}{' '}
            {selectedCandidates.length} candidate
            {selectedCandidates.length !== 1 ? 's' : ''}?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            onClick={() => setConfirmDialog({ open: false, type: null })}
            sx={{ textTransform: 'none' }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            variant='contained'
            color={confirmDialog.type === 'accept' ? 'success' : 'error'}
            sx={{ textTransform: 'none' }}
          >
            Confirm
          </Button>
        </DialogActions>
      </MuiDialog>

      {/* Add Candidates Dialog */}
      <AddCandidateDialog
        open={addCandidatesOpen}
        onClose={() => setAddCandidatesOpen(false)}
      />
    </>
  );
}
