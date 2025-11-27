'use client';

import { useState } from 'react';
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
} from '@mui/material';
import {
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Add,
} from '@mui/icons-material';
import CandidateDetails from './CandidateDetails';
import Dialog from '@/components/Dialog';
import AddCandidateDialog from './AddCandidateDialog';

export default function CandidateListDialog({
  open,
  onClose,
  candidates = [],
  onAccept,
  onReject,
  onAddCandidates,
}) {
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [viewingCandidate, setViewingCandidate] = useState(null);
  const [addCandidatesOpen, setAddCandidatesOpen] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState({
    open: false,
    type: null,
  });

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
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

  const handleConfirm = () => {
    if (confirmDialog.type === 'accept') {
      onAccept?.(selectedCandidates);
    } else if (confirmDialog.type === 'reject') {
      onReject?.(selectedCandidates);
    }
    setConfirmDialog({ open: false, type: null });
    setSelectedCandidates([]);
  };

  return (
    <>
      <Dialog
        id='candidate-list-dialog'
        open={open}
        onClose={onClose}
        maxWidth='md'
        fullWidth
        PaperProps={{
          sx: { borderRadius: 2 },
        }}
      >
        <DialogTitle>
          <Stack direction='row' alignItems='center' spacing={6} sx={{ pt: 2 }}>
            <Stack direction='row' alignItems='center' spacing={2}>
              <Chip size='small' label={candidates.length} color='primary' />
              <Typography variant='h6'>
                Candidate{candidates.length !== 1 ? 's' : ''}
              </Typography>
            </Stack>
            <Button
              variant='contained'
              onClick={() => setAddCandidatesOpen(true)}
              startIcon={<Add />}
              sx={{ textTransform: 'none' }}
            >
              Add Candidates
            </Button>
          </Stack>
        </DialogTitle>
        <DialogContent dividers>
          {candidates.length === 0 ? (
            <Box sx={{ py: 4, textAlign: 'center' }}>
              <Typography color='text.secondary'>
                No candidates have applied yet
              </Typography>
            </Box>
          ) : (
            <List sx={{ pt: 0 }}>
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
              {candidates.map((candidate) => (
                <ListItem
                  key={candidate.id}
                  disablePadding
                  sx={{
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Checkbox
                    checked={selectedCandidates.includes(candidate.id)}
                    onChange={() => handleToggleCandidate(candidate.id)}
                    sx={{ ml: 1 }}
                  />
                  <ListItemButton
                    onClick={() => setViewingCandidate(candidate)}
                    sx={{ flex: 1 }}
                  >
                    <ListItemText
                      primary={candidate.name}
                      secondary={
                        <Stack spacing={0.5}>
                          <Typography variant='body2' color='text.secondary'>
                            {candidate.email}
                          </Typography>
                          <Typography variant='caption' color='text.secondary'>
                            Applied: {formatDate(candidate.appliedDate)}
                          </Typography>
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
          <Button
            disabled={selectedCandidates.length === 0}
            variant='outlined'
            onClick={handleReject}
            startIcon={<CancelIcon />}
            color='error'
            sx={{ textTransform: 'none' }}
          >
            Reject
          </Button>
          <Button
            disabled={selectedCandidates.length === 0}
            variant='outlined'
            startIcon={<CheckCircleIcon />}
            color='success'
            onClick={handleAccept}
            sx={{ textTransform: 'none' }}
          >
            Accept
          </Button>
          <Button onClick={onClose} sx={{ textTransform: 'none' }}>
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
          {viewingCandidate && (
            <CandidateDetails candidate={viewingCandidate} />
          )}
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
        <DialogTitle>
          Confirm {confirmDialog.type === 'accept' ? 'Accept' : 'Reject'}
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
