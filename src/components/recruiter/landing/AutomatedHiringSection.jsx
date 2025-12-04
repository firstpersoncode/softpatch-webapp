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
  VerifiedUser,
  Timeline,
  AccountTree,
  Schedule,
  SmartToy,
} from '@mui/icons-material';
import Link from 'next/link';

export default function AutomatedHiringSection() {
  const steps = [
    {
      step: '01',
      icon: <AccountTree />,
      title: 'Talent Organizer',
      description:
        'Intelligent candidate sourcing and automatic profile organization based on skills and experience.',
      color: '#6ec03aff',
    },
    {
      step: '02',
      icon: <Timeline />,
      title: 'Hiring Pipeline',
      description:
        'Streamlined workflow management with automated candidate progression and status tracking.',
      color: 'primary.main',
    },
    {
      step: '03',
      icon: <Schedule />,
      title: 'Screening Scheduler',
      description:
        'Intelligent scheduling system for interviews and assessments with calendar integration.',
      color: 'secondary.main',
    },
    {
      step: '04',
      icon: <VerifiedUser />,
      title: 'Assessment & Verification',
      description:
        'Comprehensive skill testing and verification with anti-cheating measures.',
      color: '#ffa726',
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
            Automated Hiring Made Simple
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
            Transform your recruitment process with our intelligent automation
            that handles everything from sourcing to final verification.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {steps.map((step, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Box
                sx={{
                  textAlign: 'center',
                  position: 'relative',
                  '&::after':
                    index < steps.length - 1
                      ? {
                          content: '""',
                          position: 'absolute',
                          top: '30%',
                          right: { xs: 'auto', md: '-50%' },
                          bottom: { xs: '-20px', md: 'auto' },
                          left: { xs: '50%', md: 'auto' },
                          width: { xs: '2px', md: '100%' },
                          height: { xs: '40px', md: '2px' },
                          background: `linear-gradient(${
                            index % 2 === 0 ? '90deg' : '90deg'
                          }, ${step.color} 0%, ${
                            steps[index + 1]?.color || step.color
                          } 100%)`,
                          zIndex: 0,
                          display: { xs: 'none', md: 'block' },
                        }
                      : {},
                }}
              >
                <Card
                  sx={{
                    p: 3,
                    border: 'none',
                    borderRadius: 4,
                    position: 'relative',
                    zIndex: 1,
                    bgcolor: 'white',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-10px)',
                      boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                    },
                  }}
                >
                  <Typography
                    variant='h4'
                    sx={{
                      color: step.color,
                      fontWeight: 800,
                      mb: 2,
                      opacity: 0.3,
                    }}
                  >
                    {step.step}
                  </Typography>

                  <Avatar
                    sx={{
                      bgcolor: step.color,
                      color: 'white',
                      width: 60,
                      height: 60,
                      mx: 'auto',
                      mb: 3,
                    }}
                  >
                    {step.icon}
                  </Avatar>

                  <Typography
                    variant='h6'
                    sx={{
                      fontWeight: 600,
                      mb: 2,
                      color: '#2d3748',
                    }}
                  >
                    {step.title}
                  </Typography>

                  <Typography
                    variant='body1'
                    sx={{
                      color: '#4a5568',
                      lineHeight: 1.6,
                    }}
                  >
                    {step.description}
                  </Typography>
                </Card>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Link href='/recruiter/home'>
            <Button
              variant='contained'
              size='large'
              startIcon={<SmartToy />}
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
                  bgcolor: '#26a69a',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 35px rgba(102, 126, 234, 0.6)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Start Automated Hiring
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  );
}
