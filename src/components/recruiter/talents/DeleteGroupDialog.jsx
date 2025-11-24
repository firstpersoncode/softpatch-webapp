'use client';

import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from '@mui/material';
import { Warning as WarningIcon } from '@mui/icons-material';
import Dialog from '@/components/Dialog';

export default function DeleteGroupDialog({ open, group, onClose, onConfirm }) {
  const handleConfirm = () => {
    onConfirm(group.id);
  };

  return (
    <Dialog
      id='delete-group-dialog'
      open={open}
      onClose={onClose}
      maxWidth='xs'
      fullWidth
      PaperProps={{
        elevation: 2,
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <WarningIcon color='error' />
          Confirm Delete
        </Box>
      </DialogTitle>
      <DialogContent sx={{ pt: 3, pb: 4 }}>
        <Typography sx={{ mb: 2 }}>
          Are you sure you want to delete the group{' '}
          <strong>&quot;{group?.group_name}&quot;</strong>?
        </Typography>
        <Typography variant='body2' color='text.secondary'>
          This action cannot be undone. All {group?.total_talents} talents in
          this group will be unassigned.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button
          onClick={onClose}
          variant='outlined'
          sx={{ textTransform: 'none' }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleConfirm}
          variant='contained'
          color='error'
          sx={{ textTransform: 'none' }}
        >
          Delete Group
        </Button>
      </DialogActions>
    </Dialog>
  );
}
