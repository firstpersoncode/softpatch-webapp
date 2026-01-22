'use client';

import { useMemo } from 'react';
import { Box, Typography, Button, Stack, LinearProgress } from '@mui/material';
import { DateCalendar, PickersDay } from '@mui/x-date-pickers';
import {
  endOfDay,
  endOfMonth,
  isSameDay,
  startOfDay,
  startOfMonth,
} from 'date-fns';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';

export default function ScheduleCalendar({ onClickDate, selected }) {
  const today = useMemo(() => startOfDay(new Date()), []);

  const {
    openingPipeline: {
      schedules: { data: schedules = [], query: schedulesQuery, setFilters },
    },
  } = useRecruiterProvider();

  const getSchedulesForDate = (date) => {
    return schedules.filter((schedule) =>
      isSameDay(new Date(schedule.start_date), date)
    );
  };

  // const handleDateChange = (newDate) => {
  //   const selectedSchedules = getSchedulesForDate(newDate);
  //   onClickDate({
  //     date: newDate,
  //     schedules: selectedSchedules,
  //     hasInterview: selectedSchedules.some((s) => s.type === 'interview'),
  //     hasDeadline: selectedSchedules.some((s) => s.type === 'assessment'),
  //   });
  // };

  const handleMonthChange = (newDate) => {
    const startDateOfMonth = startOfMonth(startOfDay(newDate));
    const endDateOfMonth = endOfMonth(endOfDay(newDate));
    setFilters({
      start_date: startDateOfMonth,
      end_date: endDateOfMonth,
    });
  };

  return (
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
        value={today}
        // onChange={handleDateChange}
        onMonthChange={handleMonthChange}
        views={['year', 'month', 'day']}
        openTo='day'
        slots={{
          day: (props) => {
            const schedules = getSchedulesForDate(props.day);
            const hasInterview = schedules.some((s) => s.type === 'interview');
            const hasDeadline = schedules.some((s) => s.type === 'assessment');

            return (
              <Box
                sx={{
                  position: 'relative',
                  border: '0.5px solid',
                  borderColor: 'divider',
                  bgcolor: selected && isSameDay(props.day, selected)
                    ? 'info.light'
                    : 'transparent',
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onClickDate({
                    date: props.day,
                    schedules,
                    hasInterview,
                    hasDeadline,
                  });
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
              bgcolor: 'transparent',
              color: 'text.primary',
              borderColor: 'primary.main',
              border: '2px solid',
              // backgroundColor: 'info.main',
              // '&:hover': {
              //   backgroundColor: 'info.dark',
              // },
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
  );
}
