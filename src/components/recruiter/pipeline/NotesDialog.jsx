'use client';

import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Stack,
  IconButton,
  Checkbox,
  FormControlLabel,
  Box,
  Divider,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import {
  Close as CloseIcon,
  AttachFile as AttachFileIcon,
  Send,
} from '@mui/icons-material';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import Dialog from '@/components/Dialog';

const RichTextField = dynamic(() => import('@/components/RichTextField'), {
  ssr: false,
});

export default function NotesDialog({ open, onClose, candidate, notes = [] }) {
  const [message, setMessage] = useState('');
  const [file, setFile] = useState(null);
  const [sendEmail, setSendEmail] = useState(false);

  const formatDate = (dateString) => {
    if (!dateString) return '';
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
      id='notes-dialog'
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
          <Typography variant='h6'>Notes - {candidate?.name}</Typography>
        </Stack>
      </DialogTitle>
      <DialogContent dividers>
        {/* Message Input */}
        <Box sx={{ mb: 2 }}>
          <RichTextField
            value={message}
            onChange={setMessage}
            // helperText='Write your note here'
          />
        </Box>

        <Stack
          sx={{
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: { xs: 'flex-start', sm: 'space-between' },
            gap: 2,
          }}
        >
          {/* File Upload */}
          <Box>
            <input
              accept='.pdf'
              style={{ display: 'none' }}
              type='file'
              id='note-file-input'
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            <label htmlFor='note-file-input'>
              <Button
                component='span'
                startIcon={<AttachFileIcon />}
                variant='outlined'
                size='small'
                sx={{ textTransform: 'none' }}
              >
                {file ? file.name : 'Attach PDF'}
              </Button>
            </label>
            {file && (
              <IconButton
                size='small'
                onClick={() => setFile(null)}
                sx={{ ml: 1 }}
              >
                <CloseIcon fontSize='small' />
              </IconButton>
            )}
          </Box>

          <Stack
            direction='column'
            justifyContent='flex-start'
            sx={{
              alignItems: { xs: 'flex-start', sm: 'flex-end' },
            }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  checked={sendEmail}
                  onChange={(e) => setSendEmail(e.target.checked)}
                />
              }
              label={
                <Typography variant='caption' sx={{ fontSize: '0.75rem' }}>
                  Send this as email also
                </Typography>
              }
            />

            <Button
              fullWidth
              startIcon={<Send />}
              variant='contained'
              sx={{ textTransform: 'none' }}
            >
              Send
            </Button>
          </Stack>
        </Stack>

        <Divider sx={{ my: 2 }} />

        {notes.length === 0 ? (
          <Typography
            variant='body2'
            color='text.secondary'
            textAlign='center'
            sx={{ py: 3 }}
          >
            No notes yet
          </Typography>
        ) : (
          <List sx={{ p: 0 }}>
            {notes.map((note) => (
              <ListItem
                key={note.id}
                sx={{
                  bgcolor: 'grey.50',
                  borderRadius: 1,
                  mb: 1,
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                }}
              >
                <ListItemText
                  primary={
                    <Typography variant='body2' sx={{ whiteSpace: 'pre-wrap' }}>
                      {note.content}
                    </Typography>
                  }
                  secondary={
                    <Typography variant='caption' color='text.secondary'>
                      {formatDate(note.date)} • {note.author}
                    </Typography>
                  }
                />
                {note.file && (
                  <Typography variant='caption' color='primary' sx={{ mt: 1 }}>
                    📎 {note.file.name}
                  </Typography>
                )}
              </ListItem>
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
