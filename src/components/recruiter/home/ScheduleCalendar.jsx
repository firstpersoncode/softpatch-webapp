'use client';

import { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  DialogTitle,
  DialogContent,
  IconButton,
  Card,
  CardContent,
  Stack,
  CardActionArea,
  LinearProgress,
} from '@mui/material';
import {
  Close as CloseIcon,
  Schedule as ScheduleIcon,
  Assignment as AssignmentIcon,
} from '@mui/icons-material';
import { DateCalendar, PickersDay } from '@mui/x-date-pickers';
import Dialog from '@/components/Dialog';
import Link from 'next/link';
import {
  endOfDay,
  endOfMonth,
  format,
  isSameDay,
  startOfDay,
  startOfMonth,
} from 'date-fns';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';
// Mock schedule data
const mockSchedules = [
  {
    id: 1,
    date: '2025-11-15',
    time: '09:00',
    type: 'Interview',
    title: 'Technical Interview - Senior Frontend Developer',
    candidate: 'John Doe',
    interviewer: 'Sarah Wilson',
    jobTitle: 'Senior Frontend Developer',
    jobId: 1,
    pipelineId: 1,
    candidateId: 1,
    status: 'scheduled',
  },
  {
    id: 2,
    date: '2025-11-15',
    time: '14:00',
    type: 'Interview',
    title: 'Final Interview - DevOps Engineer',
    candidate: 'Mike Johnson',
    interviewer: 'Alex Chen',
    jobTitle: 'DevOps Engineer',
    jobId: 2,
    pipelineId: 2,
    candidateId: 2,
    status: 'scheduled',
  },
  {
    id: 3,
    date: '2025-11-18',
    time: '23:59',
    type: 'Assessment Deadline',
    title: 'Technical Assessment Deadline',
    candidate: 'Emma Smith',
    jobTitle: 'Full Stack Engineer',
    jobId: 3,
    pipelineId: 3,
    candidateId: 3,
    status: 'pending',
  },
  {
    id: 4,
    date: '2025-11-20',
    time: '10:30',
    type: 'Interview',
    title: 'HR Interview - Backend Developer',
    candidate: 'David Brown',
    interviewer: 'Lisa Garcia',
    jobTitle: 'Backend Developer',
    jobId: 4,
    pipelineId: 4,
    candidateId: 4,
    status: 'scheduled',
  },
  {
    id: 5,
    date: '2025-11-22',
    time: '16:00',
    type: 'Interview',
    title: 'Team Interview - UI/UX Designer',
    candidate: 'Sophie Taylor',
    interviewer: 'Design Team',
    jobTitle: 'UI/UX Designer',
    jobId: 5,
    pipelineId: 5,
    candidateId: 5,
    status: 'scheduled',
  },
];

