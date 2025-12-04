'use client';

import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  useTheme,
  useMediaQuery,
  Stack,
  DialogContent,
  IconButton,
} from '@mui/material';
import { WorkOutline, BusinessOutlined, Close } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import Logo from '@/components/Logo';
import Link from 'next/link';
import DualPlatformSection from './DualPlatformSection';
import Dialog from '../Dialog';
import { useGlobalProvider } from '@/providers/GlobalProvider';

export default function HeroSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleGetStartedClick = () => {
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
  };

  const {
    session: { createCheckSession },
  } = useGlobalProvider();

  useEffect(() => {
    const checkSession = createCheckSession({
      isPublic: true,
      closable: true,
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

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
            onClick={handleGetStartedClick}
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
              <Link href='/talent'>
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
                      bgcolor: theme.palette.secondary.main,
                      transform: 'translateY(-2px)',
                      boxShadow: '0 12px 35px rgba(255, 107, 107, 0.6)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  I&apos;m Looking For Job
                </Button>
              </Link>

              <Link href='/recruiter'>
                <Button
                  variant='contained'
                  size='large'
                  startIcon={<BusinessOutlined />}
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
                  I&apos;m Hiring
                </Button>
              </Link>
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

      {/* Get Started Dialog */}
      <Dialog
        id='get-started-dialog'
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth='lg'
        fullWidth
        scroll='body'
        sx={{
          '& .MuiDialog-paper': {
            borderRadius: 4,
          },
        }}
      >
        <DialogContent sx={{ p: 0 }}>
          <DualPlatformSection isInDialog={true} />
        </DialogContent>
      </Dialog>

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
