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
  Chip,
  Rating,
  IconButton,
  useTheme,
  useMediaQuery,
  Stack,
} from '@mui/material';
import {
  WorkOutline,
  BusinessOutlined,
  StarRate,
  Security,
  TrendingUp,
  Groups,
  Business,
  CheckCircle,
  Speed,
  Assessment,
  VerifiedUser,
  AutoAwesome,
  Timeline,
  AccountTree,
  Schedule,
  SmartToy,
  Code,
  BugReport,
  Psychology,
  Engineering,
  Business as BusinessIcon,
  MailOutline,
  Twitter,
  Instagram,
  Facebook,
} from '@mui/icons-material';
import { useState, useEffect } from 'react';
import Logo from '@/components/Logo';
import Link from 'next/link';

export default function Home() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc' }}>
      {/* Hero Section */}
      <HeroSection />

      {/* Rating Section */}
      <RatingSection />

      {/* Anti-Cheating Section */}
      <AntiCheatingSection />

      {/* Stats Section */}
      <StatsSection />

      {/* Partners Section */}
      <PartnersSection />

      {/* Dual User Platform Section */}
      <DualPlatformSection />

      {/* Automated Hiring Section */}
      <AutomatedHiringSection />

      {/* Job Seeker Benefits Section */}
      <JobSeekerBenefitsSection />

      {/* Profile Matching Section */}
      <ProfileMatchingSection />

      {/* Assessment Section */}
      <AssessmentSection />

      {/* Reviews Section */}
      <ReviewsSection />

      {/* Why Choose Us Section */}
      <WhyChooseUsSection />

      {/* Footer */}
      <Footer />
    </Box>
  );
}

