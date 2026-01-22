'use client';

import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import { useEffect, useState } from 'react';
import { Container, Grid } from '@mui/material';
import Header from '@/app/components/Header';
import ProfileHeader from './components/ProfileHeader';
import HomeMenu from './components/HomeMenu';
import JobOpeningsTable from './components/JobOpeningsTable';
import ScheduleCalendar from '@/app/components/ScheduleCalendar';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import DayDialog from './components/DayDialog';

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
