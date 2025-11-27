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

export default function AddCandidateDialog({
  open,
  onClose,
}) {

  return (
    <>
      {/* Add Candidates Dialog */}
      <Dialog
        id='add-candidate-dialog'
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
            <Typography variant='h6'>Add Candidates</Typography>
          </Stack>
        </DialogTitle>
        <DialogContent dividers>
          {/* Placeholder content for adding candidates */}
          <Typography>Candidate addition functionality goes here.</Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            onClick={onClose}
            sx={{ textTransform: 'none' }}
          >
            Cancel
          </Button>
          <Button
            onClick={onClose}
            variant='contained'
            sx={{ textTransform: 'none' }}
          >
            Add Candidates
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
