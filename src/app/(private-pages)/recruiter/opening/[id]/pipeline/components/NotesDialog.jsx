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
  Chip,
  Card,
  Grid,
} from '@mui/material';
import {
  Close as CloseIcon,
  AttachFile as AttachFileIcon,
  Send,
  InsertDriveFileOutlined,
  Download,
  Add,
} from '@mui/icons-material';
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Dialog from '@/app/components/Dialog';
import Link from 'next/link';
import { useAddCandidateNote } from '@/app/api/recruiter/opening-pipeline';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import { useSnackbar } from 'notistack';
import RenderRichText from '@/app/components/RenderRichText';

const RichTextField = dynamic(() => import('@/app/components/RichTextField'), {
  ssr: false,
});

export default function NotesDialog({ open, onClose, candidate }) {
  const { enqueueSnackbar } = useSnackbar();
  const [message, setMessage] = useState('');
  const [file, setFile] = useState(null);
  const [sendEmail, setSendEmail] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [openNewNoteDialog, setOpenNewNoteDialog] = useState(false);

  const {
    openingPipeline: {
      data: openingPipeline,
      candidates: { data: candidates = [] },
      candidateNotes: { data: candidateNotes = [] },
    },
  } = useRecruiterProvider();

  const selectedCandidate = useMemo(() => {
    return candidates.find((c) => c.id === candidate?.id) || null;
  }, [candidates, candidate]);

  const addCandidateNote = useAddCandidateNote(openingPipeline?.id);

  const notes = useMemo(() => {
    if (!candidateNotes?.length) return [];
    const res = candidateNotes.filter((note) => note.type === 'note');
    return res.map((note) => ({
      ...note,
      owner: note.owner?.talent ?? note.owner?.recruiter,
      content: note.data?.message || '',
      file: note.files?.[0] || null,
    }));
  }, [candidateNotes]);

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

  const onSubmit = useCallback(async () => {
    if (!selectedCandidate?.id) return;
    try {
      setSubmitting(true);
      await addCandidateNote.mutateAsync({
        candidateId: selectedCandidate.id,
        note: {
          note: message,
          send_email: sendEmail,
          file,
        },
      });
      enqueueSnackbar('Note submitted successfully', {
        variant: 'success',
      });
      setMessage('');
      if (file) setFile(null);
      setOpenNewNoteDialog(false);
    } catch (error) {
      const errorMessage =
        error.response?.data || error.data || error.message || error;
      // enqueueSnackbar(errorMessage, { variant: 'error' });
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [
    selectedCandidate?.id,
    message,
    sendEmail,
    file,
    addCandidateNote,
    enqueueSnackbar,
  ]);

  useEffect(() => {
    if (addCandidateNote.error) {
      const serviceError = addCandidateNote.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      if (submitting) setSubmitting(false);
    }
  }, [addCandidateNote.error, submitting, enqueueSnackbar]);

  return (
    <>
      <Dialog
        id='notes-dialog'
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
            <Typography variant='h6'>Notes</Typography>
          </Stack>
        </DialogTitle>
        <DialogContent dividers sx={{ p: 0 }}>
          <Box
            sx={{
              p: 2,
              bgcolor: 'grey.100',
              boxShadow: 'inset 0 0 5px rgba(0,0,0,0.3)',
            }}
          >
            {!openingPipeline?.finished_at && (
              <Box
                sx={{
                  textAlign: 'right',
                  mb: 2,
                }}
              >
                <Button
                  variant='contained'
                  color='warning'
                  startIcon={<Add />}
                  onClick={() => setOpenNewNoteDialog(true)}
                  sx={{ textTransform: 'none' }}
                >
                  Add Note
                </Button>
              </Box>
            )}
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
              <Stack spacing={2}>
                {notes.map((note) => (
                  <Card key={note.id} sx={{ borderRadius: 1 }}>
                    <Box sx={{ py: 4, px: 2 }}>
                      <RenderRichText content={note.content} />
                      {note.file && (
                        <Stack
                          sx={{ mt: 2 }}
                          direction='row'
                          spacing={2}
                          alignItems='center'
                        >
                          <Chip
                            icon={<InsertDriveFileOutlined />}
                            label={note.file.name}
                            variant='outlined'
                            sx={{ maxWidth: '200px' }}
                          />
                          <Button
                            component={Link}
                            href={note.file.location}
                            target='_blank'
                            size='small'
                            startIcon={<Download />}
                            sx={{ textTransform: 'none' }}
                          >
                            Download
                          </Button>
                        </Stack>
                      )}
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
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={onClose} sx={{ textTransform: 'none' }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        id='new-note-dialog'
        open={openNewNoteDialog}
        onClose={() => setOpenNewNoteDialog(false)}
        maxWidth='md'
        fullWidth
      >
        <DialogTitle>New Note</DialogTitle>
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

            {/* <FormControlLabel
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
            /> */}
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            onClick={() => setOpenNewNoteDialog(false)}
            sx={{ textTransform: 'none' }}
          >
            Close
          </Button>
          <Button
            startIcon={<Send />}
            variant='contained'
            sx={{ textTransform: 'none' }}
            disabled={submitting || message.trim() === ''}
            onClick={onSubmit}
            color='warning'
          >
            Send
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
