'use client';

import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  IconButton,
  Stack,
  TextField,
  MenuItem,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import Dialog from '@/components/Dialog';
import { useState } from 'react';

const STATUS_OPTIONS = [
  { value: 'accepted', label: 'Accepted' },
  { value: 'screening', label: 'Potential' },
  { value: 'shortlisted', label: 'Shortlisted' },
];

export default function ChangeStatusDialog({
  open,
  onClose,
  candidate,
  onSubmit,
}) {
  const [status, setStatus] = useState(candidate?.status || 'accepted');

  const handleSubmit = () => {
    onSubmit?.(status);
    onClose();
  };

  return (
    <Dialog
      id='change-status-dialog'
      open={open}
      onClose={onClose}
      maxWidth='xs'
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
          <Typography variant='h6'>Change Status</Typography>
        </Stack>
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <Typography variant='body2' color='text.secondary'>
            Change status for {candidate?.name || ''}
          </Typography>
          <TextField
            select
            label='Status'
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            fullWidth
          >
            {STATUS_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant='contained'
          sx={{ textTransform: 'none' }}
        >
          Change Status
        </Button>
      </DialogActions>
    </Dialog>
  );
}
