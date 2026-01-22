'use client';

import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  useTheme,
  Stack,
  DialogContent,
} from '@mui/material';
import { WorkOutline, BusinessOutlined, Close } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import Logo from '@/app/components/Logo';
import Link from 'next/link';
import DualPlatformSection from './DualPlatformSection';
import Dialog from '@/app/components/Dialog';
import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import Image from 'next/image';
import ChatWindow from './ChatWindow';

export default function HeroSection() {
  const theme = useTheme();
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
        '@keyframes float': {
          '0%, 100%': {
            transform: 'translateY(0px)',
          },
          '50%': {
            transform: 'translateY(-20px)',
          },
        },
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
          opacity: 0.15,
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
            animation: 'float 7s ease-in-out infinite reverse',
          },
        }}
      />

      <Container maxWidth='lg' sx={{ position: 'relative', zIndex: 1, py: 4 }}>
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
          {/* <Stack
            spacing={3}
            direction='row'
            sx={{
              display: { xs: 'none', sm: 'flex' },
              alignItems: 'center',
            }}
          >
            <Link href='/for-talent'>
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
                  fontSize: '0.9rem',
                  textTransform: 'none',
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

            <Link href='/for-recruiter'>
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
                  fontSize: '0.9rem',
                  textTransform: 'none',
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
          </Stack> */}
        </Box>

        <Grid container spacing={4} alignItems='center'>
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography
              variant='h2'
              sx={{
                fontWeight: 800,
                color: 'white',
                mb: 3,
                lineHeight: 1.2,
                fontSize: { xs: '2.5rem', md: '4rem' },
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

            <Box sx={{ mt: 4, textAlign: { xs: 'center', sm: 'left' } }}>
              <Button
                variant='contained'
                onClick={handleGetStartedClick}
                sx={{
                  background:
                    'linear-gradient(135deg, #ffd700 0%, #f0f0f0 100%)',
                  color: '#333',
                  fontWeight: 700,
                  fontSize: '1.5rem',

                  px: 4,
                  py: 1.5,
                  borderRadius: 3,
                  boxShadow:
                    '0 8px 24px rgba(0,0,0,0.15), 0 4px 8px rgba(255,255,255,0.3) inset',
                  border: '2px solid rgba(255,255,255,0.8)',
                  textTransform: 'none',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: '-100%',
                    width: '100%',
                    height: '100%',
                    background:
                      'linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)',
                    transition: 'left 0.5s ease',
                  },
                  '&:hover': {
                    background:
                      'linear-gradient(135deg, #f0f0f0 0%, #ffd700 100%)',
                    transform: 'translateY(-3px) scale(1.05)',
                    boxShadow:
                      '0 12px 32px rgba(0,0,0,0.2), 0 6px 12px rgba(255,255,255,0.4) inset',
                    border: '2px solid rgba(255,255,255,1)',
                    '&::before': {
                      left: '100%',
                    },
                  },
                  '&:active': {
                    transform: 'translateY(-1px) scale(1.02)',
                  },
                }}
              >
                Get Started
              </Button>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              sx={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                display: { xs: 'none', md: 'block' },
              }}
            >
              {/* Placeholder for Hero Illustration */}
              <Box
                sx={{
                  minWidth: 500,
                  minHeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  // bgcolor: 'red'
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    margin: 'auto',
                    width: 450,
                    height: 450,
                    bgcolor: 'rgba(0, 255, 225, 0.15)',
                    borderRadius: '50%',
                    transform: 'scale(0.9) translateY(30px)',
                    // border: '12px solid white',
                    backdropFilter: 'blur(3px)',
                    animation: 'float 10s ease-in-out infinite',
                  }}
                />
                {/* <Image
                  src='/images/home-1.png'
                  alt='Hero Illustration'
                  // layout='fill'
                  // objectFit='cover'
                  style={{
                    position: 'absolute',
                    zIndex: 1,
                  }}
                  width={520}
                  height={520}
                /> */}
                {/* <Typography variant='h4' sx={{ color: 'white', opacity: 0.7 }}>
                  🚀 Hero Illustration
                </Typography> */}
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

      {/* Chat Window */}
      <ChatWindow />
    </Box>
  );
}
