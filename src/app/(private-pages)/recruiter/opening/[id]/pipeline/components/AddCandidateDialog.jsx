'use client';

import { useEffect, useState } from 'react';
import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Stack,
} from '@mui/material';
import Dialog from '@/app/components/Dialog';
import TalentGroupList from './TalentGroupList';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import TalentGroupDialog from './TalentGroupDialog';

export default function AddCandidateDialog({ open, onClose }) {
  const [selectedGroup, setSelectedGroup] = useState(null);

  const {
    talentGroup: { setIsReady },
  } = useRecruiterProvider();

  useEffect(() => {
    setIsReady(open);

    return () => {
      setIsReady(false);
    };
  }, [setIsReady, open]);

  return (
    <>
      {/* Add Candidates Dialog */}
      <Dialog
        id='add-candidate-dialog'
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
            <Typography variant='h6' sx={{
              fontSize: '1.05rem',
            }}>Add Candidates from Group</Typography>
          </Stack>
        </DialogTitle>
        <DialogContent dividers>
          <TalentGroupList
            onClickGroup={(group) => {
              setSelectedGroup(group);
            }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={onClose} sx={{ textTransform: 'none' }}>
            Cancel
          </Button>
          {/* <Button
            onClick={onClose}
            variant='contained'
            sx={{ textTransform: 'none' }}
          >
            Add Candidates
          </Button> */}
        </DialogActions>
      </Dialog>

      <TalentGroupDialog
        open={!!selectedGroup}
        group={selectedGroup}
        onClose={() => {
          setSelectedGroup(null);
        }}
        onSubmit={onClose}
      />
    </>
  );
}
