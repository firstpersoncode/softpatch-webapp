'use client';

import { useGlobalProvider } from '@/providers/GlobalProvider';
import { useEffect, useState } from 'react';
import { Container, Grid } from '@mui/material';
import Header from '@/components/Header';
import ProfileHeader from '@/components/recruiter/home/ProfileHeader';
import HomeMenu from '@/components/recruiter/home/HomeMenu';
import JobOpeningsTable from '@/components/recruiter/home/JobOpeningsTable';
import ScheduleCalendar from '@/components/recruiter/ScheduleCalendar';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';
import DayDialog from '@/components/recruiter/home/DayDialog';

export default function RecruiterHome() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [dayDialogOpen, setDayDialogOpen] = useState(false);
  const {
    session: { createCheckSession },
  } = useGlobalProvider();

  const {
    opening: { setIsReady },
  } = useRecruiterProvider();

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'recruiter',
      header: {
        title: 'Welcome Back!',
        content: 'Please sign in to continue.',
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
      <Container maxWidth='xl' sx={{ pb: 4 }}>
        <Header actions={<HomeMenu />} />
        <ProfileHeader />
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 3.5 }}>
            <ScheduleCalendar
              onClickDate={(date) => {
                setSelectedDate(date);
                setDayDialogOpen(true);
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 8.5 }}>
            <JobOpeningsTable />
          </Grid>
        </Grid>
      </Container>

      <DayDialog
        open={dayDialogOpen}
        onClose={() => setDayDialogOpen(false)}
        selectedDate={selectedDate}
      />
    </>
  );
}
