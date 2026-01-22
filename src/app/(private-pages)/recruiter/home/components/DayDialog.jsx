import Dialog from '@/app/components/Dialog';
import { Assignment, Schedule } from '@mui/icons-material';
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material';
import { format, isSameDay } from 'date-fns';
import Link from 'next/link';

export default function DayDialog({ open, onClose, selectedDate }) {
  return (
    <Dialog
      id='day-schedule-dialog'
      open={open}
      onClose={onClose}
      maxWidth='xs'
      fullWidth
    >
      <DialogTitle>
        <Typography variant='h6' sx={{ fontSize: '1rem' }}>
          {selectedDate?.date &&
            format(new Date(selectedDate.date), 'MMMM dd, yyyy')}
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ pt: 6 }}>
        {selectedDate?.schedules.length > 0 ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {selectedDate.schedules.map((schedule, index) => (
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
                        <Schedule color='primary' fontSize='small' />
                      ) : (
                        <Assignment color='error' fontSize='small' />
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
        ) : (
          <Typography
            variant='body2'
            color='grey.600'
            textAlign='center'
            sx={{ my: 4 }}
          >
            No schedules for this day.
          </Typography>
        )}
      </DialogContent>
    </Dialog>
  );
}
