'use client';

import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  Avatar,
  Chip,
  Stack,
  useTheme,
} from '@mui/material';
import {
  WorkOutline,
  TrendingUp,
  Groups,
  Speed,
  SmartToy,
  Business as BusinessIcon,
} from '@mui/icons-material';
import Link from 'next/link';

export default function WhyChooseUsSection({
  talentActionHref = '/for-talent',
  recruiterActionHref = '/for-recruiter',
}) {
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
      color: '#6ec03aff',
    },
    {
      icon: <TrendingUp />,
      title: 'Cost & Time Reduction',
      description:
        'Reduce hiring costs by up to 70% and time-to-hire by 60% with streamlined processes.',
      stats: '70% Cost Reduction',
      color: '#ffa726',
    },
    {
      icon: <Groups />,
      title: 'More Opportunities',
      description:
        'Access to largest pool of verified candidates and quality job opportunities in one place.',
      stats: '45K+ Active Users',
      color: 'secondary.main',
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
                  // background: `linear-gradient(135deg, ${benefit.color}10 0%, ${benefit.color}05 100%)`,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    boxShadow: `0 20px 60px rgba(0,0,0,0.1)`,
                  },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  alignItems: 'center',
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
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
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
              <Link href={talentActionHref}>
                <Button
                  variant='contained'
                  size='large'
                  startIcon={<WorkOutline />}
                  sx={{
                    bgcolor: 'secondary.main',
                    color: 'white',
                    py: 2,
                    px: 4,
                    borderRadius: 3,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    boxShadow: '0 8px 25px rgba(255, 107, 107, 0.4)',
                    '&:hover': {
                      bgcolor: 'secondary.main',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 12px 35px rgba(255, 107, 107, 0.6)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Find Your Dream Job
                </Button>
              </Link>

              <Link href={recruiterActionHref}>
                <Button
                  variant='contained'
                  size='large'
                  startIcon={<BusinessIcon />}
                  sx={{
                    bgcolor: 'primary.main',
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
                  Hire Top Talent
                </Button>
              </Link>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
