'use client';

import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  useTheme,
} from '@mui/material';
import {
  WorkOutline,
  Speed,
  VerifiedUser,
  AutoAwesome,
} from '@mui/icons-material';
import Link from 'next/link';

export default function JobSeekerBenefitsSection() {
  const theme = useTheme();
  const benefits = [
    {
      icon: <Speed />,
      title: 'Real-time Collaboration',
      description:
        'Stay connected with recruiters throughout your application process with instant updates and transparent communication.',
      gradient: `linear-gradient(135deg, #007a49ff 0%, #7fd9b5ff 100%)`,
    },
    {
      icon: <AutoAwesome />,
      title: 'Curated Job Matching',
      description:
        'Our intelligent algorithms match you with opportunities that truly fit your skills, experience, and career goals.',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
      icon: <VerifiedUser />,
      title: 'One-Place Skill Verification',
      description:
        'Verify all your skills in one comprehensive platform and showcase verified abilities to potential employers.',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    },
  ];

  return (
    <Box sx={{ py: 8, bgcolor: 'white' }}>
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
            No More Ghosting, No More Gaps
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
            Say goodbye to traditional hiring frustrations. Our platform ensures
            transparency, efficiency, and meaningful connections throughout your
            job search journey.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {benefits.map((benefit, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <Card
                sx={{
                  height: '100%',
                  background: benefit.gradient,
                  color: 'white',
                  borderRadius: 4,
                  overflow: 'hidden',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-10px) scale(1.02)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(255,255,255,0.1)',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                  },
                  '&:hover::before': {
                    opacity: 1,
                  },
                }}
              >
                <CardContent sx={{ p: 4, position: 'relative', zIndex: 1 }}>
                  <Avatar
                    sx={{
                      bgcolor: 'rgba(255,255,255,0.2)',
                      color: 'white',
                      width: 60,
                      height: 60,
                      mb: 3,
                    }}
                  >
                    {benefit.icon}
                  </Avatar>

                  <Typography
                    variant='h5'
                    sx={{
                      fontWeight: 700,
                      mb: 2,
                    }}
                  >
                    {benefit.title}
                  </Typography>

                  <Typography
                    variant='body1'
                    sx={{
                      opacity: 0.9,
                      lineHeight: 1.6,
                    }}
                  >
                    {benefit.description}
                  </Typography>
                </CardContent>

                {/* Decorative Elements */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: -20,
                    right: -20,
                    width: 100,
                    height: 100,
                    borderRadius: '50%',
                    bgcolor: 'rgba(255,255,255,0.1)',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: -30,
                    left: -30,
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    bgcolor: 'rgba(255,255,255,0.05)',
                  }}
                />
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Typography
            variant='h6'
            sx={{
              color: '#4a5568',
              mb: 3,
            }}
          >
            Ready to transform your job search experience?
          </Typography>

          <Link href='/talent/home'>
            <Button
              variant='contained'
              size='large'
              startIcon={<WorkOutline />}
              sx={{
                background: `linear-gradient(45deg, ${theme.palette.secondary.main} 30%, #ffd09bff 90%)`,
                color: 'white',
                py: 2,
                px: 4,
                borderRadius: 3,
                fontSize: '1.1rem',
                fontWeight: 600,
                boxShadow: '0 8px 25px rgba(255, 107, 107, 0.4)',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 35px rgba(255, 107, 107, 0.6)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Create Your Profile Now!
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  );
}
