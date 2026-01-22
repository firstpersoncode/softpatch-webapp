'use client';

import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Stack,
  Box,
  Divider,
  Card,
} from '@mui/material';
import Dialog from '@/app/components/Dialog';
import { useMemo } from 'react';
import { getStatus } from '@/app/utils/constants';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';

export default function LogsDialog({ open, onClose, candidate }) {
  const {
    openingPipeline: {
      candidateLogs: { data: candidateLogs = [] },
    },
  } = useRecruiterProvider();
  const logs = useMemo(() => {
    if (!candidate) return [];
    if (!candidateLogs?.length) return [];
    const res = candidateLogs.filter((log) => log.type === 'log');
    return res.map((log) => ({
      ...log,
      owner: log.owner?.talent ?? log.owner?.recruiter,
      content: log.data?.message || '',
      logStatus: log.data?.status || 'info',
    }));
  }, [candidate, candidateLogs]);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Dialog
      id='logs-dialog'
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
          <Typography variant='h6'>Activity Logs</Typography>
        </Stack>
      </DialogTitle>
      <DialogContent dividers>
        {logs.length === 0 ? (
          <Box sx={{ py: 4, textAlign: 'center' }}>
            <Typography color='text.secondary'>No activity logs yet</Typography>
          </Box>
        ) : (
          <Stack spacing={2}>
            {logs.map((note) => (
              <Card variant='outlined' key={note.id} sx={{ borderRadius: 1 }}>
                <Box
                  sx={{
                    height: 6,
                    bgcolor: `${getStatus(note.logStatus).color}.main`,
                  }}
                />
                <Box sx={{ py: 4, px: 2 }}>
                  <Typography variant='body2' sx={{ whiteSpace: 'pre-wrap' }}>
                    {note.content}
                  </Typography>
                </Box>

                <Divider />

                <Box
                  sx={{
                    p: 2,
                    textAlign: 'right',
                    bgcolor: 'grey.50',
                  }}
                >
                  <Typography
                    variant='caption'
                    color='text.secondary'
                    sx={{ display: 'block', fontSize: '0.7rem' }}
                  >
                    {formatDate(note.created_at)} •{' '}
                    {note.owner?.profile?.name ?? 'System'}
                  </Typography>
                </Box>
              </Card>
            ))}
          </Stack>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
