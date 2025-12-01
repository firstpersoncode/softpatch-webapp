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
} from '@mui/material';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';
import Dialog from '@/components/Dialog';
import TalentCard from '../talents/TalentCard';
import { useAddTalentsAsCandidatePipeline } from '@/services/recruiter/opening-pipeline';
import { useSnackbar } from 'notistack';
import TalentDetails from '../TalentDetails';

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

  const excludeCandidates = useMemo(() => {
    return talents.filter(
      ({ talent }) => !candidates.map((c) => c.talent.id).includes(talent.id)
    );
  }, [talents, candidates]);

  const handleSelectAll = () => {
    if (selectedTalents.length === excludeCandidates.length) {
      setSelectedTalents([]);
    } else {
      setSelectedTalents(excludeCandidates.map((t) => t.talent.id));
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
      const errorMessage = err.response?.data || err.data || err.message || err;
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
        maxWidth='sm'
        fullWidth
      >
        <DialogTitle>{group?.name}</DialogTitle>
        {(talentGroupsQuery.isFetching || candidatesQuery.isFetching) && (
          <LinearProgress />
        )}
        <DialogContent>
          {excludeCandidates.length > 0 && (
            <Stack
              direction='row'
              alignItems='center'
              spacing={3}
              sx={{ borderBottom: '1px solid', borderColor: 'divider' }}
            >
              <Checkbox
                checked={selectedTalents.length === excludeCandidates.length}
                indeterminate={
                  selectedTalents.length > 0 &&
                  selectedTalents.length < excludeCandidates.length
                }
                onChange={handleSelectAll}
                sx={{ ml: 1 }}
              />
              <Typography variant='caption'>Select All</Typography>
            </Stack>
          )}
          {talents.map(({ talent }) => (
            <Box
              key={talent.id}
              sx={{
                opacity: candidates.find((c) => c.talent.id === talent.id)
                  ? 0.5
                  : 1,
                pointerEvents: candidates.find((c) => c.talent.id === talent.id)
                  ? 'none'
                  : 'auto',
              }}
            >
              <TalentCard
                allowSelection
                checked={
                  !!candidates.find((c) => c.talent.id === talent.id) ||
                  selectedTalents.includes(talent.id)
                }
                onToggleSelect={(e) => {
                  e.stopPropagation();
                  if (candidates.find((c) => c.talent.id === talent.id)) return;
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
