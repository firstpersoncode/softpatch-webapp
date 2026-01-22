'use client';

import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Avatar,
  Chip,
  Stack,
  useTheme,
} from '@mui/material';
import { TrendingUp, Speed, SmartToy } from '@mui/icons-material';
import Link from 'next/link';

export default function ProfileMatchingSection() {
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
                    bgcolor: 'primary.main',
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
                    bgcolor: 'secondary.main',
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
              <Link href='/talent/home'>
                <Button
                  variant='contained'
                  size='large'
                  sx={{
                    bgcolor: 'secondary.main',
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
                    mb: 2,
                  }}
                >
                  Try Smart Matching
                </Button>
              </Link>

              {/* <Link href='/for-talent'>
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
                    mb: 2,
                  }}
                >
                  Learn More
                </Button>
              </Link> */}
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
                      background: `linear-gradient(180deg, ${theme.palette.primary.main} 0%, #a8fff9ff 100%)`,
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
                      bgcolor: 'primary.main',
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
    </Box>
  );
}
