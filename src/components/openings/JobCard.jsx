import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  CardActionArea,
} from '@mui/material';
import {
  LocationOn as LocationIcon,
  Work as WorkIcon,
  Schedule as ScheduleIcon,
} from '@mui/icons-material';
import Link from 'next/link';

export default function JobCard({ job }) {
  const frameworks = [...job.frameworks, ...job.optional_frameworks];

  const salaryRange = () => {
    if (!job.salary_min) return 'N/A';

    const salaryMin = job.salary_min.toLocaleString('en-US', {
      style: 'currency',
      currency: job.salary_currency ?? 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });

    if (!job.salary_max) {
      return salaryMin;
    }

    const salaryMax = job.salary_max.toLocaleString('en-US', {
      style: 'currency',
      currency: job.salary_currency ?? 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });

    return `${salaryMin} - ${salaryMax}`;
  };

  const currentPipeline = () => {
    const pipeline = job.pipelines?.find((pipeline) => !pipeline.finished_at);

    const isActive = !!pipeline;
    const totalCandidates = pipeline ? pipeline.candidates.length : 0;
    const status = isActive ? 'Active' : 'Completed';
    return {
      totalCandidates,
      pipelineStartedAt: pipeline ? pipeline.start_date : null,
      isActive,
      status,
    };
  };

  const postedWording = () => {
    // wording like 1 day ago, 2 days ago, 3 weeks ago, 2 months ago, 3 years ago, etc.

    const now = new Date();
    let startDate = new Date(job.created_at);
    let diffInMs = now - startDate;
    let diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    const pipeline = currentPipeline();

    if (pipeline.isActive && pipeline.pipelineStartedAt) {
      startDate = new Date(pipeline.pipelineStartedAt);
      diffInMs = now - startDate;
      diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    }

    if (diffInDays < 1) {
      return 'today';
    } else if (diffInDays === 1) {
      return '1 day ago';
    } else if (diffInDays < 7) {
      return `${diffInDays} days ago`;
    } else if (diffInDays < 30) {
      const weeks = Math.floor(diffInDays / 7);
      return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`;
    } else if (diffInDays < 365) {
      const months = Math.floor(diffInDays / 30);
      return months === 1 ? '1 month ago' : `${months} months ago`;
    } else {
      const years = Math.floor(diffInDays / 365);
      return years === 1 ? '1 year ago' : `${years} years ago`;
    }
  };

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
          background: (theme) =>
            `linear-gradient(90deg, ${theme.palette.primary.main} 0%, #5A7A47 100%)`,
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
      <Link href={`/openings/${job.slug}`}>
        <CardActionArea>
          <CardContent sx={{ p: 2 }}>
            <Box sx={{ mb: 2 }}>
              <Typography
                variant='h5'
                sx={{
                  fontWeight: 700,
                  mb: 1,
                  color: '#2d3748',
                  fontSize: '1.15rem',
                }}
              >
                {job.title}
              </Typography>
              <Typography
                variant='h6'
                sx={{
                  fontWeight: 600,
                  background: (theme) =>
                    `linear-gradient(45deg, ${theme.palette.primary.main} 30%, #5A7A47 90%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontSize: '.85rem',
                }}
              >
                {job.company.name}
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
                  {job.job_arrangement}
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
                  {job.work_setup}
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
              {salaryRange()}
            </Typography>

            <Box
              sx={{
                mb: 2,
                display: 'flex',
                gap: 0.5,
                flexWrap: 'wrap',
              }}
            >
              {frameworks.slice(0, 3).map((framework, index) => (
                <Chip
                  key={index}
                  label={framework.name}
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
              {frameworks.length > 3 && (
                <Chip
                  label={`+${frameworks.length - 3} more`}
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
              )}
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
                Posted {postedWording()}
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
      </Link>
    </Card>
  );
}
