'use client';

import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  useTheme,
  CardActionArea,
} from '@mui/material';
import {
  LocationOn as LocationIcon,
  Work as WorkIcon,
  Schedule as ScheduleIcon,
} from '@mui/icons-material';

export default function JobCard({ job }) {
  const theme = useTheme();

  return (
    <Card
      sx={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderRadius: 3,
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, #5A7A47 100%)`,
        },
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
          '&::before': {
            height: '6px',
          },
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <CardActionArea onClick={() => {}} sx={{ p: 0 }}>
        <CardContent sx={{ p: 2 }}>
          <Box sx={{ mb: 2 }}>
            <Typography
              variant='h5'
              sx={{
                fontWeight: 700,
                mb: 1,
                color: '#2d3748',
                fontSize: '1.25rem',
              }}
            >
              {job.title}
            </Typography>
            <Typography
              variant='h6'
              sx={{
                fontWeight: 600,
                background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, #5A7A47 90%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: '.9rem',
              }}
            >
              {job.company}
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 0.5,
              mb: 1,
              p: 1,
              borderRadius: 2,
              backgroundColor: 'rgba(102, 126, 234, 0.05)',
              border: '1px solid rgba(102, 126, 234, 0.1)',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                px: 2,
                py: 0.5,
                borderRadius: 2,
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              }}
            >
              <LocationIcon fontSize='small' sx={{ color: 'primary.main' }} />
              <Typography
                variant='body2'
                sx={{
                  fontWeight: 500,
                  color: '#4a5568',
                  fontSize: '.65rem',
                }}
              >
                {job.location}
              </Typography>
            </Box>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                px: 2,
                py: 0.5,
                borderRadius: 2,
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              }}
            >
              <WorkIcon fontSize='small' sx={{ color: 'primary.main' }} />
              <Typography
                variant='body2'
                sx={{
                  fontWeight: 500,
                  color: '#4a5568',
                  fontSize: '.65rem',
                }}
              >
                {job.type}
              </Typography>
            </Box>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                px: 2,
                py: 0.5,
                borderRadius: 2,
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              }}
            >
              <ScheduleIcon fontSize='small' sx={{ color: 'primary.main' }} />
              <Typography
                variant='body2'
                sx={{
                  fontWeight: 500,
                  color: '#4a5568',
                  fontSize: '.65rem',
                }}
              >
                {job.remote}
              </Typography>
            </Box>
          </Box>

          <Typography
            variant='h6'
            sx={{
              fontWeight: 700,
              mb: 1,
              fontSize: '.75rem',
              color: '#2d3748',
              px: 3,
              py: 1,
              borderRadius: 2,
              background:
                'linear-gradient(135deg, rgba(110, 143, 89, 0.1) 0%, rgba(90, 122, 71, 0.1) 100%)',
              border: '2px solid rgba(110, 143, 89, 0.2)',
              display: 'inline-block',
            }}
          >
            {job.salary}
          </Typography>

          <Box
            sx={{
              mb: 2,
              display: 'flex',
              gap: 0.5,
              flexWrap: 'wrap',
            }}
          >
            {job.tags.map((tag, index) => (
              <Chip
                key={index}
                label={tag}
                size='medium'
                variant='outlined'
                sx={{
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  fontWeight: 600,
                  fontSize: '.65rem',
                  height: 32,
                  borderRadius: 2,
                  '&:hover': {
                    transform: 'scale(1.05)',
                    transition: 'transform 0.2s ease-in-out',
                  },
                  m: 0,
                }}
              />
            ))}
          </Box>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              pt: 2,
              borderTop: '1px solid rgba(102, 126, 234, 0.1)',
            }}
          >
            <Typography
              variant='body2'
              sx={{
                color: '#718096',
                fontWeight: 500,
                fontSize: '.6rem',
              }}
            >
              Posted {job.posted}
            </Typography>

            <Button
              component='span'
              variant='outlined'
              size='large'
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                px: 2,
                py: 1,
                borderRadius: 2,
                boxShadow: '0 4px 20px rgba(110, 143, 89, 0.4)',
                '&:hover': {
                  color: 'white',
                  background:
                    'linear-gradient(45deg, #5A7A47 30%, #4A6B39 90%)',
                  boxShadow: '0 6px 25px rgba(110, 143, 89, 0.6)',
                  transform: 'translateY(-2px)',
                },
                transition: 'all 0.3s ease-in-out',
                fontSize: '.8rem',
              }}
            >
              View Details
            </Button>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
