'use client';

import Header from '@/components/Header';
import CreateGroupDialog from '@/components/recruiter/talents/CreateGroupDialog';
import DeleteGroupDialog from '@/components/recruiter/talents/DeleteGroupDialog';
import EditGroupDialog from '@/components/recruiter/talents/EditGroupDialog';
import TalentGroupTable from '@/components/recruiter/talents/TalentGroupTable';
import { useGlobalProvider } from '@/providers/GlobalProvider';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';
import { Button, Container, Stack, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

export default function TalentsPage() {
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState(null);

  const {
    session: { createCheckSession },
  } = useGlobalProvider();

  const {
    talentGroup: { setIsReady },
  } = useRecruiterProvider();

  const router = useRouter();

  const handleBack = useCallback(() => {
    router.replace('/recruiter/home');
  }, [router]);

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'recruiter',
      header: {
        title: 'Welcome Back!',
        content: 'Please sign in to continue manage your talent groups.',
      },
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  useEffect(() => {
    setIsReady(true);

    return () => {
      setIsReady(false);
    };
  }, [setIsReady]);

  return (
    <>
      <Container maxWidth='md' sx={{ pb: 4 }}>
        <Header logoHref='/recruiter/home' onBack={handleBack} />
        <Typography
          variant='h4'
          component='h1'
          sx={{
            fontWeight: 700,
            mt: 4,
            mb: 1,
          }}
        >
          Talent Groups
        </Typography>
        <Typography sx={{ mb: 6 }} variant='body2' color='text.secondary'>
          Organize and manage your talent groups with labels for easy access
        </Typography>
        <TalentGroupTable
          onCreate={() => {
            setOpenCreateDialog(true);
          }}
          onEdit={(group) => {
            setSelectedGroup(group);
            setOpenEditDialog(true);
          }}
          onDelete={(group) => {
            setSelectedGroup(group);
            setOpenDeleteDialog(true);
          }}
        />
        <Stack
          direction='row'
          justifyContent='flex-end'
          spacing={2}
          sx={{ mt: 2 }}
        >
          <Button onClick={handleBack} variant='outlined' sx={{ px: 3, py: 1 }}>
            Back
          </Button>
        </Stack>
      </Container>

      {/* Dialogs */}
      <CreateGroupDialog
        open={openCreateDialog}
        onClose={() => {
          setOpenCreateDialog(false);
        }}
      />

      {selectedGroup && (
        <>
          <EditGroupDialog
            open={openEditDialog}
            group={selectedGroup}
            onClose={() => {
              setOpenEditDialog(false);
            }}
          />
          <DeleteGroupDialog
            open={openDeleteDialog}
            group={selectedGroup}
            onClose={() => {
              setOpenDeleteDialog(false);
            }}
          />
        </>
      )}
    </>
  );
}
