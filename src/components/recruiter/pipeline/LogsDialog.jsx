'use client';

import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  IconButton,
  Stack,
  Box,
  List,
  ListItem,
  Divider,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import Dialog from '@/components/Dialog';

export default function LogsDialog({ open, onClose, candidate, logs = [] }) {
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
          <Typography variant='h6'>
            Activity Logs - {candidate?.name || ''}
          </Typography>
        </Stack>
      </DialogTitle>
      <DialogContent dividers>
        {logs.length === 0 ? (
          <Box sx={{ py: 4, textAlign: 'center' }}>
            <Typography color='text.secondary'>No activity logs yet</Typography>
          </Box>
        ) : (
          <List sx={{ py: 0 }}>
            {logs.map((log, index) => (
              <Box key={index}>
                <ListItem
                  sx={{
                    px: 0,
                    py: 2,
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                  }}
                >
                  <Stack spacing={0.5} sx={{ width: '100%' }}>
                    <Typography variant='body2'>{log.description}</Typography>
                    <Stack
                      direction='row'
                      spacing={1}
                      sx={{ mt: 0.5 }}
                      flexWrap='wrap'
                    >
                      <Typography variant='caption' color='text.secondary'>
                        {formatDate(log.date)}
                      </Typography>
                      {log.owner && (
                        <>
                          <Typography variant='caption' color='text.secondary'>
                            •
                          </Typography>
                          <Typography
                            variant='caption'
                            color='text.secondary'
                            fontWeight={500}
                          >
                            {log.owner}
                          </Typography>
                        </>
                      )}
                    </Stack>
                  </Stack>
                </ListItem>
                {index < logs.length - 1 && <Divider />}
              </Box>
            ))}
          </List>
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
