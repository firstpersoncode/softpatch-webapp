import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  Avatar,
} from '@mui/material';
import {
  Security,
  VerifiedUser,
  AutoAwesome,
  Timeline,
} from '@mui/icons-material';
import Link from 'next/link';

export default function AntiCheatingSection() {
  const features = [
    {
      icon: <Security />,
      title: 'Full-Screen Mode',
      description:
        'Assessments run in mandatory full-screen mode to prevent tab switching or external assistance.',
    },
    {
      icon: <VerifiedUser />,
      title: 'Browser Activity Logging',
      description:
        'All browser activities are monitored and logged during assessment sessions.',
    },
    {
      icon: <AutoAwesome />,
      title: 'Smart Monitoring',
      description:
        'Advanced algorithms monitor behavior patterns and flag suspicious activities in real-time.',
    },
    {
      icon: <Timeline />,
      title: 'Time-Based Analytics',
      description:
        'Smart timing analysis detects unusual patterns that might indicate cheating attempts.',
    },
  ];

  return (
    <Box sx={{ py: 8, bgcolor: '#f7fafc' }}>
      <Container maxWidth='lg'>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant='h3'
            sx={{
              fontWeight: 700,
              color: '#2d3748',
              mb: 3,
            }}
          >
            Anti-Cheating Assessment System
          </Typography>

          <Typography
            variant='h6'
            sx={{
              color: '#4a5568',
              maxWidth: 700,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Our advanced security measures ensure authentic skill verification
            and maintain the integrity of every assessment.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Card
                sx={{
                  height: '100%',
                  p: 3,
                  textAlign: 'center',
                  border: 'none',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  borderRadius: 3,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
                  },
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    mb: 2,
                  }}
                >
                  <Avatar
                    sx={{
                      bgcolor: 'primary.main',
                      width: 60,
                      height: 60,
                      mb: 2,
                    }}
                  >
                    {feature.icon}
                  </Avatar>
                </Box>

                <Typography
                  variant='h6'
                  sx={{
                    fontWeight: 600,
                    mb: 2,
                    color: '#2d3748',
                  }}
                >
                  {feature.title}
                </Typography>

                <Typography
                  variant='body1'
                  sx={{
                    color: '#4a5568',
                    lineHeight: 1.6,
                  }}
                >
                  {feature.description}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Link href='/recruiter/home'>
            <Button
              variant='contained'
              size='large'
              sx={{
                bgcolor: 'primary.main',
                color: 'white',
                py: 2,
                px: 4,
                borderRadius: 3,
                fontSize: '1.1rem',
                fontWeight: 600,
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                '&:hover': {
                  bgcolor: '#5a67d8',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 35px rgba(102, 126, 234, 0.6)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Find Verified Top Talents
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  );
}
