'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
} from '@mui/material';
import ManageTalentsDialog from './ManageTalentsDialog';
import TalentCard from '@/app/components/TalentCard';
import Dialog from '@/app/components/Dialog';
import LabelSelect from '@/app/components/LabelSelect';
import { useUpdateTalentGroup } from '@/app/api/recruiter/talent-group';
import { useSnackbar } from 'notistack';
import TalentDetails from '@/app/components/TalentDetails';

export default function EditGroupDialog({ open, group, onClose }) {
  const { enqueueSnackbar } = useSnackbar();
  const [form, setForm] = useState({
    name: '',
    labels: [],
    talents: [],
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [openManageTalents, setOpenManageTalents] = useState(false);
  const [openTalentDetails, setOpenTalentDetails] = useState(false);
  const [selectedTalent, setSelectedTalent] = useState(null);

  const updateTalentGroup = useUpdateTalentGroup();

  const validation = useCallback(() => {
    const e = {};
    if (!form.name.trim()) e.name = 'Group name is required';

    if (form.talents.length > 20)
      e.talents = 'Maximum of 20 talents are allowed';

    setErrors(e);
    return Object.keys(e).length === 0;
  }, [form]);

  const onSubmit = useCallback(async () => {
    if (!validation()) {
      return;
    }

    try {
      setSubmitting(true);
      await updateTalentGroup.mutateAsync({
        id: group.id,
        name: form.name.trim(),
        labels: form.labels,
        talents: form.talents,
      });
      //   console.log(form);
      enqueueSnackbar('Talent group created successfully', {
        variant: 'success',
      });
      onClose();
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.data?.message || err.message || err;
      // enqueueSnackbar(errorMessage, { variant: 'error' });
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [validation, group, updateTalentGroup, form, enqueueSnackbar, onClose]);

  useEffect(() => {
    if (open && group) {
      setForm({
        name: group.name || '',
        labels: group.labels || [],
        talents:
          group.talents?.length > 0 ? group.talents.map((t) => t.talent) : [],
      });
    }
  }, [open, group]);

  useEffect(() => {
    if (updateTalentGroup.error) {
      const serviceError = updateTalentGroup.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      if (submitting) setSubmitting(false);
    }
  }, [updateTalentGroup.error, submitting, enqueueSnackbar]);

  return (
    <>
      <Dialog
        id='edit-group-dialog'
        open={open}
        onClose={onClose}
        maxWidth='sm'
        fullWidth
        PaperProps={{
          elevation: 2,
          sx: { borderRadius: 2 },
        }}
      >
        <DialogTitle>Edit Talent Group</DialogTitle>
        <DialogContent>
          <Box
            sx={{
              position: 'sticky',
              top: 0,
              zIndex: 10,
              backgroundColor: 'background.paper',
              pb: 1,
            }}
          >
            <TextField
              label='Group Name'
              placeholder='e.g., Frontend Developers'
              value={form.name}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, name: e.target.value }));
                setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              error={Boolean(errors.name)}
              helperText={errors.name}
              fullWidth
              autoFocus
              required
              sx={{ my: 1 }}
              color='secondary'
            />

            <LabelSelect
              value={form.labels}
              onChange={(_, v) => {
                setForm((prev) => ({ ...prev, labels: v }));
                setErrors((prev) => ({ ...prev, labels: undefined }));
              }}
              error={!!errors.labels}
              helperText={errors.labels}
            />

            <Box
              sx={{
                mt: 2,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Box sx={{ fontWeight: 600 }}>Talents</Box>
              <Button
                onClick={() => setOpenManageTalents(true)}
                variant='text'
                sx={{ textTransform: 'none' }}
                color='secondary'
              >
                Add Talents
              </Button>
            </Box>
          </Box>

          {form.talents.length === 0 ? (
            <Box sx={{ color: 'text.secondary', fontSize: 14 }}>
              No talents assigned.
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {form.talents.map((t) => (
                <TalentCard
                  key={t.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTalent(t);
                    setOpenTalentDetails(true);
                  }}
                  talent={t}
                  onRemove={(e) => {
                    e.stopPropagation();
                    setForm((prev) => ({
                      ...prev,
                      talents: prev.talents.filter((x) => x.id !== t.id),
                    }));
                    setErrors((prev) => ({ ...prev, talents: undefined }));
                  }}
                  showLastActive={false}
                />
              ))}
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            onClick={onClose}
            variant='outlined'
            sx={{ textTransform: 'none' }}
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            onClick={onSubmit}
            variant='contained'
            sx={{ textTransform: 'none' }}
            disabled={submitting}
            color='secondary'
          >
            {submitting ? 'Updating...' : 'Update Group'}
          </Button>
        </DialogActions>
      </Dialog>

      <ManageTalentsDialog
        open={openManageTalents}
        onClose={() => setOpenManageTalents(false)}
        allowSelection
        selected={form.talents.map((t) => t.talent ?? t)}
        onSelect={(selected) => {
          setForm((prev) => {
            const ids = new Set(prev.talents.map((p) => p.id));
            let currTalents = [
              ...prev.talents.filter((p) =>
                selected.map((s) => s.id).includes(p.id)
              ),
            ];
            selected.forEach((s) => {
              if (!ids.has(s.id)) {
                currTalents = [s, ...currTalents];
              }
            });
            return { ...prev, talents: currTalents };
          });

          setErrors((prev) => ({ ...prev, talents: undefined }));
        }}
      />

      <Dialog
        id='talent-details-dialog'
        open={openTalentDetails}
        onClose={() => {
          setOpenTalentDetails(false);
          setSelectedTalent(null);
        }}
        maxWidth='md'
        fullWidth
        PaperProps={{ sx: { borderRadius: 2 } }}
      >
        <DialogTitle>Talent Details</DialogTitle>
        <DialogContent>
          {selectedTalent && <TalentDetails talent={selectedTalent} />}
        </DialogContent>
      </Dialog>
    </>
  );
}