export default function ScheduleCalendar() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [dayDialogOpen, setDayDialogOpen] = useState(false);
  const [calendarDate, setCalendarDate] = useState(new Date());

  const {
    openingPipeline: {
      schedules: { data: schedules = [], query: schedulesQuery, setFilters },
    },
  } = useRecruiterProvider();

  // Get schedules for a specific date
  const getSchedulesForDate = (date) => {
    return schedules.filter((schedule) =>
      isSameDay(new Date(schedule.start_date), date)
    );
  };

  const handleDateChange = (newDate) => {
    const selectedSchedules = getSchedulesForDate(newDate);
    if (selectedSchedules.length > 0) {
      setSelectedDate({
        date: startOfDay(newDate),
        schedules: selectedSchedules,
        hasInterview: selectedSchedules.some((s) => s.type === 'interview'),
        hasDeadline: selectedSchedules.some((s) => s.type === 'assessment'),
      });
      setDayDialogOpen(true);
    }
  };

  const handleMonthChange = (newDate) => {
    console.log('Month changed to:', newDate);
    const startDateOfMonth = startOfMonth(startOfDay(newDate));
    const endDateOfMonth = endOfMonth(endOfDay(newDate));
    setFilters({
      start_date: startDateOfMonth,
      end_date: endDateOfMonth,
    });
  };

  //   const handleViewChange = (newDate) => {
  //     setCalendarDate(newDate);
  //   };

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          border: '1px solid',
          borderColor: 'grey.300',
          borderRadius: 2,
          backgroundColor: 'background.paper',
        }}
      >
        {schedulesQuery.status === 'pending' && <LinearProgress />}
        <DateCalendar
          value={calendarDate}
          onChange={handleDateChange}
          onMonthChange={handleMonthChange}
          // onViewChange={handleViewChange}
          views={['year', 'month', 'day']}
          openTo='day'
          slots={{
            day: (props) => {
              const schedules = getSchedulesForDate(props.day);
              const hasInterview = schedules.some(
                (s) => s.type === 'interview'
              );
              const hasDeadline = schedules.some(
                (s) => s.type === 'assessment'
              );

              return (
                <Box
                  sx={{
                    position: 'relative',
                    border: '0.5px solid',
                    borderColor: 'divider',
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (schedules.length > 0) {
                      setSelectedDate({
                        date: props.day.toISOString().split('T')[0],
                        schedules,
                        hasInterview,
                        hasDeadline,
                      });
                      setDayDialogOpen(true);
                    }
                  }}
                >
                  <Stack
                    flexDirection='row'
                    justifyContent='flex-end'
                    sx={{
                      position: 'absolute',
                      bottom: 4,
                      width: '100%',
                      px: 0.5,
                      zIndex: 100,
                      pointerEvents: 'none',
                    }}
                  >
                    {hasInterview && (
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          backgroundColor: 'primary.main',
                          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                          border: '1px solid',
                          borderColor: 'white',
                        }}
                      />
                    )}
                    {hasDeadline && (
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          backgroundColor: 'error.main',
                          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                          border: '1px solid',
                          borderColor: 'white',
                        }}
                      />
                    )}
                  </Stack>
                  <PickersDay
                    {...props}
                    // hasInterview={hasInterview}
                    // hasDeadline={hasDeadline}
                  />
                </Box>
              );
            },
          }}
          sx={{
            //   width: '100%',
            height: 'auto',
            //   maxWidth: 'none',
            maxHeight: 'none',
            //   '& .MuiPickersSlideTransition-root': {
            //     height: '600px',
            //   },
            '& .MuiPickersCalendarHeader-root': {
              '& .MuiPickersCalendarHeader-label': {
                fontSize: '1rem',
                fontWeight: 600,
              },
              '& .MuiIconButton-root': {
                fontSize: '1.5rem',
              },
            },
            '& .MuiDayCalendar-header': {
              backgroundColor: 'grey.50',
            },
            '& .MuiDayCalendar-weekDayLabel': {
              fontWeight: 600,
              color: 'grey.600',
              // fontSize: '1rem',
              // width: 80,
              // height: 60,
              // margin: '4px',
            },
            '& .MuiDayCalendar-weekContainer': {
              //   margin: 0,
              // justifyContent: 'space-between',
            },
            '& .MuiPickersDay-root': {
              // fontSize: '1.1rem',
              fontWeight: 500,
              // width: 80,
              // height: 80,
              // margin: '4px',
              borderRadius: 2,
              '&:hover': {
                backgroundColor: 'info.light',
                transform: 'scale(1.05)',
                transition: 'all 0.2s ease',
              },
              '&.Mui-selected': {
                backgroundColor: 'info.main',
                '&:hover': {
                  backgroundColor: 'info.dark',
                },
              },
            },
            //   '& .MuiPickersYear-root': {
            //     flexBasis: '100%',
            //   },
          }}
        />

        {/* Legend */}
        <Box
          sx={{
            p: 2,
            backgroundColor: 'grey.50',
            borderRadius: 2,
            display: 'flex',
            gap: 2,
            justifyContent: 'center',
            //   flexWrap: 'wrap',
          }}
        >
          <Button
            startIcon={
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: 'primary.main',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                }}
              />
            }
            sx={{ textTransform: 'none' }}
            variant='outlined'
          >
            <Typography
              variant='body2'
              fontWeight='500'
              color='grey.700'
              sx={{ fontSize: '0.8rem' }}
            >
              Interview
            </Typography>
          </Button>

          <Button
            startIcon={
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: 'error.main',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                }}
              />
            }
            sx={{ textTransform: 'none' }}
            variant='outlined'
            color='error'
          >
            <Typography
              variant='body2'
              fontWeight='500'
              color='grey.700'
              sx={{ fontSize: '0.8rem' }}
            >
              Test Deadline
            </Typography>
          </Button>
        </Box>
      </Box>

      {/* Day Schedule Dialog */}
      <Dialog
        id='day-schedule-dialog'
        open={dayDialogOpen}
        onClose={() => setDayDialogOpen(false)}
        maxWidth='xs'
        fullWidth
      >
        {/* <DialogTitle>
          <Typography variant='h6' sx={{ fontSize: '1rem' }}>
            {selectedDate?.date &&
              format(new Date(selectedDate.date), 'MMMM dd, yyyy')}
          </Typography>
        </DialogTitle> */}

        <DialogContent sx={{ pt: 6 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {selectedDate?.schedules.map((schedule, index) => (
              <Card
                key={index}
                sx={{
                  backgroundColor:
                    schedule.type === 'interview' ? 'primary.50' : 'error.50',
                  border: '1px solid',
                  borderColor:
                    schedule.type === 'interview'
                      ? 'primary.main'
                      : 'error.main',
                  transition: 'all 0.2s ease',
                }}
              >
                <CardActionArea
                  LinkComponent={Link}
                  href={`/recruiter/opening/${schedule.candidate.pipeline?.opening?.id}/pipeline?scheduleId=${schedule.id}&candidateId=${schedule.candidate.id}`}
                >
                  <CardContent sx={{ p: 2 }}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        mb: 1,
                      }}
                    >
                      {schedule.type === 'interview' ? (
                        <ScheduleIcon color='primary' fontSize='small' />
                      ) : (
                        <AssignmentIcon color='error' fontSize='small' />
                      )}
                      <Typography
                        variant='body2'
                        fontWeight='600'
                        color='grey.700'
                      >
                        {format(new Date(schedule.start_date), 'MMM dd, p')}
                        {schedule.end_date
                          ? ` - ${
                              isSameDay(
                                new Date(schedule.start_date),
                                new Date(schedule.end_date)
                              )
                                ? format(new Date(schedule.end_date), 'p')
                                : format(
                                    new Date(schedule.end_date),
                                    'MMM dd, p'
                                  )
                            }`
                          : ''}
                      </Typography>
                    </Box>

                    <Typography
                      variant='body2'
                      fontWeight='600'
                      sx={{ mb: 0.5 }}
                    >
                      {schedule.type[0].toUpperCase() + schedule.type.slice(1)}
                    </Typography>

                    <Typography variant='body2' sx={{ mb: 0.5 }}>
                      {schedule.candidate?.talent?.profile?.name ??
                        'Unknown Candidate'}
                    </Typography>
                    <Typography
                      variant='body2'
                      color='grey.600'
                      sx={{ mb: 0.5, fontSize: '0.8rem' }}
                    >
                      for{' '}
                      {schedule.candidate?.pipeline?.opening?.title ||
                        'Unknown Job'}
                    </Typography>

                    <Typography variant='caption' color='grey.500'>
                      with{' '}
                      {schedule.owner?.recruiter?.profile?.name ??
                        'Unknown Interviewer'}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            ))}
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
}
