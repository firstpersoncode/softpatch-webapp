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
  IconButton,
  Menu,
  MenuItem as MenuItemComponent,
  Badge,
  Stack,
  Chip,
} from '@mui/material';
import {
  Close as CloseIcon,
  MoreVert as MoreVertIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
} from '@mui/icons-material';
import CandidateDetails from './CandidateDetails';
import Dialog from '@/components/Dialog';

export default function CandidateListDialog({
  open,
  onClose,
  candidates = [],
  onAccept,
  onReject,
  onAddCandidates,
}) {
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [viewingCandidate, setViewingCandidate] = useState(null);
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

  const handleActionMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleActionMenuClose = () => {
    setAnchorEl(null);
  };

  const handleAccept = () => {
    setConfirmDialog({ open: true, type: 'accept' });
    handleActionMenuClose();
  };

  const handleReject = () => {
    setConfirmDialog({ open: true, type: 'reject' });
    handleActionMenuClose();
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
          <Stack
            direction='row'
            alignItems='center'
            justifyContent='space-between'
          >
            <Stack direction='row' alignItems='center' spacing={1}>
              <Typography variant='h6'>Candidates</Typography>
              <Chip size='small' label={candidates.length} color='primary' />
            </Stack>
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
            <>
              {selectedCandidates.length > 0 && (
                <Box
                  sx={{ mb: 2, display: 'flex', gap: 1, alignItems: 'center' }}
                >
                  <Typography variant='body2' color='primary' fontWeight={500}>
                    {selectedCandidates.length} selected
                  </Typography>
                  <IconButton
                    size='small'
                    onClick={handleActionMenuOpen}
                    sx={{ ml: 'auto' }}
                  >
                    <MoreVertIcon />
                  </IconButton>
                </Box>
              )}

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
                            <Typography
                              variant='caption'
                              color='text.secondary'
                            >
                              Applied: {formatDate(candidate.appliedDate)}
                            </Typography>
                          </Stack>
                        }
                      />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            </>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            variant='outlined'
            onClick={onAddCandidates}
            sx={{ textTransform: 'none', mr: 'auto' }}
          >
            Add Candidates
          </Button>
          <Button onClick={onClose} sx={{ textTransform: 'none' }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleActionMenuClose}
      >
        <MenuItemComponent onClick={handleAccept}>
          <CheckCircleIcon fontSize='small' sx={{ mr: 1 }} color='success' />
          Accept Candidates
        </MenuItemComponent>
        <MenuItemComponent onClick={handleReject}>
          <CancelIcon fontSize='small' sx={{ mr: 1 }} color='error' />
          Reject Candidates
        </MenuItemComponent>
      </Menu>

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
    </>
  );
}
