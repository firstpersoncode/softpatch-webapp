'use client';

import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  Avatar,
  Stack,
  useTheme,
} from '@mui/material';
import {
  WorkOutline,
  BusinessOutlined,
  CheckCircle,
} from '@mui/icons-material';
import Link from 'next/link';

export default function DualPlatformSection() {
  const theme = useTheme();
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
                background: `linear-gradient(135deg, ${theme.palette.secondary.main} 0%, #ffd395ff 100%)`,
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

                <Link href='/for-talent'>
                  <Button
                    variant='contained'
                    size='large'
                    sx={{
                      bgcolor: 'white',
                      color: 'secondary.main',
                      fontWeight: 600,
                      '&:hover': {
                        bgcolor: 'rgba(255,255,255,0.9)',
                      },
                    }}
                  >
                    Start Job Search
                  </Button>
                </Link>
              </Box>
            </Card>
          </Grid>

          {/* Talent Seekers Side */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Card
              sx={{
                p: 4,
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, #7beddfff 100%)`,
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

                <Link href='/for-recruiter'>
                  <Button
                    variant='contained'
                    size='large'
                    sx={{
                      bgcolor: 'white',
                      color: 'primary.main',
                      fontWeight: 600,
                      '&:hover': {
                        bgcolor: 'rgba(255,255,255,0.9)',
                      },
                    }}
                  >
                    Find Talent
                  </Button>
                </Link>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