// Hero Section Component
function HeroSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      sx={{
        background: `linear-gradient(120deg, ${theme.palette.primary.main} 0%, #b9e2ffff 100%)`,
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated Background Elements */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.1,
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '20%',
            left: '10%',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: 'white',
            animation: 'float 6s ease-in-out infinite',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: '20%',
            right: '10%',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            background: 'white',
            animation: 'float 8s ease-in-out infinite reverse',
          },
        }}
      />

      <Container maxWidth='lg' sx={{ position: 'relative', zIndex: 1 }}>
        {/* Navigation */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            py: 2,
            mb: 6,
          }}
        >
          <Logo textColor='white' />
          <Button
            variant='contained'
            sx={{
              bgcolor: 'white',
              color: 'primary.main',
              fontWeight: 600,
              '&:hover': {
                bgcolor: 'rgba(255,255,255,0.9)',
              },
            }}
          >
            Get Started
          </Button>
        </Box>

        <Grid container spacing={4} alignItems='center'>
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography
              variant={isMobile ? 'h3' : 'h2'}
              sx={{
                fontWeight: 800,
                color: 'white',
                mb: 3,
                lineHeight: 1.2,
              }}
            >
              One Platform for{' '}
              <Box component='span' sx={{ color: '#ffd700' }}>
                Sourcing, Screening & Matching
              </Box>{' '}
              Top Talent
            </Typography>

            <Typography
              variant='h6'
              sx={{
                color: 'rgba(255,255,255,0.9)',
                mb: 4,
                fontWeight: 400,
                lineHeight: 1.6,
              }}
            >
              Connect exceptional candidates with dream opportunities. Our
              intelligent platform streamlines recruitment while helping
              professionals showcase verified skills and find perfect job
              matches.
            </Typography>

            <Stack
              direction={isMobile ? 'column' : 'row'}
              spacing={3}
              sx={{ mt: 4 }}
            >
              <Button
                LinkComponent={Link}
                href='/openings'
                variant='contained'
                size='large'
                startIcon={<WorkOutline />}
                sx={{
                  bgcolor: '#ff6b6b',
                  color: 'white',
                  py: 2,
                  px: 4,
                  borderRadius: 3,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  boxShadow: '0 8px 25px rgba(255, 107, 107, 0.4)',
                  '&:hover': {
                    bgcolor: '#ff5252',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 35px rgba(255, 107, 107, 0.6)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                I&apos;m Looking For Job
              </Button>

              <Button
                variant='contained'
                size='large'
                LinkComponent={Link}
                href='/recruiter'
                startIcon={<BusinessOutlined />}
                sx={{
                  bgcolor: '#4ecdc4',
                  color: 'white',
                  py: 2,
                  px: 4,
                  borderRadius: 3,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  boxShadow: '0 8px 25px rgba(78, 205, 196, 0.4)',
                  '&:hover': {
                    bgcolor: '#26a69a',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 35px rgba(78, 205, 196, 0.6)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                I&apos;m Hiring
              </Button>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                position: 'relative',
                height: 400,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Placeholder for Hero Illustration */}
              <Box
                sx={{
                  width: '100%',
                  height: '100%',
                  bgcolor: 'rgba(255,255,255,0.1)',
                  borderRadius: 4,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                }}
              >
                <Typography variant='h4' sx={{ color: 'white', opacity: 0.7 }}>
                  🚀 Hero Illustration
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </Box>
  );
}

// Rating Section Component
function RatingSection() {
  const [animatedRating, setAnimatedRating] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedRating(5);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box sx={{ py: 8, bgcolor: 'white' }}>
      <Container maxWidth='lg'>
        <Box sx={{ textAlign: 'center' }}>
          <Typography
            variant='h3'
            sx={{
              fontWeight: 700,
              color: '#2d3748',
              mb: 2,
            }}
          >
            Trusted by Top Talent
          </Typography>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              mb: 3,
            }}
          >
            <Rating
              value={animatedRating}
              readOnly
              size='large'
              sx={{
                fontSize: '3rem',
                '& .MuiRating-icon': {
                  mx: 0.5,
                },
                '& .MuiRating-iconFilled': {
                  color: '#ffd700',
                  animation: 'starPulse 2s ease-in-out infinite',
                },
              }}
            />
          </Box>

          <Typography
            variant='h6'
            sx={{
              color: '#4a5568',
              maxWidth: 600,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Our platform features only{' '}
            <Box component='span' sx={{ fontWeight: 700, color: 'primary.main' }}>
              verified, high-rated professionals
            </Box>{' '}
            with proven track records. Every talent goes through rigorous skill
            verification and maintains ongoing performance metrics.
          </Typography>

          <Stack
            direction='row'
            spacing={4}
            sx={{
              mt: 4,
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 2,
            }}
          >
            <Chip
              icon={<VerifiedUser />}
              label='100% Verified Skills'
              sx={{
                bgcolor: '#e8f5e8',
                color: '#2e7d32',
                fontWeight: 600,
                py: 2,
                px: 1,
              }}
            />
            <Chip
              icon={<StarRate />}
              label='4.9+ Average Rating'
              sx={{
                bgcolor: '#fff3e0',
                color: '#f57c00',
                fontWeight: 600,
                py: 2,
                px: 1,
              }}
            />
            <Chip
              icon={<Security />}
              label='Fraud-Proof Assessments'
              sx={{
                bgcolor: '#e3f2fd',
                color: '#1976d2',
                fontWeight: 600,
                py: 2,
                px: 1,
              }}
            />
          </Stack>
        </Box>
      </Container>

      <style jsx>{`
        @keyframes starPulse {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
      `}</style>
    </Box>
  );
}

// Anti-Cheating Assessment Section
function AntiCheatingSection() {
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

        <Box sx={{ textAlign: 'center', mt: 6 }}>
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
            Learn More About Security
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

// Stats Section with Animated Counters
function StatsSection() {
  const [counters, setCounters] = useState({
    hired: 0,
    assessments: 0,
    candidates: 0,
  });

  useEffect(() => {
    const targets = {
      hired: 12500,
      assessments: 85000,
      candidates: 45000,
    };

    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepTime = duration / steps;

    const timers = Object.keys(targets).map((key) => {
      const increment = targets[key] / steps;
      let current = 0;

      return setInterval(() => {
        current += increment;
        if (current >= targets[key]) {
          current = targets[key];
          clearInterval(
            timers.find(
              (timer) => timer === timers[Object.keys(targets).indexOf(key)]
            )
          );
        }
        setCounters((prev) => ({ ...prev, [key]: Math.floor(current) }));
      }, stepTime);
    });

    return () => timers.forEach((timer) => clearInterval(timer));
  }, []);

  const stats = [
    {
      icon: <Groups />,
      number: counters.hired.toLocaleString(),
      label: 'Hired Candidates',
      color: '#ff6b6b',
      bgColor: '#ffebee',
    },
    {
      icon: <Assessment />,
      number: counters.assessments.toLocaleString(),
      label: 'Assessments Taken',
      color: '#4ecdc4',
      bgColor: '#e0f7fa',
    },
    {
      icon: <Business />,
      number: counters.candidates.toLocaleString(),
      label: 'Active Candidates',
      color: 'primary.main',
      bgColor: '#e8eaf6',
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
            Trusted by Thousands
          </Typography>

          <Typography
            variant='h6'
            sx={{
              color: '#4a5568',
              maxWidth: 600,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Join the growing community of professionals and companies using our
            platform to accelerate their success.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {stats.map((stat, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <Card
                sx={{
                  p: 4,
                  textAlign: 'center',
                  border: 'none',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                  borderRadius: 4,
                  height: '100%',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                  },
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    mb: 3,
                  }}
                >
                  <Avatar
                    sx={{
                      bgcolor: stat.bgColor,
                      color: stat.color,
                      width: 80,
                      height: 80,
                      fontSize: '2rem',
                    }}
                  >
                    {stat.icon}
                  </Avatar>
                </Box>

                <Typography
                  variant='h2'
                  sx={{
                    fontWeight: 800,
                    color: stat.color,
                    mb: 1,
                    fontSize: { xs: '2.5rem', md: '3rem' },
                  }}
                >
                  {stat.number}+
                </Typography>

                <Typography
                  variant='h6'
                  sx={{
                    color: '#4a5568',
                    fontWeight: 600,
                  }}
                >
                  {stat.label}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

// Partners Section
function PartnersSection() {
  const partners = [
    { name: 'TechCorp', logo: '🏢' },
    { name: 'InnovateLab', logo: '🔬' },
    { name: 'StartupHub', logo: '🚀' },
    { name: 'CloudFirst', logo: '☁️' },
    { name: 'DataFlow', logo: '📊' },
    { name: 'DevStudio', logo: '💻' },
    { name: 'Tech Solutions', logo: '🤖' },
    { name: 'CyberSafe', logo: '🔒' },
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
            Trusted Partners & Collaborators
          </Typography>

          <Typography
            variant='h6'
            sx={{
              color: '#4a5568',
              maxWidth: 600,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Leading companies worldwide trust our platform to find and verify
            top talent.
          </Typography>
        </Box>

        {/* Partner Logos Grid */}
        <Grid container spacing={3} justifyContent='center' alignItems='center'>
          {partners.map((partner, index) => (
            <Grid size={{ xs: 6, sm: 4, md: 3 }} key={index}>
              <Card
                sx={{
                  p: 3,
                  textAlign: 'center',
                  bgcolor: 'white',
                  border: '1px solid rgba(0,0,0,0.08)',
                  borderRadius: 3,
                  height: 120,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    borderColor: 'primary.main',
                  },
                }}
              >
                <Typography variant='h2' sx={{ fontSize: '2.5rem', mb: 1 }}>
                  {partner.logo}
                </Typography>
                <Typography
                  variant='body2'
                  sx={{
                    color: '#4a5568',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                  }}
                >
                  {partner.name}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography
            variant='body1'
            sx={{
              color: '#4a5568',
              fontStyle: 'italic',
            }}
          >
            Join 500+ companies already using our platform
          </Typography>

          <Button
            LinkComponent={Link}
            href='/recruiter'
            variant='outlined'
            size='large'
            sx={{
              mt: 3,
              color: 'primary.main',
              borderColor: 'primary.main',
              py: 1.5,
              px: 4,
              borderRadius: 3,
              fontWeight: 600,
              '&:hover': {
                borderColor: 'primary.main',
                bgcolor: 'rgba(102, 126, 234, 0.1)',
              },
            }}
          >
            Become a Partner
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

// Dual Platform Section
function DualPlatformSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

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
            One Platform, Two Perspectives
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
            Whether you&apos;re seeking talent or showcasing skills, our
            platform adapts to your needs with specialized experiences.
          </Typography>
        </Box>

        <Grid container spacing={6} alignItems='center'>
          {/* Job Seekers Side */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Card
              sx={{
                p: 4,
                background: 'linear-gradient(135deg, #ff6b6b 0%, #ff8e8e 100%)',
                color: 'white',
                borderRadius: 4,
                height: '100%',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: -50,
                  right: -50,
                  width: 100,
                  height: 100,
                  borderRadius: '50%',
                  bgcolor: 'rgba(255,255,255,0.1)',
                },
              }}
            >
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Avatar
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    width: 60,
                    height: 60,
                    mb: 3,
                  }}
                >
                  <WorkOutline fontSize='large' />
                </Avatar>

                <Typography
                  variant='h4'
                  sx={{
                    fontWeight: 700,
                    mb: 2,
                  }}
                >
                  For Job Seekers
                </Typography>

                <Typography
                  variant='body1'
                  sx={{
                    mb: 3,
                    opacity: 0.9,
                    lineHeight: 1.6,
                  }}
                >
                  Showcase your verified skills, get matched with perfect
                  opportunities, and take assessments that truly reflect your
                  abilities.
                </Typography>

                <Stack spacing={2} sx={{ mb: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <CheckCircle sx={{ mr: 2, fontSize: 20 }} />
                    <Typography>Skill Verification</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <CheckCircle sx={{ mr: 2, fontSize: 20 }} />
                    <Typography>Smart Job Matching</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <CheckCircle sx={{ mr: 2, fontSize: 20 }} />
                    <Typography>Real-time Collaboration</Typography>
                  </Box>
                </Stack>

                <Button
                  variant='contained'
                  size='large'
                  sx={{
                    bgcolor: 'white',
                    color: '#ff6b6b',
                    fontWeight: 600,
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.9)',
                    },
                  }}
                  LinkComponent={Link}
                  href='/openings'
                >
                  Start Job Search
                </Button>
              </Box>
            </Card>
          </Grid>

          {/* Talent Seekers Side */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Card
              sx={{
                p: 4,
                background: 'linear-gradient(135deg, #4ecdc4 0%, #44b5a8 100%)',
                color: 'white',
                borderRadius: 4,
                height: '100%',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: -50,
                  left: -50,
                  width: 100,
                  height: 100,
                  borderRadius: '50%',
                  bgcolor: 'rgba(255,255,255,0.1)',
                },
              }}
            >
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Avatar
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    width: 60,
                    height: 60,
                    mb: 3,
                  }}
                >
                  <BusinessOutlined fontSize='large' />
                </Avatar>

                <Typography
                  variant='h4'
                  sx={{
                    fontWeight: 700,
                    mb: 2,
                  }}
                >
                  For Talent Seekers
                </Typography>

                <Typography
                  variant='body1'
                  sx={{
                    mb: 3,
                    opacity: 0.9,
                    lineHeight: 1.6,
                  }}
                >
                  Source, screen, and hire top-tier talent with automated
                  pipelines and comprehensive skill assessments.
                </Typography>

                <Stack spacing={2} sx={{ mb: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <CheckCircle sx={{ mr: 2, fontSize: 20 }} />
                    <Typography>Automated Screening</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <CheckCircle sx={{ mr: 2, fontSize: 20 }} />
                    <Typography>Talent Pipeline</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <CheckCircle sx={{ mr: 2, fontSize: 20 }} />
                    <Typography>Assessment Scheduler</Typography>
                  </Box>
                </Stack>

                <Button
                  variant='contained'
                  size='large'
                  sx={{
                    bgcolor: 'white',
                    color: '#4ecdc4',
                    fontWeight: 600,
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.9)',
                    },
                  }}
                  LinkComponent={Link}
                  href='/recruiter'
                >
                  Find Talent
                </Button>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

// Automated Hiring Section
function AutomatedHiringSection() {
  const steps = [
    {
      step: '01',
      icon: <AccountTree />,
      title: 'Talent Organizer',
      description:
        'Intelligent candidate sourcing and automatic profile organization based on skills and experience.',
      color: 'primary.main',
    },
    {
      step: '02',
      icon: <Timeline />,
      title: 'Hiring Pipeline',
      description:
        'Streamlined workflow management with automated candidate progression and status tracking.',
      color: '#4ecdc4',
    },
    {
      step: '03',
      icon: <Schedule />,
      title: 'Screening Scheduler',
      description:
        'Intelligent scheduling system for interviews and assessments with calendar integration.',
      color: '#ff6b6b',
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
                bgcolor: '#5a67d8',
                transform: 'translateY(-2px)',
                boxShadow: '0 12px 35px rgba(102, 126, 234, 0.6)',
              },
              transition: 'all 0.3s ease',
            }}
            LinkComponent={Link}
            href='/recruiter'
          >
            Start Automated Hiring
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

// Job Seeker Benefits Section
function JobSeekerBenefitsSection() {
  const theme = useTheme();
  const benefits = [
    {
      icon: <Speed />,
      title: 'Real-time Collaboration',
      description:
        'Stay connected with recruiters throughout your application process with instant updates and transparent communication.',
      gradient: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, #7fd9b5ff 100%)`,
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

          <Button
            variant='contained'
            size='large'
            startIcon={<WorkOutline />}
            sx={{
              background: 'linear-gradient(45deg, #ff6b6b 30%, #4ecdc4 90%)',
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
            LinkComponent={Link}
            href='/talent'
          >
            Join as Job Seeker
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

// Profile Matching Section
function ProfileMatchingSection() {
  const theme = useTheme();
  return (
    <Box sx={{ py: 8, bgcolor: '#f7fafc' }}>
      <Container maxWidth='lg'>
        <Grid container spacing={6} alignItems='center'>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant='h3'
              sx={{
                fontWeight: 700,
                color: '#2d3748',
                mb: 3,
              }}
            >
              Lightning-Fast Profile Matching
            </Typography>

            <Typography
              variant='h6'
              sx={{
                color: '#4a5568',
                lineHeight: 1.6,
                mb: 4,
              }}
            >
              Our advanced matching algorithms analyze skills, experience, and
              cultural fit to create perfect matches between candidates and
              opportunities in seconds, not weeks.
            </Typography>

            <Stack spacing={3}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                <Avatar
                  sx={{
                    bgcolor: 'primary.main',
                    width: 40,
                    height: 40,
                    mr: 2,
                    mt: 0.5,
                  }}
                >
                  <SmartToy fontSize='small' />
                </Avatar>
                <Box>
                  <Typography
                    variant='h6'
                    sx={{ fontWeight: 600, color: '#2d3748', mb: 1 }}
                  >
                    Algorithm-Based Matching
                  </Typography>
                  <Typography
                    variant='body1'
                    sx={{ color: '#4a5568', lineHeight: 1.6 }}
                  >
                    Advanced algorithms that continuously improve with every
                    match, ensuring higher success rates.
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                <Avatar
                  sx={{
                    bgcolor: '#4ecdc4',
                    width: 40,
                    height: 40,
                    mr: 2,
                    mt: 0.5,
                  }}
                >
                  <Speed fontSize='small' />
                </Avatar>
                <Box>
                  <Typography
                    variant='h6'
                    sx={{ fontWeight: 600, color: '#2d3748', mb: 1 }}
                  >
                    Instant Results
                  </Typography>
                  <Typography
                    variant='body1'
                    sx={{ color: '#4a5568', lineHeight: 1.6 }}
                  >
                    Get matched with relevant opportunities or candidates within
                    minutes of profile completion.
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                <Avatar
                  sx={{
                    bgcolor: '#ff6b6b',
                    width: 40,
                    height: 40,
                    mr: 2,
                    mt: 0.5,
                  }}
                >
                  <TrendingUp fontSize='small' />
                </Avatar>
                <Box>
                  <Typography
                    variant='h6'
                    sx={{ fontWeight: 600, color: '#2d3748', mb: 1 }}
                  >
                    95% Match Accuracy
                  </Typography>
                  <Typography
                    variant='body1'
                    sx={{ color: '#4a5568', lineHeight: 1.6 }}
                  >
                    Industry-leading accuracy in matching candidates with roles
                    they&apos;ll excel in and love.
                  </Typography>
                </Box>
              </Box>
            </Stack>

            <Box sx={{ mt: 4 }}>
              <Button
                variant='contained'
                size='large'
                sx={{
                  bgcolor: 'primary.main',
                  color: 'white',
                  py: 2,
                  px: 4,
                  borderRadius: 3,
                  fontSize: '1rem',
                  fontWeight: 600,
                  mr: 2,
                  '&:hover': {
                    bgcolor: '#5a67d8',
                  },
                }}
              >
                Try Smart Matching
              </Button>

              <Button
                variant='outlined'
                size='large'
                sx={{
                  color: 'primary.main',
                  borderColor: 'primary.main',
                  py: 2,
                  px: 4,
                  borderRadius: 3,
                  fontSize: '1rem',
                  fontWeight: 600,
                  '&:hover': {
                    borderColor: 'primary.main',
                    bgcolor: 'rgba(102, 126, 234, 0.1)',
                  },
                }}
              >
                Learn More
              </Button>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            {/* Matching Visualization */}
            <Box
              sx={{
                position: 'relative',
                height: 400,
                bgcolor: 'white',
                borderRadius: 4,
                p: 3,
                boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
                overflow: 'hidden',
              }}
            >
              <Typography
                variant='h6'
                sx={{
                  textAlign: 'center',
                  mb: 3,
                  color: '#2d3748',
                  fontWeight: 600,
                }}
              >
                Profile → Match → Hire
              </Typography>

              {/* Animated matching visualization */}
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-around',
                  alignItems: 'center',
                  height: '80%',
                }}
              >
                <Box sx={{ textAlign: 'center' }}>
                  <Avatar
                    sx={{
                      bgcolor: 'primary.main',
                      width: 60,
                      height: 60,
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    👨‍💻
                  </Avatar>
                  <Typography
                    variant='body2'
                    sx={{ color: '#4a5568', fontWeight: 600 }}
                  >
                    Candidate
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    flexDirection: 'column',
                  }}
                >
                  <Box
                    sx={{
                      width: 4,
                      height: 60,
                      background:
                        `linear-gradient(180deg, ${theme.palette.primary.main} 0%, #4ecdc4 100%)`,
                      borderRadius: 2,
                      animation: 'pulse 2s ease-in-out infinite',
                    }}
                  />
                  <Typography
                    variant='caption'
                    sx={{
                      mt: 1,
                      color: '#4a5568',
                      fontWeight: 600,
                      transform: 'rotate(-90deg)',
                      transformOrigin: 'center',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Smart Matching
                  </Typography>
                </Box>

                <Box sx={{ textAlign: 'center' }}>
                  <Avatar
                    sx={{
                      bgcolor: '#4ecdc4',
                      width: 60,
                      height: 60,
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    🏢
                  </Avatar>
                  <Typography
                    variant='body2'
                    sx={{ color: '#4a5568', fontWeight: 600 }}
                  >
                    Company
                  </Typography>
                </Box>
              </Box>

              {/* Success indicators */}
              <Box sx={{ position: 'absolute', top: 20, right: 20 }}>
                <Chip
                  label='95% Success Rate'
                  size='small'
                  sx={{
                    bgcolor: '#e8f5e8',
                    color: '#2e7d32',
                    fontWeight: 600,
                  }}
                />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      <style jsx>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.1);
          }
        }
      `}</style>
    </Box>
  );
}

// Assessment Section
function AssessmentSection() {
  const theme = useTheme();
  const assessmentCategories = [
    {
      icon: <Code />,
      title: 'Web Development',
      topics: ['React', 'Vue.js', 'Angular', 'Node.js', 'TypeScript'],
      color: 'primary.main',
    },
    {
      icon: <Engineering />,
      title: 'Software Engineering',
      topics: [
        'System Design',
        'Algorithms',
        'Data Structures',
        'Architecture',
      ],
      color: '#4ecdc4',
    },
    {
      icon: <BugReport />,
      title: 'Quality Assurance',
      topics: ['Test Automation', 'Manual Testing', 'Performance', 'Security'],
      color: '#ff6b6b',
    },
    {
      icon: <Psychology />,
      title: 'Data Science & Analytics',
      topics: ['Python', 'Data Analysis', 'Statistics', 'Machine Learning'],
      color: '#ffa726',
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
            Comprehensive Skill Assessment
          </Typography>

          <Typography
            variant='h6'
            sx={{
              color: '#4a5568',
              maxWidth: 700,
              mx: 'auto',
              lineHeight: 1.6,
              mb: 2,
            }}
          >
            Test and verify skills across multiple domains with our extensive
            library of professionally crafted assessments.
          </Typography>

          <Stack
            direction='row'
            spacing={2}
            sx={{
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 1,
            }}
          >
            <Chip
              label='500+ Assessment Topics'
              size='medium'
              sx={{ bgcolor: '#e3f2fd', color: '#1976d2' }}
            />
            <Chip
              label='Real-world Scenarios'
              size='medium'
              sx={{ bgcolor: '#e8f5e8', color: '#2e7d32' }}
            />
            <Chip
              label='Instant Results'
              size='medium'
              sx={{ bgcolor: '#fff3e0', color: '#f57c00' }}
            />
          </Stack>
        </Box>

        <Grid container spacing={4} sx={{ mb: 6 }}>
          {assessmentCategories.map((category, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Card
                sx={{
                  height: '100%',
                  p: 3,
                  textAlign: 'center',
                  border: `2px solid ${category.color}20`,
                  borderRadius: 4,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    borderColor: category.color,
                    boxShadow: `0 12px 40px ${category.color}30`,
                  },
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: category.color,
                    width: 60,
                    height: 60,
                    mx: 'auto',
                    mb: 2,
                  }}
                >
                  {category.icon}
                </Avatar>

                <Typography
                  variant='h6'
                  sx={{
                    fontWeight: 600,
                    mb: 2,
                    color: '#2d3748',
                  }}
                >
                  {category.title}
                </Typography>

                <Stack spacing={1}>
                  {category.topics.map((topic, topicIndex) => (
                    <Chip
                      key={topicIndex}
                      label={topic}
                      size='small'
                      sx={{
                        bgcolor: `${category.color}10`,
                        color: category.color,
                        fontWeight: 500,
                      }}
                    />
                  ))}
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Assessment Process */}
        <Box
          sx={{
            bgcolor: '#f7fafc',
            borderRadius: 4,
            p: 4,
            textAlign: 'center',
          }}
        >
          <Typography
            variant='h5'
            sx={{
              fontWeight: 600,
              color: '#2d3748',
              mb: 3,
            }}
          >
            How Our Assessments Work
          </Typography>

          <Grid container spacing={4} sx={{ mt: 2 }}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Box sx={{ mb: 3 }}>
                <Avatar
                  sx={{
                    bgcolor: 'primary.main',
                    width: 50,
                    height: 50,
                    mx: 'auto',
                    mb: 2,
                  }}
                >
                  1
                </Avatar>
                <Typography
                  variant='h6'
                  sx={{ fontWeight: 600, color: '#2d3748', mb: 1 }}
                >
                  Choose Your Domain
                </Typography>
                <Typography variant='body1' sx={{ color: '#4a5568' }}>
                  Select from 500+ assessment topics across multiple technology
                  domains
                </Typography>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Box sx={{ mb: 3 }}>
                <Avatar
                  sx={{
                    bgcolor: '#4ecdc4',
                    width: 50,
                    height: 50,
                    mx: 'auto',
                    mb: 2,
                  }}
                >
                  2
                </Avatar>
                <Typography
                  variant='h6'
                  sx={{ fontWeight: 600, color: '#2d3748', mb: 1 }}
                >
                  Secure Assessment
                </Typography>
                <Typography variant='body1' sx={{ color: '#4a5568' }}>
                  Complete assessments in our secure, monitored environment with
                  anti-cheating measures
                </Typography>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Box sx={{ mb: 3 }}>
                <Avatar
                  sx={{
                    bgcolor: '#ff6b6b',
                    width: 50,
                    height: 50,
                    mx: 'auto',
                    mb: 2,
                  }}
                >
                  3
                </Avatar>
                <Typography
                  variant='h6'
                  sx={{ fontWeight: 600, color: '#2d3748', mb: 1 }}
                >
                  Get Verified
                </Typography>
                <Typography variant='body1' sx={{ color: '#4a5568' }}>
                  Receive detailed results and verified skill badges for your
                  profile
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Button
            variant='contained'
            size='large'
            startIcon={<Assessment />}
            sx={{
              mt: 4,
              background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, #4ecdc4 90%)`,
              color: 'white',
              py: 2,
              px: 4,
              borderRadius: 3,
              fontSize: '1.1rem',
              fontWeight: 600,
              boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 12px 35px rgba(102, 126, 234, 0.6)',
              },
              transition: 'all 0.3s ease',
            }}
            LinkComponent={Link}
            href='/talent'
          >
            Start Assessment
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

// Reviews Section
function ReviewsSection() {
  const reviews = [
    {
      name: 'Sarah Chen',
      role: 'Senior Frontend Developer',
      company: 'TechCorp',
      avatar: '👩‍💻',
      rating: 5,
      review:
        'The skill verification process gave me confidence in showcasing my abilities. I got hired within 2 weeks of completing my assessments!',
      type: 'candidate',
    },
    {
      name: 'Michael Rodriguez',
      role: 'CTO',
      company: 'StartupXYZ',
      avatar: '👨‍💼',
      rating: 5,
      review:
        'We reduced our hiring time by 60% and found higher quality candidates. The automated screening is incredibly accurate.',
      type: 'recruiter',
    },
    {
      name: 'Emily Johnson',
      role: 'Full Stack Engineer',
      company: 'DevStudio',
      avatar: '👩‍🔬',
      rating: 5,
      review:
        'Finally, a platform that understands developers! The assessments are practical and the job matching is spot-on.',
      type: 'candidate',
    },
    {
      name: 'David Park',
      role: 'HR Director',
      company: 'CloudFirst',
      avatar: '👨‍🏫',
      rating: 5,
      review:
        'The anti-cheating measures give us confidence in candidate abilities. Best hiring platform we&apos;ve used.',
      type: 'recruiter',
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
            What Our Community Says
          </Typography>

          <Typography
            variant='h6'
            sx={{
              color: '#4a5568',
              maxWidth: 600,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Join thousands of satisfied professionals and companies who have
            transformed their hiring experience.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {reviews.map((review, index) => (
            <Grid size={{ xs: 12, md: 6 }} key={index}>
              <Card
                sx={{
                  p: 4,
                  height: '100%',
                  bgcolor: 'white',
                  borderRadius: 4,
                  boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
                  border: `2px solid ${
                    review.type === 'candidate' ? '#ff6b6b20' : '#4ecdc420'
                  }`,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                    borderColor:
                      review.type === 'candidate' ? '#ff6b6b' : '#4ecdc4',
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Avatar
                    sx={{
                      width: 50,
                      height: 50,
                      mr: 2,
                      bgcolor:
                        review.type === 'candidate' ? '#ff6b6b' : '#4ecdc4',
                      fontSize: '1.5rem',
                    }}
                  >
                    {review.avatar}
                  </Avatar>

                  <Box>
                    <Typography
                      variant='h6'
                      sx={{
                        fontWeight: 600,
                        color: '#2d3748',
                        mb: 0.5,
                      }}
                    >
                      {review.name}
                    </Typography>

                    <Typography
                      variant='body2'
                      sx={{
                        color: '#4a5568',
                      }}
                    >
                      {review.role} at {review.company}
                    </Typography>
                  </Box>

                  <Box sx={{ ml: 'auto' }}>
                    <Chip
                      label={
                        review.type === 'candidate' ? 'Job Seeker' : 'Recruiter'
                      }
                      size='small'
                      sx={{
                        bgcolor:
                          review.type === 'candidate'
                            ? '#ff6b6b20'
                            : '#4ecdc420',
                        color:
                          review.type === 'candidate' ? '#ff6b6b' : '#4ecdc4',
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                </Box>

                <Rating
                  value={review.rating}
                  readOnly
                  sx={{
                    mb: 2,
                    '& .MuiRating-iconFilled': {
                      color: '#ffd700',
                    },
                  }}
                />

                <Typography
                  variant='body1'
                  sx={{
                    color: '#4a5568',
                    lineHeight: 1.6,
                    fontStyle: 'italic',
                  }}
                >
                  &ldquo;{review.review}&rdquo;
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Overall Rating Summary */}
        <Box
          sx={{
            mt: 8,
            textAlign: 'center',
            p: 4,
            bgcolor: 'white',
            borderRadius: 4,
            boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
          }}
        >
          <Typography
            variant='h4'
            sx={{
              fontWeight: 700,
              color: '#2d3748',
              mb: 2,
            }}
          >
            4.9/5 Average Rating
          </Typography>

          <Stack
            direction='row'
            spacing={4}
            sx={{
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 2,
            }}
          >
            <Box sx={{ textAlign: 'center' }}>
              <Typography
                variant='h5'
                sx={{ fontWeight: 700, color: '#ff6b6b' }}
              >
                2,500+
              </Typography>
              <Typography variant='body1' sx={{ color: '#4a5568' }}>
                Job Seekers
              </Typography>
            </Box>

            <Box sx={{ textAlign: 'center' }}>
              <Typography
                variant='h5'
                sx={{ fontWeight: 700, color: '#4ecdc4' }}
              >
                500+
              </Typography>
              <Typography variant='body1' sx={{ color: '#4a5568' }}>
                Companies
              </Typography>
            </Box>

            <Box sx={{ textAlign: 'center' }}>
              <Typography
                variant='h5'
                sx={{ fontWeight: 700, color: 'primary.main' }}
              >
                15,000+
              </Typography>
              <Typography variant='body1' sx={{ color: '#4a5568' }}>
                Successful Matches
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

// Why Choose Us Section
function WhyChooseUsSection() {
  const theme = useTheme();
  const benefits = [
    {
      icon: <SmartToy />,
      title: 'Automate Coordination',
      description:
        'Eliminate manual coordination between recruiters and candidates with intelligent automation.',
      stats: '85% Time Saved',
      color: 'primary.main',
    },
    {
      icon: <Speed />,
      title: 'Reduce Communication Gap',
      description:
        'Real-time updates and transparent communication throughout the entire hiring process.',
      stats: '90% Faster Response',
      color: '#4ecdc4',
    },
    {
      icon: <TrendingUp />,
      title: 'Cost & Time Reduction',
      description:
        'Reduce hiring costs by up to 70% and time-to-hire by 60% with streamlined processes.',
      stats: '70% Cost Reduction',
      color: '#ff6b6b',
    },
    {
      icon: <Groups />,
      title: 'More Opportunities',
      description:
        'Access to largest pool of verified candidates and quality job opportunities in one place.',
      stats: '45K+ Active Users',
      color: '#ffa726',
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
            Why Choose Our Platform?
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
            Transform your hiring or job search experience with measurable
            improvements in efficiency, quality, and success rates.
          </Typography>
        </Box>

        <Grid container spacing={4} sx={{ mb: 8 }}>
          {benefits.map((benefit, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Card
                sx={{
                  height: '100%',
                  p: 3,
                  textAlign: 'center',
                  border: 'none',
                  borderRadius: 4,
                  background: `linear-gradient(135deg, ${benefit.color}10 0%, ${benefit.color}05 100%)`,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    boxShadow: `0 20px 60px ${benefit.color}30`,
                  },
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: benefit.color,
                    width: 60,
                    height: 60,
                    mx: 'auto',
                    mb: 3,
                  }}
                >
                  {benefit.icon}
                </Avatar>

                <Typography
                  variant='h6'
                  sx={{
                    fontWeight: 600,
                    mb: 2,
                    color: '#2d3748',
                  }}
                >
                  {benefit.title}
                </Typography>

                <Typography
                  variant='body1'
                  sx={{
                    color: '#4a5568',
                    lineHeight: 1.6,
                    mb: 3,
                  }}
                >
                  {benefit.description}
                </Typography>

                <Chip
                  label={benefit.stats}
                  sx={{
                    bgcolor: benefit.color,
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                  }}
                />
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Call to Action */}
        <Box
          sx={{
            textAlign: 'center',
            p: 6,
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, #764ba2 100%)`,
            borderRadius: 4,
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Background decoration */}
          <Box
            sx={{
              position: 'absolute',
              top: -100,
              right: -100,
              width: 200,
              height: 200,
              borderRadius: '50%',
              bgcolor: 'rgba(255,255,255,0.1)',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: -80,
              left: -80,
              width: 160,
              height: 160,
              borderRadius: '50%',
              bgcolor: 'rgba(255,255,255,0.05)',
            }}
          />

          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Typography
              variant='h4'
              sx={{
                fontWeight: 700,
                mb: 2,
              }}
            >
              Ready to Transform Your Experience?
            </Typography>

            <Typography
              variant='h6'
              sx={{
                opacity: 0.9,
                mb: 4,
                maxWidth: 600,
                mx: 'auto',
                lineHeight: 1.6,
              }}
            >
              Join thousands who have already revolutionized their hiring and
              job search process. Get started today!
            </Typography>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={3}
              sx={{ justifyContent: 'center', alignItems: 'center' }}
            >
              <Button
                variant='contained'
                size='large'
                startIcon={<WorkOutline />}
                sx={{
                  bgcolor: '#ff6b6b',
                  color: 'white',
                  py: 2,
                  px: 4,
                  borderRadius: 3,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  boxShadow: '0 8px 25px rgba(255, 107, 107, 0.4)',
                  '&:hover': {
                    bgcolor: '#ff5252',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 35px rgba(255, 107, 107, 0.6)',
                  },
                  transition: 'all 0.3s ease',
                }}
                LinkComponent={Link}
                href='/openings'
              >
                Find Your Dream Job
              </Button>

              <Button
                variant='contained'
                size='large'
                startIcon={<BusinessIcon />}
                sx={{
                  bgcolor: '#4ecdc4',
                  color: 'white',
                  py: 2,
                  px: 4,
                  borderRadius: 3,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  boxShadow: '0 8px 25px rgba(78, 205, 196, 0.4)',
                  '&:hover': {
                    bgcolor: '#26a69a',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 35px rgba(78, 205, 196, 0.6)',
                  },
                  transition: 'all 0.3s ease',
                }}
                LinkComponent={Link}
                href='/recruiter'
              >
                Hire Top Talent
              </Button>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

// Footer
function Footer() {
  const theme = useTheme();
  const footerLinks = {
    Platform: [
      'For Job Seekers',
      'For Companies',
      'Skill Assessments',
      'How It Works',
    ],
    Resources: ['Help Center', 'Blog', 'Case Studies', 'API Documentation'],
    Company: ['About Us', 'Careers', 'Press', 'Partners'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'],
  };

  return (
    <Box sx={{ bgcolor: '#2d3748', color: 'white' }}>
      <Container maxWidth='lg' sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ mb: 4 }}>
              <Logo textColor='white' />
              <Typography
                variant='body1'
                sx={{
                  mt: 3,
                  mb: 3,
                  color: 'rgba(255,255,255,0.8)',
                  lineHeight: 1.6,
                }}
              >
                The leading platform for sourcing, screening, and matching top
                talent with perfect opportunities through smart automation
                and verified skill assessments.
              </Typography>

              <Stack direction='row' spacing={2}>
                <IconButton
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.2)',
                    },
                  }}
                >
                  <MailOutline />
                </IconButton>
                <IconButton
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.2)',
                    },
                  }}
                >
                  <Twitter />
                </IconButton>
                <IconButton
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.2)',
                    },
                  }}
                >
                  <Facebook />
                </IconButton>
                <IconButton
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.2)',
                    },
                  }}
                >
                  <Instagram />
                </IconButton>
              </Stack>
            </Box>
          </Grid>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <Grid size={{ xs: 12, sm: 6, md: 2 }} key={category}>
              <Typography
                variant='h6'
                sx={{
                  fontWeight: 600,
                  mb: 2,
                  color: 'white',
                }}
              >
                {category}
              </Typography>
              <Stack spacing={1}>
                {links.map((link) => (
                  <Typography
                    key={link}
                    variant='body2'
                    sx={{
                      color: 'rgba(255,255,255,0.7)',
                      cursor: 'pointer',
                      '&:hover': {
                        color: 'white',
                      },
                      transition: 'color 0.2s ease',
                    }}
                  >
                    {link}
                  </Typography>
                ))}
              </Stack>
            </Grid>
          ))}
        </Grid>

        {/* Newsletter Signup */}
        <Box
          sx={{
            mt: 6,
            pt: 6,
            borderTop: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <Grid container spacing={4} alignItems='center'>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                variant='h6'
                sx={{
                  fontWeight: 600,
                  mb: 1,
                }}
              >
                Stay Updated
              </Typography>
              <Typography
                variant='body2'
                sx={{
                  color: 'rgba(255,255,255,0.7)',
                }}
              >
                Get the latest updates on new features, hiring trends, and
                platform improvements.
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box
                  component='input'
                  placeholder='Enter your email'
                  sx={{
                    flex: 1,
                    p: 2,
                    borderRadius: 2,
                    border: 'none',
                    bgcolor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    '&::placeholder': {
                      color: 'rgba(255,255,255,0.5)',
                    },
                    '&:focus': {
                      outline: `2px solid ${theme.palette.primary.main}`,
                    },
                  }}
                />
                <Button variant='contained'>Subscribe</Button>
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Bottom Footer */}
        <Box
          sx={{
            mt: 6,
            pt: 4,
            borderTop: '1px solid rgba(255,255,255,0.1)',
            textAlign: 'center',
          }}
        >
          <Typography
            variant='body2'
            sx={{
              color: 'rgba(255,255,255,0.6)',
            }}
          >
            © 2025 Softpatch. All rights reserved. | Made with ❤️ for better
            hiring experiences.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
