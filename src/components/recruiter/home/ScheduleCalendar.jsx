'use client';

import React, { useState, useMemo } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Grid,
  Card,
  CardContent,
  Chip,
  Badge,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Avatar,
} from '@mui/material';
import {
  Close as CloseIcon,
  Schedule as ScheduleIcon,
  Assignment as AssignmentIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
  AccessTime as AccessTimeIcon,
} from '@mui/icons-material';
import { DateCalendar, PickersDay } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { styled } from '@mui/material/styles';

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
    pipelineId: 1,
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
    pipelineId: 2,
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
    pipelineId: 3,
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
    pipelineId: 4,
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
    pipelineId: 5,
    status: 'scheduled',
  },
];

// Styled PickersDay for custom day rendering
const StyledPickersDay = styled(PickersDay)(
  ({ theme, hasInterview, hasDeadline }) => ({
    position: 'relative',
    // fontSize: '1.1rem',
    fontWeight: 500,
    // width: 80,
    // height: 80,
    // margin: 4,
    borderRadius: 8,
    cursor: (hasInterview || hasDeadline) ? 'pointer' : 'default',
    '&:hover': (hasInterview || hasDeadline) ? {
      transform: 'scale(1.05)',
      boxShadow: theme.shadows[4],
    } : {
      backgroundColor: theme.palette.action.hover,
    },
    // Interview indicator (left dot)
    '&::before': hasInterview ? {
      content: '""',
      position: 'absolute',
      bottom: 8,
      left: '25%',
      transform: 'translateX(-50%)',
      width: 8,
      height: 8,
      borderRadius: '50%',
      backgroundColor: theme.palette.primary.main,
      boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
    } : {},
    // Deadline indicator (right dot)
    '&::after': hasDeadline ? {
      content: '""',
      position: 'absolute',
      bottom: 8,
      right: '25%',
      transform: 'translateX(50%)',
      width: 8,
      height: 8,
      borderRadius: '50%',
      backgroundColor: theme.palette.error.main,
      boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
    } : {},
    transition: 'all 0.2s ease-in-out',
  })
);

export default function ScheduleCalendar() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [dayDialogOpen, setDayDialogOpen] = useState(false);
  const [calendarDate, setCalendarDate] = useState(new Date());

  // Get schedules for a specific date
  const getSchedulesForDate = (date) => {
    const dateString = date.toISOString().split('T')[0];
    return mockSchedules.filter((schedule) => schedule.date === dateString);
  };

  const handleDateChange = (newDate) => {
    const schedules = getSchedulesForDate(newDate);
    if (schedules.length > 0) {
      setSelectedDate({
        date: newDate.toISOString().split('T')[0],
        schedules,
        hasInterview: schedules.some((s) => s.type === 'Interview'),
        hasDeadline: schedules.some((s) => s.type === 'Assessment Deadline'),
      });
      setDayDialogOpen(true);
    }
  };

//   const handleViewChange = (newDate) => {
//     setCalendarDate(newDate);
//   };



  return (
    <>

       <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <DateCalendar
            value={calendarDate}
            onChange={handleDateChange}
            // onViewChange={handleViewChange}
            views={['year', 'month', 'day']}
            openTo="day"
            slots={{
              day: StyledPickersDay,
            }}
            slotProps={{
              day: (ownerState) => {
                const schedules = getSchedulesForDate(ownerState.day);
                const hasInterview = schedules.some((s) => s.type === 'Interview');
                const hasDeadline = schedules.some((s) => s.type === 'Assessment Deadline');

                return {
                  hasInterview,
                  hasDeadline,
                  onClick: () => {
                    if (schedules.length > 0) {
                      setSelectedDate({
                        date: ownerState.day.toISOString().split('T')[0],
                        schedules,
                        hasInterview,
                        hasDeadline,
                      });
                      setDayDialogOpen(true);
                    }
                  },
                };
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
                paddingLeft: 2,
                paddingRight: 2,
                marginBottom: 3,
                '& .MuiPickersCalendarHeader-label': {
                  fontSize: '1.5rem',
                  fontWeight: 600,
                },
                '& .MuiIconButton-root': {
                  fontSize: '1.5rem',
                },
              },
              '& .MuiDayCalendar-header': {
                marginBottom: 2,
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
                margin: 0,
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
                  backgroundColor: 'primary.50',
                  transform: 'scale(1.05)',
                  transition: 'all 0.2s ease',
                },
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                },
              },
            //   '& .MuiPickersYear-root': {
            //     flexBasis: '100%',
            //   },
            }}
          />
        </Box>

        {/* Legend */}
        <Box
          sx={{
            mt: 4,
            p: 3,
            backgroundColor: 'grey.50',
            borderRadius: 2,
            display: 'flex',
            gap: 4,
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: '50%',
                backgroundColor: 'primary.main',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
              }}
            />
            <Typography variant='body2' fontWeight='500' color='grey.700'>
              Interview Scheduled
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: '50%',
                backgroundColor: 'error.main',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
              }}
            />
            <Typography variant='body2' fontWeight='500' color='grey.700'>
              Assessment Deadline
            </Typography>
          </Box>
        </Box>

      {/* Day Schedule Dialog */}
      <Dialog
        open={dayDialogOpen}
        onClose={() => setDayDialogOpen(false)}
        maxWidth='sm'
        fullWidth
      >
        <DialogTitle>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Typography variant='h6'>
              Schedule for{' '}
              {selectedDate?.date &&
                new Date(selectedDate.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
            </Typography>
            <IconButton onClick={() => setDayDialogOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {selectedDate?.schedules.map((schedule, index) => (
              <Card
                key={index}
                sx={{
                  backgroundColor: schedule.type === 'Interview' ? 'primary.50' : 'error.50',
                  border: '1px solid',
                  borderColor: schedule.type === 'Interview' ? 'primary.main' : 'error.main',
                  transition: 'all 0.2s ease',
                }}
              >
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    {schedule.type === 'Interview' ? (
                      <ScheduleIcon color="primary" fontSize="small" />
                    ) : (
                      <AssignmentIcon color="error" fontSize="small" />
                    )}
                    <Typography variant="body2" fontWeight="600" color="grey.700">
                      {schedule.time}
                    </Typography>
                  </Box>
                  
                  <Typography variant="body2" fontWeight="500" sx={{ mb: 0.5 }}>
                    {schedule.type}
                  </Typography>
                  
                  <Typography variant="body2" color="grey.600" sx={{ mb: 0.5 }}>
                    {schedule.candidate}
                  </Typography>
                  
                  {schedule.interviewer && (
                    <Typography variant="caption" color="grey.500">
                      with {schedule.interviewer}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            ))}
          </Box>
        </DialogContent>
      </Dialog>


    </>
  );
}
