'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  LinearProgress,
  DialogContent,
  Box,
  DialogTitle,
  DialogActions,
  Button,
  Stack,
  Checkbox,
  Typography,
  CardActionArea,
} from '@mui/material';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import Dialog from '@/app/components/Dialog';
import TalentCard from '@/app/components/TalentCard';
import { useAddTalentsAsCandidatePipeline } from '@/app/api/recruiter/opening-pipeline';
import { useSnackbar } from 'notistack';
import TalentDetails from '@/app/components/TalentDetails';

export default function TalentGroupDialog({ open, onClose, onSubmit, group }) {
  const { enqueueSnackbar } = useSnackbar();
  const [selectedTalents, setSelectedTalents] = useState([]);
  const [displayDetails, setDisplayDetails] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    openingPipeline: {
      data: pipeline,
      query: pipelineQuery,
      candidates: { data: candidates = [], query: candidatesQuery },
    },
    talentGroup: { query: talentGroupsQuery },
  } = useRecruiterProvider();

  const addTalentsAsCandidatePipeline = useAddTalentsAsCandidatePipeline(
    pipeline?.id
  );

  const talents = useMemo(() => {
    return group?.talents || [];
  }, [group]);

  const nonRejectedCandidates = useMemo(() => {
    return candidates.filter((c) => c.status !== 'rejected');
  }, [candidates]);

  const availableTalents = useMemo(() => {
    return talents.filter(
      ({ talent }) =>
        !nonRejectedCandidates.map((c) => c.talent.id).includes(talent.id)
    );
  }, [talents, nonRejectedCandidates]);

  const handleSelectAll = () => {
    if (selectedTalents.length === availableTalents.length) {
      setSelectedTalents([]);
    } else {
      setSelectedTalents(availableTalents.map((t) => t.talent.id));
    }
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      await addTalentsAsCandidatePipeline.mutateAsync(selectedTalents);
      enqueueSnackbar('Talents added to pipeline successfully', {
        variant: 'success',
      });
      onClose();
      onSubmit();
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.data?.message || err.message || err;
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (addTalentsAsCandidatePipeline.error) {
      const serviceError = addTalentsAsCandidatePipeline.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (submitting) setSubmitting(false);
    }
  }, [addTalentsAsCandidatePipeline.error, submitting, enqueueSnackbar]);

  return (
    <>
      <Dialog
        id='select-talents-dialog'
        open={open}
        onClose={onClose}
        maxWidth='md'
        fullWidth
      >
        <DialogTitle>{group?.name}</DialogTitle>
        {(talentGroupsQuery.isFetching || candidatesQuery.isFetching) && (
          <LinearProgress color='secondary' />
        )}
        <DialogContent>
          {availableTalents.length > 0 && (
            <CardActionArea
              onClick={handleSelectAll}
              sx={{
                borderBottom: '1px solid',
                borderColor: 'divider',
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'center',
                gap: 3,
                mb: 2,
                px: 0,
                pb: 1,
              }}
            >
              <Checkbox
                color='secondary'
                checked={selectedTalents.length === availableTalents.length}
                indeterminate={
                  selectedTalents.length > 0 &&
                  selectedTalents.length < availableTalents.length
                }
                // onChange={handleSelectAll}
              />
              <Typography variant='caption'>Select All</Typography>
            </CardActionArea>
          )}
          {talents.map(({ talent }) => (
            <Box
              key={talent.id}
              sx={{
                opacity: nonRejectedCandidates.find(
                  (c) => c.talent.id === talent.id
                )
                  ? 0.5
                  : 1,
                pointerEvents: nonRejectedCandidates.find(
                  (c) => c.talent.id === talent.id
                )
                  ? 'none'
                  : 'auto',
              }}
            >
              <TalentCard
                allowSelection
                checked={
                  !!nonRejectedCandidates.find(
                    (c) => c.talent.id === talent.id
                  ) || selectedTalents.includes(talent.id)
                }
                onToggleSelect={(e) => {
                  e.stopPropagation();
                  if (
                    nonRejectedCandidates.find((c) => c.talent.id === talent.id)
                  )
                    return;
                  if (selectedTalents.includes(talent.id)) {
                    setSelectedTalents((prev) =>
                      prev.filter((id) => id !== talent.id)
                    );
                  } else {
                    setSelectedTalents((prev) => [...prev, talent.id]);
                  }
                }}
                talent={talent}
                onClick={() => setDisplayDetails(talent)}
                sx={{ mb: 2 }}
              />
            </Box>
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} sx={{ textTransform: 'none' }}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            variant='contained'
            color='secondary'
            sx={{ textTransform: 'none' }}
            disabled={
              selectedTalents.length === 0 ||
              submitting ||
              pipelineQuery.isFetching ||
              candidatesQuery.isFetching
            }
          >
            Add {selectedTalents.length} Candidate
            {selectedTalents.length > 1 ? 's' : ''}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        id='talent-candidate-details-dialog'
        open={!!displayDetails}
        onClose={() => setDisplayDetails(null)}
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
          {displayDetails && <TalentDetails talent={displayDetails} />}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            onClick={() => setDisplayDetails(null)}
            sx={{ textTransform: 'none' }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
