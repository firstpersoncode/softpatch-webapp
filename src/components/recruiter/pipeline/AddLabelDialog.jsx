'use client';

import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Stack,
  IconButton,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import LabelSelect from '@/components/recruiter/home/LabelSelect';
import { useState } from 'react';
import Dialog from '@/components/Dialog';

export default function AddLabelDialog({
  open,
  onClose,
  candidate,
  currentLabels = [],
}) {
  const [selectedLabels, setSelectedLabels] = useState(currentLabels);

  return (
    <Dialog
      id='add-label-dialog'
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
          <Typography variant='h6'>Add Labels - {candidate?.name}</Typography>
        </Stack>
      </DialogTitle>
      <DialogContent dividers>
        <LabelSelect
          value={selectedLabels}
          onChange={(_, v) => setSelectedLabels(v)}
          placeholder='Select labels'
          textFieldProps={{
            fullWidth: true,
          }}
        />
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          Cancel
        </Button>
        <Button variant='contained' sx={{ textTransform: 'none' }}>
          Save Labels
        </Button>
      </DialogActions>
    </Dialog>
  );
}
